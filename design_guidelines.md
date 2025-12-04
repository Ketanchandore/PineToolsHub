# PineToolsHub Design Guidelines

## Design Approach

**Reference-Based Approach** drawing from professional PDF SaaS platforms like ILovePDF, Smallpdf, and PDF24. This utility-focused platform prioritizes clarity, trust, and efficiency over visual flair.

## Typography System

**Font Families:**
- Primary: Inter or DM Sans (clean, professional sans-serif via Google Fonts)
- Accent: Manrope or Space Grotesk for headings (modern, slightly geometric)

**Hierarchy:**
- H1: 3xl to 5xl (tool pages, landing sections) - bold weight
- H2: 2xl to 4xl (section headings) - semibold
- H3: xl to 2xl (subsections, card titles) - semibold
- Body: base to lg (main content) - normal weight
- Small: sm to base (metadata, captions) - normal to medium

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 (mobile) to py-20 (desktop)
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl with px-4 to px-8

**Grid Structure:**
- Tool grid: 1 column (mobile) → 2 columns (tablet) → 3-4 columns (desktop)
- Content sections: Single column with max-w-4xl for readability

## Component Library

### Header
- Sticky navigation with logo left, main nav center, user account/CTA right
- Tool categories dropdown mega-menu showing organized tool list
- Mobile: Hamburger menu with slide-out drawer
- Height: h-16 to h-20

### Hero Section (Homepage)
- Full-width hero with gradient backdrop
- Large H1 headline: "Professional PDF Tools for Every Need"
- Subheading explaining value proposition
- Primary CTA: "Get Started Free" + secondary "Browse All Tools"
- Trust indicators below CTAs: "No installation • Secure • Free"
- Background: Abstract geometric pattern or productivity-themed illustration (NOT a photo)

### Tool Category Cards (Homepage)
- 3-column grid on desktop showing: Organize PDF, Convert to PDF, Convert from PDF, Edit PDF, PDF Security
- Each card: Icon (32px to 40px), category title, 3-4 tool links, arrow/chevron
- Rounded corners (rounded-lg to rounded-xl), subtle shadow, hover lift effect

### Individual Tool Pages
**Layout Structure:**
1. Tool Header: H1 tool name, brief description (1-2 sentences), breadcrumb navigation
2. File Upload Zone: Large drag-and-drop area (min-h-64) with dashed border, upload icon, "Drop PDF here or click to browse" text
3. Action Area: Process button, settings/options if applicable
4. Output/Preview Area: Download button, preview thumbnail (if applicable)
5. Instructions Section: H2 "How to [Tool Name]", numbered steps (3-5 steps)
6. SEO Content Block: H2 "About [Tool Name]", 2-3 paragraphs with keywords
7. FAQ Section: H2 "Frequently Asked Questions", accordion-style 4-6 Q&As
8. Related Tools: 3-4 card carousel suggesting similar tools

### Static Pages (About, Blog, Contact, etc.)
- Hero: H1 page title, short description, relevant icon/illustration
- Content: Single column max-w-4xl, clear H2/H3 structure
- Blog: Card grid (2-column desktop) with featured image, title, excerpt, read time
- Contact: 2-column layout (form left, info/map placeholder right)

### Footer
- 4-column layout (desktop): Company (logo, email, social), Quick Links, Tool Categories, Legal
- Newsletter signup: email input + subscribe button
- Bottom bar: Copyright, trust badges placeholder ("Secure SSL" etc.)
- Mobile: Stacked accordion sections

### Forms & Inputs
- Input fields: Rounded corners (rounded-md), clear labels above, helper text below
- Buttons: Rounded (rounded-lg), medium padding (px-6 py-3), medium weight text
- File upload: Dashed border, hover state with solid border
- Login/Signup: Centered modal or dedicated page, social login buttons + email/password option

### Cards
- Tool cards: Rounded-lg, subtle shadow, padding p-6, icon + title + description structure
- Blog cards: Featured image top (aspect-ratio-video), content padding p-6, hover shadow increase
- Spacing between cards: gap-6 to gap-8

## Interaction & Animation

**Minimal Animation Philosophy:**
- Button hover: Slight scale (scale-105) or background shift
- Card hover: Shadow elevation, subtle translate-y
- Page transitions: None - instant navigation
- Tool processing: Simple spinner or progress bar
- NO scroll-triggered animations, parallax, or distracting effects
- Focus on instant, snappy interactions

## Images

**Homepage Hero:** Abstract geometric pattern with modern gradient overlay (NOT photo) - suggests professionalism and digital tools

**Tool Page Icons:** Use Heroicons (outline style) consistently - document, scissors, arrows, lock, etc. representing each tool function

**Static Pages:** 
- About Us: Team collaboration illustration or office space photo
- Blog: Article-specific featured images (16:9 aspect ratio)
- Contact: Map placeholder or office building exterior

**Trust Indicators:** Logo placeholders for security badges, user count graphics

## Accessibility & Performance

- All form inputs with proper labels and ARIA attributes
- Semantic HTML throughout (nav, main, article, aside)
- Keyboard navigation support for all interactive elements
- Focus visible states on all inputs/buttons
- Image lazy loading beyond viewport
- Critical CSS inline, async load fonts
- Tool pages optimized for fastest possible load

## Responsive Breakpoints

- Mobile: base (default single column)
- Tablet: md: (2-column grids, simplified navigation)
- Desktop: lg: (full multi-column layouts, mega menus)
- Wide: xl: (max-width constraints, centered content)

**Mobile Priority:** Tool upload zones must be thumb-friendly (min height), CTAs easily tappable (min 44px), navigation simplified but complete.

This professional, utility-first design prioritizes user tasks over visual showmanship - every element serves the goal of efficient PDF processing.