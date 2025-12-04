import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, insertNewsletterSchema } from "@shared/schema";
import { setupAuth, isAuthenticated } from "./replitAuth";
import multer from "multer";
import { SitemapStream, streamToPromise } from "sitemap";
import { Readable } from "stream";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024,
  },
});

const pdfToolSlugs = [
  "merge-pdf", "split-pdf", "remove-pages", "extract-pages", "organize-pdf",
  "rotate-pdf", "add-page-numbers", "add-watermark", "crop-pdf", "compress-pdf",
  "repair-pdf", "ocr-pdf", "jpg-to-pdf", "word-to-pdf", "powerpoint-to-pdf",
  "excel-to-pdf", "html-to-pdf", "pdf-to-jpg", "pdf-to-word", "pdf-to-powerpoint",
  "pdf-to-excel", "pdf-to-html", "unlock-pdf", "protect-pdf", "sign-pdf",
  "redact-pdf", "compare-pdf"
];

const staticPages = [
  { url: "/", priority: 1.0, changefreq: "daily" },
  { url: "/about", priority: 0.8, changefreq: "monthly" },
  { url: "/contact", priority: 0.7, changefreq: "monthly" },
  { url: "/blog", priority: 0.8, changefreq: "weekly" },
  { url: "/faq", priority: 0.7, changefreq: "monthly" },
  { url: "/privacy", priority: 0.5, changefreq: "yearly" },
  { url: "/terms", priority: 0.5, changefreq: "yearly" },
  { url: "/security", priority: 0.6, changefreq: "monthly" },
  { url: "/cookies", priority: 0.5, changefreq: "yearly" },
  { url: "/careers", priority: 0.6, changefreq: "monthly" },
];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  await setupAuth(app);

  app.get("/api/auth/user", async (req: Request, res: Response) => {
    if (!req.isAuthenticated || !req.isAuthenticated() || !req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    res.json(req.user);
  });

  app.post("/api/contact", async (req: Request, res: Response) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      res.status(201).json({ success: true, id: contact.id });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(400).json({ message: "Invalid form data" });
    }
  });

  app.post("/api/newsletter", async (req: Request, res: Response) => {
    try {
      const { email } = insertNewsletterSchema.parse(req.body);
      const subscription = await storage.subscribeNewsletter(email);
      res.status(201).json({ success: true, id: subscription.id });
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      res.status(400).json({ message: "Invalid email address" });
    }
  });

  app.delete("/api/newsletter", async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }
      await storage.unsubscribeNewsletter(email);
      res.json({ success: true });
    } catch (error) {
      console.error("Newsletter unsubscribe error:", error);
      res.status(500).json({ message: "Failed to unsubscribe" });
    }
  });

  app.post("/api/process/merge", upload.array("files", 20), async (req: Request, res: Response) => {
    try {
      const files = req.files as Express.Multer.File[];
      if (!files || files.length < 2) {
        return res.status(400).json({ message: "At least 2 files are required" });
      }
      res.json({ 
        success: true, 
        message: "Files received for processing",
        fileCount: files.length
      });
    } catch (error) {
      console.error("Merge error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/split", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { pageRanges } = req.body;
      res.json({ 
        success: true, 
        message: "File received for splitting",
        pageRanges
      });
    } catch (error) {
      console.error("Split error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/compress", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { level } = req.body;
      res.json({ 
        success: true, 
        message: "File received for compression",
        compressionLevel: level || "medium"
      });
    } catch (error) {
      console.error("Compress error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/convert", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { targetFormat } = req.body;
      res.json({ 
        success: true, 
        message: "File received for conversion",
        targetFormat: targetFormat || "pdf"
      });
    } catch (error) {
      console.error("Convert error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/rotate", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { degrees } = req.body;
      res.json({ 
        success: true, 
        message: "File received for rotation",
        degrees: degrees || 90
      });
    } catch (error) {
      console.error("Rotate error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/watermark", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { text, opacity } = req.body;
      res.json({ 
        success: true, 
        message: "File received for watermarking",
        watermarkText: text,
        opacity: opacity || 0.3
      });
    } catch (error) {
      console.error("Watermark error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/protect", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { password } = req.body;
      if (!password) {
        return res.status(400).json({ message: "Password is required" });
      }
      res.json({ 
        success: true, 
        message: "File received for password protection"
      });
    } catch (error) {
      console.error("Protect error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/page-numbers", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { position } = req.body;
      res.json({ 
        success: true, 
        message: "File received for adding page numbers",
        position: position || "bottom-center"
      });
    } catch (error) {
      console.error("Page numbers error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/extract-pages", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { pages } = req.body;
      res.json({ 
        success: true, 
        message: "File received for page extraction",
        pages
      });
    } catch (error) {
      console.error("Extract pages error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.post("/api/process/remove-pages", upload.single("file"), async (req: Request, res: Response) => {
    try {
      const file = req.file;
      if (!file) {
        return res.status(400).json({ message: "File is required" });
      }
      const { pages } = req.body;
      res.json({ 
        success: true, 
        message: "File received for page removal",
        pages
      });
    } catch (error) {
      console.error("Remove pages error:", error);
      res.status(500).json({ message: "Processing failed" });
    }
  });

  app.get("/api/tools", (_req: Request, res: Response) => {
    const tools = [
      { id: "merge-pdf", name: "Merge PDF", category: "organize" },
      { id: "split-pdf", name: "Split PDF", category: "organize" },
      { id: "remove-pages", name: "Remove Pages", category: "organize" },
      { id: "extract-pages", name: "Extract Pages", category: "organize" },
      { id: "organize-pdf", name: "Organize PDF", category: "organize" },
      { id: "rotate-pdf", name: "Rotate PDF", category: "organize" },
      { id: "add-page-numbers", name: "Add Page Numbers", category: "organize" },
      { id: "add-watermark", name: "Add Watermark", category: "organize" },
      { id: "crop-pdf", name: "Crop PDF", category: "organize" },
      { id: "compress-pdf", name: "Compress PDF", category: "optimize" },
      { id: "repair-pdf", name: "Repair PDF", category: "optimize" },
      { id: "ocr-pdf", name: "OCR PDF", category: "optimize" },
      { id: "jpg-to-pdf", name: "JPG to PDF", category: "convert-to-pdf" },
      { id: "word-to-pdf", name: "Word to PDF", category: "convert-to-pdf" },
      { id: "powerpoint-to-pdf", name: "PowerPoint to PDF", category: "convert-to-pdf" },
      { id: "excel-to-pdf", name: "Excel to PDF", category: "convert-to-pdf" },
      { id: "html-to-pdf", name: "HTML to PDF", category: "convert-to-pdf" },
      { id: "pdf-to-jpg", name: "PDF to JPG", category: "convert-from-pdf" },
      { id: "pdf-to-word", name: "PDF to Word", category: "convert-from-pdf" },
      { id: "pdf-to-powerpoint", name: "PDF to PowerPoint", category: "convert-from-pdf" },
      { id: "pdf-to-excel", name: "PDF to Excel", category: "convert-from-pdf" },
      { id: "pdf-to-html", name: "PDF to HTML", category: "convert-from-pdf" },
      { id: "unlock-pdf", name: "Unlock PDF", category: "security" },
      { id: "protect-pdf", name: "Protect PDF", category: "security" },
      { id: "sign-pdf", name: "Sign PDF", category: "security" },
      { id: "redact-pdf", name: "Redact PDF", category: "security" },
      { id: "compare-pdf", name: "Compare PDF", category: "edit" },
    ];
    res.json(tools);
  });

  app.get("/sitemap.xml", async (_req: Request, res: Response) => {
    try {
      const hostname = "https://pinetoolshub.com";
      
      const links = [
        ...staticPages.map(page => ({
          url: page.url,
          changefreq: page.changefreq,
          priority: page.priority,
        })),
        ...pdfToolSlugs.map(slug => ({
          url: `/tools/${slug}`,
          changefreq: "weekly" as const,
          priority: 0.9,
        })),
      ];

      const stream = new SitemapStream({ hostname });
      const xml = await streamToPromise(Readable.from(links).pipe(stream)).then(data => data.toString());
      
      res.header("Content-Type", "application/xml");
      res.send(xml);
    } catch (error) {
      console.error("Sitemap generation error:", error);
      res.status(500).json({ message: "Failed to generate sitemap" });
    }
  });

  app.get("/robots.txt", (_req: Request, res: Response) => {
    const robotsTxt = `User-agent: *
Allow: /

Sitemap: https://pinetoolshub.com/sitemap.xml

# Disallow admin and private paths
Disallow: /api/
Disallow: /admin/

# Allow specific API endpoints for SEO
Allow: /api/tools
`;
    res.header("Content-Type", "text/plain");
    res.send(robotsTxt);
  });

  return httpServer;
}
