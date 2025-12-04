# PineToolsHub

## Overview

PineToolsHub is a free online PDF tools platform offering 25+ utilities for PDF manipulation, conversion, and editing. The application is built as a full-stack web application with a React frontend and Express backend, designed to process PDF files entirely in the browser with server-side processing capabilities. The platform emphasizes security, speed, and user experience with features like automatic file deletion, SSL encryption, and a clean, professional interface inspired by PDF SaaS platforms like ILovePDF and Smallpdf.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack Query (React Query) for server state
- **UI Components**: Radix UI primitives with shadcn/ui component system
- **Styling**: Tailwind CSS with custom design system
- **PDF Processing**: pdf-lib for client-side PDF manipulation
- **Build Tool**: Vite

**Design System:**
- Custom theme system with light/dark mode support
- Typography: Inter/DM Sans primary, Manrope/Space Grotesk for headings
- Component library based on shadcn/ui "new-york" style
- Utility-focused design approach prioritizing clarity and trust

**Key Frontend Patterns:**
- Component-based architecture with reusable UI components in `client/src/components/ui/`
- Layout wrapper pattern for consistent page structure (Header, Footer, Layout)
- Custom hooks for authentication (`useAuth`), theming (`useTheme`), and mobile detection
- SEO optimization with react-helmet-async for meta tags and structured data
- File upload with drag-and-drop interface using react-dropzone

**Client-Side PDF Processing:**
The application performs PDF operations directly in the browser using pdf-lib, supporting operations like merge, split, rotate, compress, convert, and protect. This approach reduces server load and enhances privacy by processing files locally when possible.

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL via Drizzle ORM
- **Session Management**: express-session with PostgreSQL storage (connect-pg-simple)
- **Build**: esbuild for server bundling

**Server Structure:**
- **Entry Point**: `server/index.ts` - Express app setup with middleware
- **Routes**: `server/routes.ts` - API endpoints and sitemap generation
- **Storage Layer**: `server/storage.ts` - Database abstraction layer
- **Authentication**: `server/replitAuth.ts` - Session-based auth without external providers
- **Static Serving**: `server/static.ts` - Production static file serving
- **Development**: `server/vite.ts` - Vite integration for HMR in development

**API Design:**
RESTful endpoints for:
- Authentication (`/api/auth/user`)
- Contact form submissions (`/api/contact`)
- Newsletter subscriptions (`/api/newsletter`)
- Sitemap generation (`/sitemap.xml`)

**Session Management:**
Uses express-session with PostgreSQL-backed storage for persistent sessions. Session data stored in `sessions` table with 7-day TTL. Custom authentication middleware provides `req.isAuthenticated()` and `req.user` access.

### Data Storage

**Database Schema (Drizzle ORM):**

1. **sessions** - Session storage for authentication
   - sid (primary key)
   - sess (jsonb)
   - expire (timestamp with index)

2. **users** - User accounts
   - id (uuid, primary key)
   - email (unique)
   - firstName, lastName
   - profileImageUrl
   - createdAt, updatedAt

3. **contactSubmissions** - Contact form entries
   - id (uuid, primary key)
   - name, email, subject, message
   - createdAt

4. **newsletterSubscriptions** - Email newsletter subscribers
   - id (uuid, primary key)
   - email (unique)
   - subscribedAt, unsubscribedAt
   - status (active/unsubscribed)

**Database Patterns:**
- UUID primary keys for all tables
- Timestamps for audit trails
- Unique constraints on emails
- Upsert patterns for user management
- Zod schemas for runtime validation derived from Drizzle schemas

### Build System

**Development Mode:**
- Vite dev server with HMR
- TypeScript compilation on-the-fly
- Express server with middleware mode integration
- Replit-specific plugins for error overlay and dev tools

**Production Build:**
- Vite builds frontend to `dist/public/`
- esbuild bundles server code to single `dist/index.cjs`
- Selective dependency bundling (allowlist) to reduce syscalls
- Static asset serving from built frontend

**TypeScript Configuration:**
- Module resolution: bundler mode
- Path aliases: `@/*` for client, `@shared/*` for shared code
- Strict mode enabled
- ESNext target with DOM libraries

### Security Architecture

**File Processing Security:**
- Files processed in isolated sessions
- Automatic deletion within 1 hour
- No permanent storage without user account
- SSL/TLS encryption for all transfers
- Zero-knowledge architecture (no employee access)

**Application Security:**
- Session-based authentication with HTTP-only cookies
- CSRF protection via session tokens
- Input validation using Zod schemas
- Secure headers and CORS configuration
- Rate limiting on API endpoints (configured but implementation not shown)

### SEO Strategy

**Technical SEO:**
- Server-side meta tag generation with react-helmet-async
- Dynamic sitemap generation (`/sitemap.xml`) including all tools and static pages
- Structured data (JSON-LD) for Organization, Tool, FAQ, and Breadcrumb schemas
- Canonical URLs for all pages
- OpenGraph and Twitter Card meta tags

**Content SEO:**
- Per-tool SEO configuration with custom meta titles, descriptions, and keywords
- FAQ sections on tool pages with structured data
- Breadcrumb navigation with structured data
- Blog section for content marketing

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: react, react-dom, react-router (wouter), react-helmet-async
- **State Management**: @tanstack/react-query for server state caching
- **Form Handling**: react-hook-form with @hookform/resolvers for validation

### UI Component Libraries
- **Radix UI**: Complete set of headless UI primitives (@radix-ui/react-*)
- **Styling**: tailwindcss, autoprefixer, class-variance-authority, clsx, tailwind-merge
- **Icons**: lucide-react

### PDF Processing
- **pdf-lib**: Client-side PDF manipulation
- **@react-pdf/renderer**: PDF generation from React components
- **file-saver**: File download utilities
- **jszip**: ZIP file creation for bulk downloads

### Backend Services
- **Database**: pg (PostgreSQL client), drizzle-orm, drizzle-kit
- **Session Storage**: express-session, connect-pg-simple, memorystore
- **File Upload**: multer (multipart/form-data handling)
- **Utilities**: uuid, nanoid, zod for validation

### Development Tools
- **Build Tools**: vite, @vitejs/plugin-react, esbuild, tsx
- **TypeScript**: typescript, @types/* packages
- **Replit Integration**: @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer

### SEO & Utilities
- **Sitemap**: sitemap library for XML sitemap generation
- **Validation**: zod, zod-validation-error, drizzle-zod

### Optional/Future Integrations
The codebase includes type definitions for services not yet fully implemented:
- Stripe for payment processing
- OpenAI/Google Generative AI for potential AI features
- Nodemailer for email services
- WebSocket (ws) for real-time features
- XLSX for spreadsheet operations