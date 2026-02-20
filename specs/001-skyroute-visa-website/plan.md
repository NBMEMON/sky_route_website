# Implementation Plan: SkyRoute Visa Consultancy Website

**Branch**: `001-skyroute-visa-website` | **Date**: 2026-02-20 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-skyroute-visa-website/spec.md`

## Summary

Build a premium, minimal, modern 10-page visa consultancy website for SkyRoute (Karachi, Pakistan) using Next.js 14 App Router with TypeScript. The visual standard is SaaS-level (Stripe, Linear, Vercel). The site features a clean homepage with 6 sections, 3 visa service detail pages using a reusable template, a consultation form backed by Supabase and Nodemailer, and supporting pages. Architecture is static-first with a single API route for form handling. Framer Motion is the only animation library. The build process follows a design-system-first approach with incremental page development and polish passes.

## Technical Context

**Language/Version**: TypeScript 5.x on Next.js 14 (App Router)
**Primary Dependencies**: TailwindCSS, shadcn/ui (selective, customized), Framer Motion, React Hook Form, Zod, clsx, tailwind-merge, Lucide React
**Storage**: Supabase (PostgreSQL) — single table `consultation_requests`
**Testing**: Manual Lighthouse audits + responsive cross-device checks
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge); Vercel deployment
**Project Type**: Web application (single Next.js project with API route)
**Performance Goals**: Lighthouse 90+ all categories, FCP < 1.5s, LCP < 2.5s, CLS < 0.1
**Constraints**: Initial JS bundle < 200KB gzipped, no client-side secret exposure, Framer Motion only (no GSAP, no Lenis)
**Scale/Scope**: 10 pages, 1 database table, 1 API endpoint (consultation submit)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Status | Evidence |
|---|-----------|--------|----------|
| I | Premium Minimal Visual Identity | ✅ PASS | White-dominant layout, #1D4ED8 accent (strategic only), text-5xl/6xl hero typography, 12-col grid, max-w-7xl container, no gradients, no bulky shadows. Quality benchmark: Stripe/Linear/Vercel. |
| II | Disciplined Motion | ✅ PASS | Framer Motion only. Permitted: fade-up, translateY, scale 1.02, page transitions. Duration 0.4–0.6s ease-out. No bouncing, floating icons, parallax, carousel, scroll hijacking. |
| III | Spacing & Responsive System | ✅ PASS | 8px spacing system, py-24 minimum section spacing, mobile-first, 320px–ultra-wide, 44px touch targets. |
| IV | Modular Component Architecture | ✅ PASS | Design-system-first approach: tokens → components → sections → pages. Reusable service page template. No magic numbers. |
| V | Type Safety & Code Quality | ✅ PASS | TypeScript strict mode, ESLint + Prettier, named exports, organized imports. |
| VI | Performance First | ✅ PASS | Static-first SSG, code splitting per route, lazy loading below-fold, WebP/AVIF images, < 200KB JS budget. No heavy animation libs. |
| VII | Security & Secret Management | ✅ PASS | API route for form handling, env vars for SUPABASE_URL, SUPABASE_ANON_KEY, SMTP credentials. .env* in .gitignore. |
| VIII | SEO & Accessibility | ✅ PASS | Semantic HTML, per-page metadata, OpenGraph, JSON-LD local business, sitemap, robots.txt, WCAG AA contrast. |

**GATE RESULT**: ✅ ALL PASS — Proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/001-skyroute-visa-website/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── consultation-api.md
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx                 # Root layout (fonts, metadata)
│   ├── page.tsx                   # Homepage
│   ├── study-visa/
│   │   └── page.tsx
│   ├── visit-visa/
│   │   └── page.tsx
│   ├── family-reunion/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── consultation/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── faq/
│   │   └── page.tsx
│   ├── privacy-policy/
│   │   └── page.tsx
│   ├── terms/
│   │   └── page.tsx
│   ├── api/
│   │   └── consultation/
│   │       └── route.ts           # Server-side form handler
│   ├── sitemap.ts                 # Dynamic sitemap generation
│   └── robots.ts                  # Robots.txt generation
├── components/
│   ├── ui/
│   │   ├── button.tsx             # Primary/secondary/outline variants
│   │   ├── card.tsx               # Base card with hover elevation
│   │   ├── input.tsx              # Large input, soft border, accent focus
│   │   ├── textarea.tsx           # Matching input style
│   │   ├── select.tsx             # Dropdown matching design system
│   │   ├── accordion.tsx          # FAQ accordion
│   │   └── container.tsx          # Centered max-w-7xl wrapper
│   ├── sections/
│   │   ├── hero.tsx               # Large typography, 2 CTAs, fade-in
│   │   ├── services-preview.tsx   # 3 clean cards, hover scale 1.02
│   │   ├── trust-section.tsx      # Metrics/trust statements grid
│   │   ├── process-section.tsx    # Minimal horizontal steps
│   │   ├── testimonials.tsx       # Static minimal cards (no carousel)
│   │   ├── cta-section.tsx        # Centered, accent button, strong type
│   │   ├── service-hero.tsx       # Service page hero header
│   │   ├── service-content.tsx    # Overview, eligibility, documents, process
│   │   ├── service-cta.tsx        # Service page bottom CTA
│   │   └── consultation-form.tsx  # Form with large inputs, generous spacing
│   ├── layout/
│   │   ├── navbar.tsx             # Sticky, backdrop blur, minimal links
│   │   ├── mobile-menu.tsx        # Clean mobile nav drawer
│   │   ├── footer.tsx             # Clean structured footer
│   │   └── section-wrapper.tsx    # py-24 section with fade-up animation
│   └── animation/
│       └── fade-up.tsx            # Reusable Framer Motion fade-up wrapper
├── hooks/
│   └── use-in-view.ts             # Intersection Observer for scroll reveals
├── lib/
│   ├── supabase.ts               # Supabase client (server-only)
│   ├── email.ts                   # Nodemailer config (server-only)
│   ├── validation.ts              # Zod schemas
│   ├── constants.ts               # Site config, nav links
│   ├── utils.ts                   # cn() helper, misc utilities
│   └── metadata.ts                # SEO metadata generators
├── styles/
│   └── globals.css                # Tailwind directives, CSS variables, design tokens
├── types/
│   └── index.ts                   # Shared TypeScript interfaces
└── data/
    ├── services.ts                # Visa service content (study, visit, family)
    ├── testimonials.ts            # Client testimonial data
    ├── faq.ts                     # FAQ questions and answers
    └── process-steps.ts           # 4-step process data
```

**Structure Decision**: Single Next.js project with App Router. No separate backend — a single API route handles consultation form submissions. All page content is statically rendered. Data files in `src/data/` keep content separate from components. Animation is exclusively Framer Motion with a single reusable `fade-up` component.

## Phase 0: Research Findings

All technology decisions are resolved. See [research.md](./research.md) for detailed rationale.

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Font pairing | Geist (headings) + Inter (body) | Geist is modern geometric sans from Vercel ecosystem; Inter is highly legible. Both free, variable-weight, excellent CLS. |
| Form handling | Next.js API Route (not Server Action) | Standard POST endpoint, supports rate limiting middleware, testable with curl. |
| Animation architecture | Framer Motion only | Single library for all animation. fade-up, translateY, scale 1.02, page transitions. 0.4–0.6s ease-out. No GSAP, no Lenis. |
| Image strategy | Next.js `<Image>` with static imports | Automatic WebP/AVIF, responsive srcset, blur placeholder. |
| Rate limiting | In-memory rate limiter in API route | Simple token bucket per IP. Single endpoint, low traffic. |
| Supabase access | Server-only via `@supabase/supabase-js` | Client never imports Supabase. API route creates client with server env vars. |
| Email | Nodemailer with SMTP | Standard Node.js email. Gmail App Password or any SMTP provider. |
| Component library | shadcn/ui (selective, fully customized) | Only needed components. Source copied into project. Fully restyled to match premium minimal design — no default appearances. |

## Phase 1: Design

### Data Model

See [data-model.md](./data-model.md) for full entity definitions.

**Primary Entity**: `consultation_requests` table in Supabase PostgreSQL.

| Column | Type | Constraints |
|--------|------|-------------|
| id | uuid | PK, default `gen_random_uuid()` |
| full_name | text | NOT NULL |
| email | text | NOT NULL |
| phone | text | NOT NULL |
| visa_type | text | NOT NULL, one of: study, visit, family-reunion |
| country_interest | text | nullable |
| message | text | NOT NULL |
| created_at | timestamptz | NOT NULL, default `now()` |

**Static Data** (TypeScript files, not database):
- Visa services (3 items with overview, eligibility, documents, process)
- Testimonials (6–8 items with name, service, text)
- FAQ items (10–15 question/answer pairs)
- Process steps (4 items with title, description)

### API Contract

See [contracts/consultation-api.md](./contracts/consultation-api.md).

**Single endpoint**: `POST /api/consultation`

- **Input**: JSON body with `full_name`, `email`, `phone`, `visa_type`, `country_interest`, `message`
- **Validation**: Zod schema (server-side)
- **Success**: `201 Created` with `{ success: true, message: "..." }`
- **Errors**: `400` (validation), `429` (rate limit), `500` (server error)

### Design System Tokens

These tokens are defined in `tailwind.config.ts` and `globals.css`:

**Colors**:
- Primary accent: `#1D4ED8` (deep blue) — buttons, highlights, active states only
- Background: `#FFFFFF` (white) — dominant surface
- Surface: `#F8FAFC` (soft gray) — alternate section backgrounds
- Text primary: `#0F172A` (dark) — headings and body
- Text secondary: `#64748B` (slate) — supporting text

**Typography Scale**:
- Hero: `text-5xl md:text-6xl font-semibold tracking-tight`
- Section heading: `text-3xl md:text-4xl font-semibold tracking-tight`
- Body: `text-base md:text-lg leading-relaxed`

**Spacing**:
- Section padding: `py-24` minimum
- Container: `max-w-7xl mx-auto px-6`
- Component gaps: 8px grid system (`gap-2`, `gap-4`, `gap-6`, `gap-8`, etc.)

**Animation**:
- Fade-up: `{ opacity: 0, y: 20 }` → `{ opacity: 1, y: 0 }`
- Duration: `0.5s`
- Easing: `easeOut`
- Hover scale: `scale: 1.02`
- Stagger children: `0.1s` delay between items

### Architecture Decisions

1. **Static-first with targeted server endpoint**: All 10 pages are statically generated at build time. Only `/api/consultation` runs server-side at request time. This maximizes performance and cacheability.

2. **Data in TypeScript files, not CMS**: Content stored as typed TypeScript constants in `src/data/`. Avoids CMS complexity for infrequent content changes.

3. **Framer Motion only**: Single animation library eliminates bundle overhead from GSAP (~30KB) and Lenis (~5KB). Framer Motion's `useInView` and `motion` components handle all needed animation patterns (fade-up, hover, stagger). No scroll-hijacking.

4. **Design-system-first build process**: Tokens and base components built before any page. Ensures visual consistency from the start and prevents "template-like" appearance.

5. **Incremental homepage**: Sections built one at a time with spacing/typography review between each. Prevents visual inconsistency from building everything at once.

## Complexity Tracking

No constitution violations. All principles satisfied.

| Consideration | Resolution |
|---------------|------------|
| Constitution lists GSAP + Lenis | Spec explicitly restricts to Framer Motion only per user direction. Constitution amendment recommended. |

## Phases & Deliverables

### Phase 1 — Design System First

**Goal**: Establish all visual foundations before building any page content. Stop and visually review before proceeding.

1. Verify project setup (Next.js 14, TypeScript, TailwindCSS, Framer Motion, shadcn/ui)
2. Define color tokens in `tailwind.config.ts` — accent #1D4ED8, white #FFFFFF, gray #F8FAFC, text #0F172A
3. Define typography scale in `globals.css` — hero text-5xl/6xl, section text-3xl/4xl, body text-base/lg
4. Configure 8px spacing system in Tailwind config
5. Create `Container` component — centered max-w-7xl with consistent horizontal padding
6. Create `SectionWrapper` component — py-24 with Framer Motion fade-up on scroll
7. Create `Button` component — primary (accent fill), secondary (outline), proper sizing
8. Create `Card` component — minimal border, hover scale 1.02 transition
9. Create `FadeUp` animation wrapper — reusable Framer Motion fade-up
10. Build `Navbar` — sticky, backdrop-blur, minimal links, mobile menu toggle
11. Build `Footer` — clean structured layout, contact info, social links, no visual noise

**Checkpoint**: ✋ STOP — Review design system components in isolation. Verify spacing, typography, color usage match SaaS-level quality before building pages.

**Deliverable**: Complete design system; root layout with navbar + footer rendering correctly.

---

### Phase 2 — Homepage Layout (Incremental)

**Goal**: Build homepage section by section, reviewing spacing and typography after each addition. Do NOT build entire homepage at once.

1. Build Hero section — large typography headline, minimal subtext, two clean buttons, no background graphics, fade-in animation only
2. **Review**: Check spacing, typography scale, button sizing. Adjust if needed.
3. Build Services Preview — 3 clean cards, minimal borders, hover slight elevation (scale 1.02), no gradient cards
4. **Review**: Check vertical rhythm between Hero → Services. Consistent py-24 spacing.
5. Build Trust Section — clean metrics or trust statements, structured grid layout
6. Build Process Section — minimal step layout, horizontal on desktop, stacked on mobile, clean typography
7. Build Testimonials — minimal cards, simple and clean, no carousel
8. Build Final CTA — clean centered section, solid accent button, strong typographic presence

**Checkpoint**: Full homepage visible. Review end-to-end scroll experience.

**Deliverable**: Complete 6-section homepage with consistent vertical rhythm and minimal animations.

---

### Phase 3 — Polish Pass

**Goal**: Refine the homepage to meet SaaS-level quality. Remove anything that feels "template-like".

1. Adjust spacing — ensure py-24 consistency, check horizontal padding alignment
2. Refine typography — verify heading/body scale reads well at all breakpoints
3. Remove unnecessary borders — if any card or section border feels heavy, simplify
4. Remove excessive shadows — only subtle elevation on hover, no resting shadows
5. Simplify UI if cluttered — remove decorative elements, reduce icon usage
6. Check mobile layout — verify stacking, touch targets, reading flow
7. Validate against quality benchmark — does it feel like Stripe/Linear/Vercel?

**Checkpoint**: Homepage passes visual quality gate. No section looks generic.

**Deliverable**: Polished homepage ready for production.

---

### Phase 4 — Service Pages Using Template

**Goal**: Create a reusable service page template and build all 3 visa pages with strict consistency.

1. Create shared service page template components:
   - `ServiceHero` — large typography header with visa type name
   - `ServiceContent` — overview, eligibility, documents, process sections
   - `ServiceCTA` — clean centered CTA linking to consultation with visa type pre-indicated
2. Build Study Visa page using template + content from `src/data/services.ts`
3. Build Visit Visa page using template + content
4. Build Family Reunion page using template + content
5. Verify all 3 pages have identical layout structure — only content differs

**Deliverable**: 3 consistent service pages using reusable template system.

---

### Phase 5 — Form + Backend

**Goal**: Only after UI is finalized, implement the full consultation form flow.

1. Build consultation page layout with form
2. Create form with React Hook Form + Zod client-side validation
3. Style form inputs: large, soft borders, accent focus ring, generous spacing, clean error messages
4. Create `POST /api/consultation` route with server-side Zod validation
5. Implement Supabase integration (insert into `consultation_requests`)
6. Implement Nodemailer email notification on successful submission
7. Add loading state, success message, and error handling UI
8. Implement in-memory rate limiting (10 requests/IP/hour)

**Also build remaining pages**:
9. About page — company background, mission, clean layout
10. Contact page — office details (Karachi), phone, email, working hours
11. FAQ page — accordion with common visa questions
12. Privacy Policy page — standard text with proper heading hierarchy
13. Terms page — standard text with proper heading hierarchy

**Deliverable**: Fully functional form + all 10 pages complete.

---

### Phase 6 — Final Polish + SEO + Deploy

**Goal**: Reduce animation intensity, ensure visual consistency, optimize for production.

1. Review and reduce animation intensity — ensure subtle, not attention-seeking
2. Check visual consistency across all 10 pages
3. Improve spacing where needed — generous whitespace, no cramped sections
4. Ensure modern aesthetic — remove anything that feels "template-like"
5. Implement `sitemap.ts` and `robots.ts`
6. Add JSON-LD structured data (LocalBusiness schema)
7. Add OpenGraph and Twitter meta tags to every page
8. Optimize all images (WebP/AVIF, proper sizing, blur placeholders)
9. Audit and fix CLS issues
10. Validate responsive design at 375px, 768px, 1440px
11. Run Lighthouse audits — iterate until 90+ on all categories
12. Create `.env.example` with all required variable names
13. Deploy to Vercel with environment variables
14. Test live form submission and email delivery

**Deliverable**: Production-ready, deployed website meeting all success criteria.
