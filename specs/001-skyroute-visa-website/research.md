# Research: SkyRoute Visa Consultancy Website

**Branch**: `001-skyroute-visa-website` | **Date**: 2026-02-20

## R1: Font Pairing Strategy

**Decision**: Geist (headings) + Inter (body)

**Rationale**: Geist is Vercel's own geometric sans-serif, designed for modern web applications. It provides sharp, professional headings with tight tracking that matches the SaaS-level aesthetic (used by Vercel itself). Inter is the industry standard for body text — highly legible at all sizes, excellent language support, and variable-weight for performance. Both are available via `next/font/google` (Inter) and `next/font/local` (Geist), enabling zero-CLS font loading.

**Alternatives considered**:
- Satoshi + Inter: Satoshi requires self-hosting; marginal visual difference from Geist
- Inter Tight + Inter: Too similar for heading/body contrast
- Poppins + Inter: Poppins is overused in Pakistani web design, reducing uniqueness

---

## R2: Form Handling Architecture

**Decision**: Next.js API Route (`POST /api/consultation`)

**Rationale**: API routes provide a standard REST endpoint that supports middleware patterns (rate limiting, CORS), returns structured JSON responses, and can be tested independently with curl or Postman. Server Actions would tightly couple the form to React's form action protocol and complicate error response handling.

**Alternatives considered**:
- Server Actions: Simpler code but less control over HTTP response codes, harder to rate-limit
- External API (separate Express): Unnecessary complexity for a single endpoint
- Supabase Edge Functions: Vendor lock-in, adds latency, harder to debug locally

---

## R3: Animation Architecture

**Decision**: Framer Motion only

**Rationale**: Framer Motion provides all needed animation patterns for this project:
- **Component animations**: `motion` components handle mount/unmount, hover states, staggered children declaratively.
- **Scroll reveals**: `useInView` hook combined with `motion` variants provides smooth fade-up reveals on scroll.
- **Hover interactions**: `whileHover={{ scale: 1.02 }}` for card elevation.
- **Page transitions**: `AnimatePresence` for smooth page-level transitions.

Using a single animation library eliminates ~35KB of bundle overhead (GSAP ~30KB + Lenis ~5KB) and removes complexity from having three animation tools with overlapping concerns.

**Permitted patterns** (per spec):
- Fade-up: `{ opacity: 0, y: 20 }` → `{ opacity: 1, y: 0 }`
- Subtle hover scale: `scale: 1.02`
- Smooth page transitions
- Duration: 0.4–0.6s with ease-out easing

**Prohibited patterns** (per spec):
- No parallax, no scroll hijacking
- No bouncing, no floating icons, no spinning
- No sliding from multiple directions
- No carousel auto-play or complex scroll-linked timelines

**Alternatives considered**:
- Framer Motion + GSAP + Lenis (previous plan): Over-engineered. The process timeline does not require GSAP's frame-accurate scroll-linking. A simple staggered fade-up in Framer Motion achieves the "minimal step layout" the spec requires.
- CSS animations only: Insufficient for staggered reveals and React-lifecycle-aware animations.

---

## R4: Image Optimization Strategy

**Decision**: Next.js `<Image>` component with static imports

**Rationale**: Next.js Image provides automatic WebP/AVIF conversion, responsive `srcset` generation, lazy loading, and blur placeholders — all out of the box.

**Image categories**:
- Hero: No background image — clean white with typography only
- Service page decorations: Optional subtle illustrations, WebP format
- Testimonial avatars: Optional initials/icons if not provided

---

## R5: Rate Limiting Approach

**Decision**: In-memory token bucket rate limiter in API route

**Rationale**: Single form endpoint with low expected traffic. A simple in-memory Map tracking IP + timestamp is sufficient. No external dependency needed.

**Implementation**: Allow 10 submissions per IP per hour. Return `429 Too Many Requests` with `Retry-After` header.

**Scaling path**: If traffic grows, migrate to Vercel Edge Middleware with Upstash Redis.

**Alternatives considered**:
- Upstash Redis: Over-engineered for launch
- No rate limiting: Violates Constitution Principle VII

---

## R6: Supabase Access Pattern

**Decision**: Server-only Supabase client in API route

**Rationale**: The Supabase client is instantiated only in the API route handler using `SUPABASE_URL` and `SUPABASE_ANON_KEY`. These are server-side environment variables (no `NEXT_PUBLIC_` prefix), ensuring they never reach the client bundle. INSERT-only access via SQL policy.

**Alternatives considered**:
- Client-side Supabase with RLS: Exposes Supabase URL/key to client; violates Principle VII
- Supabase Edge Functions: Unnecessary complexity

---

## R7: Component Library Strategy

**Decision**: shadcn/ui (selective installation, fully customized)

**Rationale**: shadcn/ui copies component source into the project (not an npm dependency), allowing full customization. Only install: Button, Input, Textarea, Select, Accordion. Components are fully restyled to match the premium minimal design system — no default shadcn/ui appearances are acceptable.

**Customization requirements**:
- Override all default styling with SkyRoute design tokens
- Large input sizes, soft borders, accent focus rings
- No default shadcn shadows or border colors
- Every component MUST look custom-built

**Alternatives considered**:
- Radix UI directly: shadcn wraps Radix; saves boilerplate
- Material UI: Too opinionated, Google aesthetic conflicts with SaaS brand
- Build from scratch: Unnecessary when shadcn provides accessible primitives

---

## R8: Email Delivery

**Decision**: Nodemailer with SMTP credentials

**Rationale**: Standard Node.js email library. Works with any SMTP provider (Gmail App Password, SendGrid SMTP, Mailgun SMTP). Configuration via environment variables.

**Failure handling**: If email fails, consultation request is still stored in Supabase. API returns success to user. Email failure is logged.

**Alternatives considered**:
- Resend: Cleaner API but adds dependency and cost
- SendGrid API: Overkill for single notification emails
