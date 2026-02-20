<!--
  Sync Impact Report
  ==================
  Version change: 1.0.0 → 2.0.0 (MAJOR — visual identity redefined)
  Modified principles:
    - I. Premium Visual Identity → I. Premium Minimal Visual Identity
      (removed blue gradient direction; adopted SaaS-level minimal
       white aesthetic; added anti-pattern list; added quality benchmarks)
    - II. Intentional Motion → II. Disciplined Motion
      (stricter rules: no bouncing, no floating icons, no overused
       fade-ins; SaaS motion standard added)
    - III. Mobile-First Responsive Design → III. Spacing & Responsive System
      (merged 8px system, vertical rhythm, generous padding rules)
  Added sections:
    - Quality Benchmark reference list (Stripe, Linear, Vercel)
    - Design anti-patterns (explicit MUST NOT list)
    - Design System Principles subsection under Standards
  Removed sections: None
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ no changes needed
      (Constitution Check is dynamic)
    - .specify/templates/spec-template.md ✅ no changes needed
      (spec structure is feature-agnostic)
    - .specify/templates/tasks-template.md ✅ no changes needed
      (task template is feature-agnostic)
  Follow-up TODOs: None
-->

# Sky Route Visa Consultancy Constitution

## Core Principles

### I. Premium Minimal Visual Identity

Every page and component MUST convey trust, professionalism, and
modern sophistication through a minimal, typographic-driven design
language. The visual standard is premium SaaS — not traditional
consultancy.

**Design Philosophy**:
- Minimal, structured, spacious layouts
- Clean white backgrounds as the dominant surface
- Typography-driven hierarchy — headlines MUST carry visual weight
- Accent color used strategically and sparingly (never as a fill)
- Grid-based layout using a 12-column system
- Modern font pairing (max 2 families, strict hierarchy)
- Clean section transitions with generous whitespace
- Accessible color contrast ratios MUST meet WCAG AA minimum

**Design Anti-Patterns (MUST NOT)**:
- MUST NOT resemble a WordPress template or Bootstrap theme
- MUST NOT use cheap gradients, heavy gradient backgrounds,
  or multi-stop decorative gradients
- MUST NOT use bulky shadows or excessive drop shadows
- MUST NOT use excessive borders or visible grid lines
- MUST NOT have visual clutter, icon overload, or decorative noise
- MUST NOT look like a 2015 corporate website or a generic local
  consultancy site
- The final output MUST visually compete with Stripe, Linear,
  Vercel, and modern fintech brands

**Quality Benchmark**:
Every section MUST feel deliberate and refined. If the UI looks
like a typical local consultancy website, it has failed. The bar
is high-end SaaS in 2026.

### II. Disciplined Motion

All animation MUST be subtle, intentional, and purposeful. Motion
MUST feel like modern SaaS — never flashy, never distracting.

- Framer Motion for all animations (enter/exit, hover, scroll reveals)
- No GSAP, no Lenis, no additional animation libraries
- Every animation MUST have a clear UX purpose (guide attention,
  indicate state change, or reinforce hierarchy)
- Motion timing MUST be medium-paced — never jarring, never sluggish

**Motion Anti-Patterns (MUST NOT)**:
- MUST NOT use bouncing animations
- MUST NOT use floating icons or decorative moving elements
- MUST NOT rely on overused fade-in patterns as the only motion
- MUST NOT use distracting effects (parallax abuse, particle
  systems, or gratuitous transitions)
- MUST NOT use motion that draws attention to itself rather than
  to content

### III. Spacing & Responsive System

All layouts MUST be designed mobile-first with a strict spacing
system that enforces visual rhythm and generous breathing room.

- Strict 8px spacing system enforced globally
- Large vertical rhythm between sections — no cramped layouts
- Generous padding on all containers and sections
- Consistent spacing scale across all components
- Fully responsive from 320px to ultra-wide displays
- No horizontal overflow or layout shift at any breakpoint
- Touch targets MUST meet minimum 44px size on mobile

### IV. Modular Component Architecture

Code MUST be organized into small, single-responsibility, reusable
components following design system principles.

- Modular folder structure: components, layouts, sections, utils
- Reusable layout system — no duplicated wrapper logic
- No repeated business logic; extract shared behavior into hooks
  or utilities
- Every component MUST have a single, clear responsibility
- Clean folder architecture with predictable file locations
- Components MUST follow design system tokens (spacing, color,
  typography) — no magic numbers

### V. Type Safety & Code Quality

All code MUST be type-safe and follow consistent formatting and
linting standards.

- TypeScript strict mode enabled; no `any` types without explicit
  justification
- ESLint and Prettier enforced; zero warnings policy
- Named exports preferred over default exports
- Imports MUST be organized: external, internal, types, styles

### VI. Performance First

The production build MUST achieve a Lighthouse score of 90+ across
all four audit categories (Performance, Accessibility, Best
Practices, SEO).

- Images MUST use next-gen formats (WebP/AVIF) with proper sizing
- Code splitting where appropriate for route-level chunks
- Lazy loading for below-the-fold sections and heavy components
- No cumulative layout shift (CLS MUST be < 0.1)
- Static-first architecture — pre-render everything possible
- Animations MUST NOT cause jank or dropped frames

### VII. Security & Secret Management

No secret, credential, or API key MUST ever be exposed to the
client bundle.

- All secrets stored in `.env` files, never committed to version
  control
- Server-side form validation mandatory before any data processing
- Supabase integration MUST use server-side routes or edge functions
  for privileged operations
- Email credentials MUST only exist in environment variables
- Basic rate limiting MUST be implemented or documented for all
  form submission endpoints
- `.env*` patterns MUST be in `.gitignore`

### VIII. SEO & Accessibility

The site MUST be discoverable by search engines and usable by
assistive technologies.

- Semantic HTML elements used throughout (nav, main, section,
  article, footer)
- All images MUST have meaningful alt text
- Proper heading hierarchy (single h1 per page, sequential levels)
- Open Graph and Twitter meta tags on every page
- Structured data (JSON-LD) for local business schema
- Keyboard navigable; focus indicators visible

## Technology & Performance Standards

**Stack**:
- Framework: Next.js (static export / SSG preferred)
- Language: TypeScript (strict mode)
- Styling: Tailwind CSS
- Animation: Framer Motion (only)
- Backend/DB: Supabase (auth, forms, data)
- Deployment: Vercel or equivalent static host

**Design System Foundations**:
- 8px spatial grid for all spacing decisions
- Large typography scale with strong headline presence
- Minimal color palette — white dominant, single accent color
- 12-column grid system for page layout
- Premium micro-interactions on interactive elements
- Clean section transitions (no decorative dividers)

**Performance Budgets**:
- Lighthouse Performance: 90+
- Lighthouse Accessibility: 90+
- Lighthouse Best Practices: 90+
- Lighthouse SEO: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Total bundle size (initial load): < 200KB gzipped JS

**Environment Variables**:
- All secrets in `.env.local` (never committed)
- Public env vars prefixed with `NEXT_PUBLIC_` only when safe
- Production builds MUST fail if required env vars are missing

## Development Workflow & Quality Gates

**Branching**: Feature branches off `main`; PRs required for merge.

**Quality Gates (every PR)**:
1. TypeScript compiles with zero errors
2. ESLint passes with zero warnings
3. Build succeeds (`next build`)
4. No secrets in committed files (enforced via `.gitignore` review)
5. Responsive check: mobile (375px), tablet (768px), desktop (1440px)
6. Lighthouse audit run on affected pages
7. Visual quality check: does it meet the SaaS-level bar?

**Commit Convention**: Conventional Commits
(`feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `perf:`, `chore:`)

**Folder Structure** (enforced):
```
src/
├── app/              # Next.js app router pages
├── components/       # Reusable UI components
│   ├── ui/           # Atomic design elements
│   └── sections/     # Page-level sections
├── layouts/          # Layout wrappers
├── hooks/            # Custom React hooks
├── lib/              # Utilities, helpers, config
├── styles/           # Global styles, Tailwind config
└── types/            # Shared TypeScript types
```

## Governance

This constitution is the authoritative reference for all
development decisions on the Sky Route Visa Consultancy project.
All code contributions MUST comply with these principles.

- **Amendments** require documented rationale and explicit approval
  before merging.
- **Versioning** follows semantic versioning: MAJOR for principle
  removals or redefinitions, MINOR for additions or expansions,
  PATCH for clarifications.
- **Compliance review**: every PR MUST be checked against
  applicable principles before merge.
- **Complexity justification**: any deviation from these principles
  MUST be justified in writing (PR description or ADR).
- **Runtime guidance**: see `CLAUDE.md` for agent-specific
  development instructions.

**Version**: 2.1.0 | **Ratified**: 2026-02-19 | **Last Amended**: 2026-02-20
