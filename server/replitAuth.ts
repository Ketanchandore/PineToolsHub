import type { Express, RequestHandler } from "express";
import session from "express-session";
import { storage } from "./storage";
import type { User } from "@shared/schema";
import connectPg from "connect-pg-simple";
import { pool } from "./db";

declare global {
  namespace Express {
    interface User extends User {}
  }
}

const PgSession = connectPg(session);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000;
  return session({
    store: new PgSession({
      pool: pool,
      tableName: "sessions",
      createTableIfMissing: true,
    }),
    secret: process.env.SESSION_SECRET || "pinetoolshub-session-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      maxAge: sessionTtl,
    },
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());

  app.use((req, res, next) => {
    if (!req.session) {
      return next();
    }
    
    req.isAuthenticated = () => !!req.session?.userId;
    
    if (req.session.userId) {
      storage.getUser(req.session.userId).then(user => {
        req.user = user;
        next();
      }).catch(() => next());
    } else {
      next();
    }
  });

  app.get("/api/login", async (req, res) => {
    const loginUrl = `https://replit.com/auth_with_repl_site?domain=${process.env.REPLIT_DEV_DOMAIN || req.get("host")}`;
    res.redirect(loginUrl);
  });

  app.get("/api/login/callback", async (req, res) => {
    try {
      const userInfo = req.headers["x-replit-user-id"];
      const userName = req.headers["x-replit-user-name"];
      const userRoles = req.headers["x-replit-user-roles"];
      const profileImage = req.headers["x-replit-user-profile-image"];
      
      if (userInfo && typeof userInfo === "string") {
        const user = await storage.upsertUser({
          id: userInfo,
          email: userName ? `${userName}@replit.com` : undefined,
          firstName: userName as string || undefined,
          lastName: undefined,
          profileImageUrl: profileImage as string || undefined,
        });
        
        if (req.session) {
          req.session.userId = user.id;
        }
      }
      
      res.redirect("/");
    } catch (error) {
      console.error("Login callback error:", error);
      res.redirect("/");
    }
  });

  app.get("/api/logout", (req, res) => {
    req.session?.destroy((err) => {
      if (err) {
        console.error("Logout error:", err);
      }
      res.redirect("/");
    });
  });
}

export const isAuthenticated: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated && req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
};

declare module "express-session" {
  interface SessionData {
    userId?: string;
  }
}
