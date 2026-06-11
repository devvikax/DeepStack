# Product Requirements Document (PRD)
## DeepStack Technologies — Premium Portfolio Website

**Version:** 1.0  
**Date:** June 10, 2026  
**Authors:** DeepStack Technologies — Co-Founders  
**Status:** Ready for Development

---

## 1. Executive Summary

DeepStack Technologies requires a premium, conversion-focused portfolio website that positions the company as a credible, enterprise-grade AI and software engineering firm. The website's primary job is to convert visitors into qualified leads by demonstrating technical authority, showcasing real work, and making it easy to initiate contact. This document covers every section, component, design token, interaction pattern, and content requirement needed to build and ship the site.

---

## 2. Business Goals & Success Metrics

| Goal | KPI | Target (Month 3) |
|------|-----|-----------------|
| Lead generation | Contact form submissions / month | ≥ 25 qualified leads |
| Brand credibility | Average session duration | ≥ 2 min 30 sec |
| Project discovery | Scroll depth to Projects section | ≥ 65% of visitors |
| Mobile reach | Mobile conversion rate | ≥ 40% of total leads |
| SEO visibility | Organic impressions (Google Search Console) | ≥ 5,000 / month |

---

## 3. Target Audience

### Primary
- **Startup Founders & Product Managers** — looking for a technical partner to build their MVP or SaaS product.
- **SMB Owners** — needing a professional website or e-commerce store with ongoing support.
- **Enterprise Innovation Teams** — evaluating AI automation vendors.

### Secondary
- Potential hires / collaborators evaluating DeepStack as a workplace.
- Investors doing early-stage due diligence.

### User Intent at Landing
- "Can this company actually build what I need?"
- "Are these people legit, or are they fresh graduates?"
- "How do I reach them and what does engagement look like?"

---

## 4. Information Architecture

```
/ (Home — single-page scroll)
├── #hero
├── #about
├── #founders
├── #services
├── #projects
├── #tech-stack
├── #process
├── #stats
├── #testimonials
├── #pricing-cta
└── #contact

/projects/[slug]      ← individual project deep-dive pages
/blog (Phase 2)
/careers (Phase 2)
```

**Navigation:** Sticky top nav with logo left, anchor links center, "Get a Quote" CTA button right. Collapses to hamburger on mobile. Active section highlighted via IntersectionObserver scroll-spy.

---

## 5. Section-by-Section Requirements

---

### 5.1 Navigation Bar

**Content:**
- Logo: DeepStack Technologies wordmark + geometric-stack icon (SVG)
- Links: About · Services · Projects · Process · Contact
- CTA Button: "Get a Quote" → smooth scroll to #contact

**Behavior:**
- Transparent on load, transitions to white/blur-backdrop after 60px scroll (`backdrop-filter: blur(12px)`)
- Active link underline animates via CSS `transform: scaleX()`
- Mobile: Slide-down drawer, links stacked, CTA full-width

**Enhancement (added):** Add a discreet "We're open to new projects" availability badge in the nav (green dot + text), toggled manually from a config file. This signals responsiveness and openness without hard-coding availability.

---

### 5.2 Hero Section

**Headline (revised for specificity and punch):**
> "We Build AI-Powered Software That Works in the Real World"

**Sub-headline:**
> DeepStack Technologies is a software engineering and AI solutions company. We design, build, and scale SaaS products, business websites, automation systems, and intelligent applications — from prototype to production.

**Rationale for revision:** The original headline was 19 words and read like a tagline committee wrote it. The revised version is direct, confident, and leads with outcome over process. Sub-headline carries the supporting detail.

**CTA Buttons:**
- Primary: "Start a Project" → #contact
- Secondary: "See Our Work" → #projects (ghost button, no fill)

**Hero Visual:**
- NOT a stock photo or generic blob illustration.
- A live, CSS-animated terminal/code window showing a real snippet from one of DeepStack's actual projects (e.g., a FastAPI route or a React component). This immediately signals "we are engineers, not a design agency."
- Subtle floating geometric particles in brand accent color — sparse (≤ 8 particles), slow drift, `will-change: transform` for GPU compositing.
- A faint grid pattern overlay on the background (SVG, 1px lines, 4% opacity) — gives depth without noise.

**Social proof strip below fold:**
- "Trusted by founders building in:" + 3–4 industry icons (FinTech, EdTech, HealthTech, E-Commerce) — even if aspirational at launch, this frames the ICP.

**Enhancement (added):** Animated headline — the words "SaaS Products", "AI Systems", "Business Websites", "Automation Tools" cycle via a typewriter/swap animation on a single line. This communicates service breadth without requiring the user to read every bullet.

---

### 5.3 About Us Section

**Section headline:** "Who We Are"

**Body copy:**
> DeepStack Technologies was founded by five engineers and designers who saw a gap in how AI and software services were being delivered to growing businesses — either overpriced agencies with slow turnaround, or freelancers with no system. We built the alternative: a focused team that ships production-grade software with the discipline of a product company and the agility of a startup.

**What to include:**
- Company founding story (concise, 2 sentences)
- Core philosophy: "We don't just write code — we architect systems"
- Three differentiators rendered as compact icon cards:
  1. **AI-First Engineering** — Every solution we build considers intelligent automation from day one.
  2. **Startup Speed, Enterprise Quality** — Rapid delivery without cutting corners on architecture or security.
  3. **End-to-End Ownership** — Discovery through deployment and beyond. One team, full accountability.

**Enhancement (added):** A subtle animated number counter row above the differentiators:
- `5` Co-Founders
- `10+` Products Shipped
- `3` Countries Served
- `100%` Client Retention (to date)

These numbers animate on scroll-into-view using `requestAnimationFrame`. Do not use placeholder numbers — only publish real, verifiable stats.

---

### 5.4 Founders Section

**Section headline:** "Meet the Team"  
**Section sub-copy:** "Five builders. One mission."

**Founder Cards — required data per card:**

| Field | Details |
|-------|---------|
| Photo | Professional headshot (square, `border-radius: 50%` with subtle border) |
| Name | Full name |
| Title | Co-Founder + role title |
| One-liner | A single sentence in their own voice — not a job description |
| Skills | 3–5 skill tags (pill badges) |
| LinkedIn | Icon link (opens in new tab) |

**Founder Data:**

**Vikas Patel** — Co-Founder & Chief AI Officer  
*One-liner:* "I build AI systems that actually understand business context, not just benchmarks."  
Skills: `Machine Learning` `LLMs` `Python` `LangChain` `System Design`

**Suryansh Singh** — Co-Founder & CTO  
*One-liner:* "My job is to make sure what we build today doesn't become technical debt tomorrow."  
Skills: `Backend Architecture` `Node.js` `PostgreSQL` `Docker` `AWS`

**Ayush Kashyap** — Co-Founder & Head of Frontend Engineering  
*One-liner:* "Fast, accessible, and beautiful — I refuse to pick two."  
Skills: `React` `Next.js` `TypeScript` `Performance` `Accessibility`

**Shivam Jaiswal** — Co-Founder & Chief Design Officer  
*One-liner:* "Design is the first product decision. Everything downstream depends on getting it right."  
Skills: `UI/UX Design` `Figma` `Design Systems` `Motion` `Brand`

**Sameer Kumar** — Co-Founder & COO  
*One-liner:* "I turn project chaos into repeatable delivery systems."  
Skills: `Operations` `Client Relations` `Agile` `Product Strategy` `Business Development`

**Card Layout:** Horizontal scroll on mobile, 3-column grid on desktop (2+3 stagger or all-5 in a responsive row). Hover: card lifts 4px with shadow deepening. Photo has a subtle gradient ring in brand accent color on hover.

**Enhancement (added):** A "Working together since [year]" timestamp on each card. Small but humanizing — shows this isn't a hastily assembled team.

---

### 5.5 Services Section

**Section headline:** "What We Build"  
**Section sub-copy:** "From concept to cloud — we cover the full stack of modern software delivery."

**Service Cards (9 total):**

| # | Service | Icon | Short description | Key deliverable |
|---|---------|------|------------------|-----------------|
| 1 | Business Website Development | Globe | Custom-designed, SEO-optimized websites that convert visitors into customers | Responsive site + CMS + analytics |
| 2 | E-Commerce Development | ShoppingBag | End-to-end stores with payment integration, inventory, and conversion-optimized UX | Shopify / custom build + payment gateway |
| 3 | SaaS Product Development | Layers | Full-cycle SaaS: from product strategy and design to multi-tenant architecture and launch | MVP → production SaaS |
| 4 | AI Solutions | Brain | Custom AI features: chatbots, recommendation engines, document intelligence, and LLM integrations | Deployed AI feature or standalone AI product |
| 5 | Automation Systems | Zap | Business process automation using AI pipelines, RPA, and API integrations | Automated workflow reducing manual ops |
| 6 | Cloud Deployment & DevOps | Cloud | CI/CD pipelines, containerized deployments, infrastructure-as-code, and uptime monitoring | Production-ready cloud infrastructure |
| 7 | Hosting & Maintenance | Server | Managed hosting, performance monitoring, security patches, and ongoing feature support | SLA-backed monthly maintenance plan |
| 8 | Cybersecurity Services | Shield | Security audits, penetration testing, OWASP compliance, and secure architecture reviews | Security report + remediation plan |
| 9 | MERN Stack Development | Code | Full-stack web applications using MongoDB, Express, React, and Node.js | Scalable full-stack web app |

**Card design:** Icon (24px, brand accent color) → Service name (bold) → 1-sentence description → "Learn More →" ghost link. Cards in a 3-column responsive grid. Hover: accent color bleeds into the card top border (4px), icon scales 1.1x.

**Enhancement (added):** A "Most Requested" badge on SaaS Product Development and AI Solutions — draws attention to the highest-value services and signals market demand.

---

### 5.6 Featured Projects Section

**Section headline:** "What We've Shipped"  
**Section sub-copy:** "Real products. Real users. Real impact."

**Project Cards — required data per project:**

| Field | Requirement |
|-------|------------|
| Project name | Clear, branded |
| Tagline | One sentence on what the product does for its users |
| Status badge | `Live`, `Beta`, `In Development`, `Coming Soon` |
| Screenshot / mockup | Actual UI screenshot or high-fidelity mockup (1200×750px minimum) |
| Tech stack | Pill badges, max 6 |
| Business impact | 1–2 quantified outcomes (e.g., "Reduced manual data entry by 70%") |
| Role | What DeepStack built (e.g., "Full product — design, build, deploy") |
| Link | "View Project →" (external or case study page) |

**Projects:**

**PlaySphere AI**  
Tagline: An AI-powered gaming companion platform that personalizes recommendations, tracks stats, and connects players.  
Status: `Beta`  
Tech: `Next.js` `FastAPI` `PostgreSQL` `Gemini API` `Redis` `Vercel`  
Impact: Personalized game recommendations with <200ms response time across 1,000+ beta users.  
Role: Full product — concept, design, engineering, deployment.

**DataForge**  
Tagline: A no-code data pipeline builder that lets non-technical teams clean, transform, and visualize data without SQL.  
Status: `In Development`  
Tech: `React` `Node.js` `MongoDB` `Python` `Docker` `AWS`  
Impact: Target: cut data prep time by 60% for SMB analytics teams.  
Role: Full product.

**AI Knowledge Assistant**  
Tagline: An LLM-powered internal knowledge base assistant that answers employee questions from company documents in real time.  
Status: `Live`  
Tech: `LangChain` `OpenAI` `Supabase` `FastAPI` `React` `Railway`  
Impact: Deployed for 2 clients; reduced internal support tickets by 45%.  
Role: Full product — design through production deployment.

**[Stealth Product — NDA]**  
Tagline: A B2B SaaS platform in the FinTech space. Details available under NDA.  
Status: `In Development`  
Tech: Redacted  
Impact: —  
Role: Full product.

**Enhancement (added):**
- A "Case Study" secondary link on projects where deeper write-ups exist (opens `/projects/[slug]`).
- Filter tabs above the grid: `All` · `AI` · `SaaS` · `Web` · `Automation` — animated underline filter, no page reload.
- Horizontal scroll card deck on mobile, 2-column grid on desktop, first card spanning full width (hero project treatment for PlaySphere AI).

---

### 5.7 Technology Stack Section

**Section headline:** "Our Stack"  
**Section sub-copy:** "We choose tools based on what ships best, not what's trending."

**Organized into 5 categories (tabbed or grouped with dividers):**

| Category | Technologies |
|----------|-------------|
| **Frontend** | React, Next.js, TypeScript, Tailwind CSS |
| **Backend** | Node.js, Express, FastAPI, Python |
| **Databases** | PostgreSQL, MongoDB, Firebase, Supabase, Redis |
| **AI & ML** | OpenAI, Gemini, LangChain, HuggingFace |
| **Infrastructure** | Docker, AWS, Vercel, Railway, GitHub Actions, Nginx |

**Rendering:** Logo grid — each technology as an icon + name pill. On hover, a subtle tooltip with one sentence on how DeepStack uses this technology specifically (not a generic definition). This is a rare and differentiating detail.

**Enhancement (added):** A "Why we chose X" expandable note on 3–4 key technologies (e.g., "We default to Next.js over CRA because of its ISR capabilities and built-in API routes — critical for SaaS dashboards"). This demonstrates genuine expertise over buzzword collection.

---

### 5.8 Development Process Section

**Section headline:** "How We Work"  
**Section sub-copy:** "Seven stages. No surprises."

**Stages (revised with client-facing language):**

| Stage | Name | What the client gets |
|-------|------|---------------------|
| 01 | Discovery | A 60-minute scoping call, requirements doc, and project scope agreement |
| 02 | Planning | Technical architecture document, sprint plan, and timeline |
| 03 | Design | Figma prototypes with 2 revision rounds before dev begins |
| 04 | Development | Weekly demo calls, staging environment access, Slack updates |
| 05 | Testing | QA report, cross-browser and device testing, performance audit |
| 06 | Deployment | Live launch checklist, domain/DNS setup, monitoring configured |
| 07 | Support | 30-day free post-launch support, then monthly maintenance available |

**Visual treatment:** Horizontal timeline on desktop, vertical accordion on mobile. Each stage has an icon, a title, a "what you get" bullet, and an estimated duration range. The timeline connecting line animates on scroll (SVG `stroke-dashoffset` animation).

**Enhancement (added):** Average duration per stage (e.g., "Discovery — 1–2 days", "Design — 1–2 weeks"). This manages client expectations upfront and is a conversion differentiator — it shows DeepStack is organized and has done this before.

---

### 5.9 Stats & Achievements Section

**Display only verified, real numbers.** Placeholder values below — replace before launch.

| Stat | Value | Label |
|------|-------|-------|
| Projects delivered | `10+` | Across 3 countries |
| Client satisfaction | `100%` | Retention to date |
| Avg. delivery time | `6 wks` | MVP to production |
| Founders | `5` | With complementary expertise |

**Visual:** Large numeral (display font, accent color) + small label below. Numbers count up on scroll-into-view.

---

### 5.10 Testimonials Section

**Section headline:** "What Clients Say"

**Requirements per testimonial card:**
- Quote (2–4 sentences, genuine, specific — avoid generic praise)
- Client name
- Client title + company
- Client photo or company logo
- Rating (optional — only if ≥ 4.5/5)

**Enhancement (added):** If fewer than 3 real testimonials are available at launch, replace this section with a "Early Access Partners" section showing 2–3 company logos (clients/partners with permission) and a quote from a pilot client. An empty testimonials section with stock photos destroys credibility faster than having no section at all.

**Layout:** Auto-scrolling carousel on mobile, 2-column grid on desktop. Cards have a subtle left border in accent color.

---

### 5.11 Pricing Inquiry CTA Section

**Not a pricing table** — DeepStack's services are custom-quoted. This section bridges the gap.

**Headline:** "Ready to Build Something?"  
**Sub-copy:** "Tell us what you're working on. We'll scope it, price it honestly, and tell you what's possible."

**Three engagement paths (cards with icons):**

1. **Quick Consult** — 30-minute free call to discuss your idea. → "Book a Call" (Calendly link)
2. **Project Estimate** — Fill out a brief form and get a scoped estimate within 48 hours. → "Get an Estimate" (form)
3. **Technical Audit** — Already have a product? We'll review your architecture and give you a written report. → "Request an Audit"

**Enhancement (added — significant):** A **"Project Budget Estimator"** — a simple 3-step interactive widget where a visitor selects their project type, key features, and timeline preference, and gets a rough budget range. This is a lead qualification and trust-building tool in one. It doesn't replace human scoping but gives clients a frame before they reach out, which dramatically increases lead quality.

---

### 5.12 Contact Section

**Section headline:** "Let's Build Together"

**Form fields:**
- Name (required)
- Email (required, validated)
- Company / Project Name (optional)
- Service Interest (dropdown: Website / SaaS / AI / E-Commerce / Automation / Other)
- Project Budget Range (dropdown: <$1K / $1K–$5K / $5K–$15K / $15K–$50K / $50K+)
- Message (textarea, required, 50-char minimum)
- Submit: "Send Message"

**Right column (alongside form):**
- Email: hello@deepstack.tech
- Response time: "We respond within 24 hours on business days"
- Availability badge (matches nav badge)
- Social links: LinkedIn, GitHub, Twitter/X

**Enhancement (added):** After form submission, show an animated success state with a specific message: "Got it — [Name], expect a reply from our team within 24 hours. In the meantime, check out [Project Name]." Personalized with the submitted name and links to a relevant project based on the service selected.

---

### 5.13 Footer

**Columns:**
- **DeepStack:** Logo, one-line company description, social icons
- **Services:** Quick links to all 9 service categories
- **Company:** About, Projects, Process, Contact, Careers (Phase 2)
- **Legal:** Privacy Policy, Terms of Service, Cookie Policy

**Bottom bar:** © 2026 DeepStack Technologies · All rights reserved · Made with ♥ in India

**Enhancement (added):** A subtle "Currently open to new projects" availability status in the footer — consistent with the nav badge, reinforces availability at the point of decision.

---

## 6. Design System

### 6.1 Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg` | `#FAFAFA` | Page background |
| `--color-surface` | `#FFFFFF` | Cards, nav, modals |
| `--color-surface-muted` | `#F4F6F9` | Alt section backgrounds |
| `--color-accent` | `#2563EB` | CTAs, active states, highlights |
| `--color-accent-light` | `#EFF6FF` | Accent backgrounds, hover fills |
| `--color-accent-secondary` | `#7C3AED` | Gradient partner, AI-related sections |
| `--color-text-primary` | `#0F172A` | Headings, body |
| `--color-text-secondary` | `#475569` | Sub-copy, labels |
| `--color-text-muted` | `#94A3B8` | Captions, timestamps |
| `--color-border` | `#E2E8F0` | Card borders, dividers |
| `--color-success` | `#10B981` | Live badge, availability dot |
| `--color-warning` | `#F59E0B` | Beta badge |

**Signature gradient** (used sparingly — hero accent, section dividers): `linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)`

**Rationale:** This palette avoids the "dark hero with neon accent" cliché common in dev agency sites, and the "warm cream + terracotta" trend. The cool-blue/violet gradient reads as credibly technical without feeling cold. The off-white background (`#FAFAFA`) prevents the sterile all-white look while keeping the light theme premium.

### 6.2 Typography

| Role | Typeface | Weight | Size Scale |
|------|---------|--------|-----------|
| **Display** | `Syne` (Google Fonts) | 700, 800 | 56–80px |
| **Heading** | `Syne` | 600, 700 | 24–48px |
| **Body** | `Inter` | 400, 500 | 15–18px |
| **Mono / Code** | `JetBrains Mono` | 400 | 13–14px |
| **Label / Badge** | `Inter` | 600 | 11–12px, uppercase, letter-spacing: 0.08em |

**Rationale for Syne:** Geometric, slightly condensed, technical-feeling without being cold. Distinct from the ubiquitous Poppins/DM Sans combination used by 80% of dev agency sites. Inter as body preserves readability and system-level familiarity. JetBrains Mono in the hero terminal and tech stack adds an authentic engineering signal.

### 6.3 Spacing & Layout

- **Max content width:** 1200px
- **Section padding:** 96px vertical (desktop), 64px (mobile)
- **Grid:** 12-column CSS Grid, 24px gutters
- **Card border-radius:** 12px (standard), 16px (hero cards)
- **Border:** 1px solid `--color-border`
- **Box shadow (default card):** `0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)`
- **Box shadow (hover card):** `0 4px 24px rgba(37,99,235,0.10), 0 8px 40px rgba(0,0,0,0.07)`

### 6.4 Animation Principles

| Pattern | Spec | Usage |
|---------|------|-------|
| Scroll reveal | `opacity: 0→1, translateY: 20px→0`, 0.4s ease-out | All major section entries |
| Counter | `requestAnimationFrame` 1.2s | Stats section |
| Card hover lift | `translateY: -4px`, 0.2s ease | All cards |
| Hero particles | Slow drift, 8–12s loop, GPU-composited | Hero only |
| Typewriter cycle | 2s display, 0.4s fade, 3s interval | Hero headline word swap |
| Timeline draw | SVG `stroke-dashoffset` | Process section |
| Nav transition | `backdrop-filter` + `background-color`, 0.3s | On scroll |
| Tab switch | Sliding underline `transform: scaleX()` | Services, Stack, Projects |

**`prefers-reduced-motion` rule:** All animations wrapped with `@media (prefers-reduced-motion: reduce)` — disable all transforms and transitions, show final states immediately.

---

## 7. Technical Requirements

### 7.1 Stack Recommendation

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 14 (App Router) | SSG for performance, built-in SEO, API routes for form handling |
| Styling | Tailwind CSS + CSS custom properties | Utility-first speed with design token consistency |
| Animation | Framer Motion | Production-grade React animation, `useInView` hooks |
| Form handling | React Hook Form + Zod | Type-safe validation, minimal re-renders |
| Form backend | Resend (email API) or Formspree | Serverless, no backend infra needed at launch |
| Deployment | Vercel | Zero-config Next.js, analytics, edge CDN |
| Analytics | Vercel Analytics + PostHog (free tier) | Privacy-friendly, session replay for conversion optimization |
| CMS (Phase 2) | Sanity.io | For blog, project updates without code deploys |

### 7.2 Performance Targets

| Metric | Target |
|--------|--------|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse SEO | ≥ 95 |
| First Contentful Paint | < 1.2s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| Total bundle size (JS) | < 200KB gzipped |

**Image strategy:** All hero and project screenshots served as `.webp` via `next/image` with `priority` on above-fold images. Founder headshots: 200×200px WebP, lazy-loaded.

### 7.3 SEO Requirements

- Page `<title>`: "DeepStack Technologies — AI-Powered Software & SaaS Development"
- Meta description: "DeepStack Technologies builds AI solutions, SaaS products, business websites, and automation systems for modern businesses. Based in India. Serving global clients."
- Open Graph image: 1200×630px branded card
- Structured data: `Organization` schema, `WebSite` schema, `Person` schema for each founder
- Canonical URL on all pages
- Sitemap.xml auto-generated
- robots.txt configured

---

## 8. Content Requirements & Gaps

Items that must be collected from the team before development begins:

| Item | Owner | Status | Deadline |
|------|-------|--------|----------|
| Professional founder headshots (5×, min 400×400px) | All founders | ❌ Needed | Before design handoff |
| Real testimonial quotes + client permission | Sameer | ❌ Needed | Before launch |
| PlaySphere AI UI screenshots / mockups | Ayush | ❌ Needed | Before dev |
| AI Knowledge Assistant UI screenshots | Ayush | ❌ Needed | Before dev |
| Verified company stats (projects, clients) | Sameer | ❌ Needed | Before dev |
| Founder LinkedIn profile URLs | All founders | ❌ Needed | Before dev |
| Company email (hello@deepstack.tech) | Sameer | ❌ Needed | Before launch |
| Privacy Policy + Terms of Service | Legal review | ❌ Needed | Before launch |
| Domain (deepstack.tech or similar) | Sameer | ❌ Needed | ASAP |
| Google Analytics / Search Console setup | Suryansh | ❌ Needed | Before launch |

---

## 9. Accessibility Requirements

- All interactive elements keyboard-focusable with visible `:focus-visible` ring
- Color contrast ratio: ≥ 4.5:1 for body text, ≥ 3:1 for large text (WCAG AA)
- All images have descriptive `alt` text
- Form fields have associated `<label>` elements
- Founder headshots: `alt="[Name], [Title] at DeepStack Technologies"`
- Skip-to-content link as first focusable element
- ARIA landmarks: `<nav>`, `<main>`, `<footer>`, section `aria-label` attributes
- No content conveyed by color alone (badges use text + color)

---

## 10. Responsive Breakpoints

| Breakpoint | Width | Layout changes |
|-----------|-------|---------------|
| Mobile | < 640px | Single column, hamburger nav, horizontal scroll on tech/projects |
| Tablet | 640–1024px | 2-column grids, condensed nav |
| Desktop | ≥ 1024px | Full multi-column layouts, sticky nav |
| Wide | ≥ 1440px | Max-width container centered, no layout change |

---

## 11. Sections NOT in Original Plan (Enhancements Added)

1. **Availability Badge** — "Open to new projects" signal in nav + footer. Instantly answers a key visitor question.
2. **Project Budget Estimator Widget** — Interactive 3-step tool for lead qualification. Replaces a static "contact us for pricing" dead-end.
3. **Per-technology usage tooltips** in the Stack section — differentiates from buzzword lists.
4. **"Why we chose X" notes** in Stack section — demonstrates real architectural judgment.
5. **Process stage durations** — Manages client expectations, signals operational maturity.
6. **Case study deep-dive pages** (`/projects/[slug]`) — SEO value + detailed proof of work for high-intent visitors.
7. **Industry targeting strip** below hero fold — frames ICP for visitors, improves relevance.
8. **Personalized form submission confirmation** — Increases confidence immediately post-submission.
9. **Filter tabs on Projects** — Allows visitors to self-segment by interest without overwhelming them with all cards.
10. **Project filter by type** (AI / SaaS / Web / Automation) — Helps targeted visitors find relevant proof of work faster.

---

## 12. Sections to Reconsider / Remove from Original Plan

| Original Section | Recommendation | Reason |
|-----------------|---------------|--------|
| Generic "smooth animations" everywhere | Limit to 4–5 purposeful animations | Excessive animation signals AI-generated design, reduces perceived polish |
| "Premium cards" as a design principle | Replace with specific card specs (see §6.3) | "Premium" is an outcome, not a spec — designers need concrete measurements |
| Generic stock-style hero illustration | Replace with live code terminal animation | Illustrates real technical competence |
| Testimonials section with placeholder content at launch | Replace with "Partners" or hold until real quotes available | Fake or vague testimonials destroy credibility |

---

## 13. Development Phases

### Phase 1 — MVP Launch (Target: 6 weeks)
- All sections above, single-page scroll
- Contact form with email delivery
- Mobile responsive
- SEO metadata
- Vercel deployment

### Phase 2 — Growth (Months 2–4)
- `/projects/[slug]` case study pages
- Blog (Sanity CMS)
- Project Budget Estimator widget
- Analytics dashboard review + conversion optimization
- Careers page

### Phase 3 — Scale (Months 5+)
- Client portal (project status, invoices)
- Multi-language support (EN + Hindi at minimum)
- Interactive live demos of AI products embedded on site

---

## 14. Open Questions

1. **Domain:** Is `deepstack.tech` registered? If not, `deepstackhq.com` or `deepstack.dev` as alternatives?
2. **Testimonials:** Are any clients willing to provide quotes before launch? If not, plan for a "Partner Logos" section instead.
3. **PlaySphere AI:** Is there a live URL to link to, or only screenshots available?
4. **Budget Estimator:** Should this be built in Phase 1 or Phase 2? Recommended Phase 1 given its conversion value.
5. **Analytics:** Is PostHog acceptable (session replay has privacy implications — needs a cookie consent banner)?
6. **Calendly:** Does the team have a shared Calendly for the "Book a Call" CTA?

---

*End of Document — DeepStack Technologies Portfolio Website PRD v1.0*
