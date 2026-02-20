---
description: "Task list for SkyRoute Visa Consultancy Website"
---

# Tasks: SkyRoute Visa Consultancy Website

**Input**: Design documents from `/specs/001-skyroute-visa-website/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/consultation-api.md

**Tests**: No test tasks included — not requested in spec.

**Organization**: Tasks follow the 6-phase plan structure, mapped to user stories for traceability. Design system is built first, homepage incrementally, then service pages, then form/backend, with polish passes between phases.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Project Foundation)

**Purpose**: Verify project setup, install missing dependencies, configure design tokens.

- [ ] T001 Verify Next.js 14 project compiles and runs with `npm run dev`
- [ ] T002 Install missing dependencies: `framer-motion`, ensure `shadcn/ui` components available (Button, Input, Textarea, Select, Accordion) in `src/components/ui/`
- [ ] T003 [P] Define color tokens in `tailwind.config.ts` — extend theme with accent `#1D4ED8`, background `#FFFFFF`, surface `#F8FAFC`, text-primary `#0F172A`, text-secondary `#64748B`
- [ ] T004 [P] Define typography scale and 8px spacing system in `tailwind.config.ts` — configure font families (Geist headings, Inter body), font sizes matching spec (hero 5xl/6xl, section 3xl/4xl, body base/lg)
- [ ] T005 [P] Configure global CSS in `src/styles/globals.css` — Tailwind directives, CSS custom properties for design tokens, base body styles (antialiased, text-primary color, Inter font)
- [ ] T006 Configure root layout in `src/app/layout.tsx` — load Geist + Inter fonts via `next/font`, set default metadata, wrap children with base structure

**Checkpoint**: Project builds, fonts load, design tokens accessible in Tailwind classes.

---

## Phase 2: Foundational (Design System Components)

**Purpose**: Build all reusable UI and layout components before any page content. MUST complete before user story work.

**⚠️ CRITICAL**: No page work can begin until this phase is complete.

### Core UI Components

- [ ] T007 [P] Create `Container` component in `src/components/ui/container.tsx` — centered `max-w-7xl mx-auto px-6` wrapper, accepts `className` prop for overrides
- [ ] T008 [P] Create `SectionWrapper` component in `src/components/layout/section-wrapper.tsx` — `py-24` padding, optional `bg` prop for alternate surface color (#F8FAFC), integrates FadeUp animation on scroll
- [ ] T009 [P] Create `FadeUp` animation component in `src/components/animation/fade-up.tsx` — reusable Framer Motion wrapper: `{ opacity: 0, y: 20 }` → `{ opacity: 1, y: 0 }`, duration 0.5s ease-out, triggers on `useInView`
- [ ] T010 [P] Customize `Button` component in `src/components/ui/button.tsx` — variants: primary (bg-accent #1D4ED8, white text), secondary (outline, accent border), ghost. Large sizing, proper padding, no bulky shadows
- [ ] T011 [P] Create `Card` component in `src/components/ui/card.tsx` — minimal border (border-gray-100), rounded-xl, no resting shadow, hover `scale: 1.02` via Framer Motion `whileHover`, smooth transition 0.4s ease-out
- [ ] T012 [P] Customize `Input` component in `src/components/ui/input.tsx` — large size, soft border (border-gray-200), accent focus ring (`focus:ring-blue-700`), generous padding, clean error state styling
- [ ] T013 [P] Customize `Textarea` component in `src/components/ui/textarea.tsx` — matching Input styling, large size, soft border, accent focus ring
- [ ] T014 [P] Customize `Select` component in `src/components/ui/select.tsx` — matching Input styling, accent focus ring, clean dropdown
- [ ] T015 [P] Customize `Accordion` component in `src/components/ui/accordion.tsx` — clean open/close with Framer Motion animation, minimal borders, generous spacing

### Layout Components

- [ ] T016 Create `Navbar` component in `src/components/layout/navbar.tsx` — sticky top-0, backdrop-blur-md, minimal links (Home, Services dropdown, About, Consultation, Contact, FAQ), SkyRoute logo/text-mark, clean white background with subtle border-bottom on scroll
- [ ] T017 Create `MobileMenu` component in `src/components/layout/mobile-menu.tsx` — hamburger toggle, full-screen or slide-in nav drawer, all page links, smooth open/close animation via Framer Motion AnimatePresence
- [ ] T018 Create `Footer` component in `src/components/layout/footer.tsx` — clean structured grid: company info column, quick links column, services column, contact info column. No visual noise, generous spacing, subtle top border

### Shared Data & Utilities

- [ ] T019 [P] Create shared TypeScript types in `src/types/index.ts` — interfaces for VisaService, Testimonial, FAQItem, ProcessStep, NavLink, SiteConfig, TrustMetric, ConsultationFormData
- [ ] T020 [P] Create site constants in `src/lib/constants.ts` — SiteConfig (name, tagline, address, phone, email, working hours, social links), NavLinks array, metadata defaults
- [ ] T021 [P] Create utility functions in `src/lib/utils.ts` — `cn()` helper using clsx + tailwind-merge
- [ ] T022 [P] Create SEO metadata helper in `src/lib/metadata.ts` — function that generates per-page Metadata object (title, description, OpenGraph, Twitter cards) from page-specific inputs
- [ ] T023 [P] Create `useInView` hook in `src/hooks/use-in-view.ts` — wrapper around Intersection Observer for scroll-triggered animations (or use Framer Motion's built-in `useInView`)

### Static Data Files

- [ ] T024 [P] Create process steps data in `src/data/process-steps.ts` — 4 ProcessStep objects (Initial Consultation, Document Preparation, Application Submission, Visa Approval) with title, description
- [ ] T025 [P] Create testimonials data in `src/data/testimonials.ts` — 6–8 Testimonial objects with client name, service, text
- [ ] T026 [P] Create FAQ data in `src/data/faq.ts` — 10–15 FAQItem objects with common visa questions and answers
- [ ] T027 [P] Create visa services data in `src/data/services.ts` — 3 VisaService objects (study, visit, family-reunion) each with slug, title, shortDescription, heroSubtitle, overview, eligibility, documents, process, ctaText

**Checkpoint**: ✋ STOP — All design system components render independently. Navbar + Footer visible in root layout. Verify spacing, typography, color usage match SaaS-level quality. Proceed only after visual review.

---

## Phase 3: User Story 1 — Browse Homepage (Priority: P1) 🎯 MVP

**Goal**: Build the homepage with 6 sections incrementally, reviewing spacing after each section addition.

**Independent Test**: Load homepage URL → all 6 sections render → animations trigger as fade-ups → CTAs navigate correctly → Lighthouse 90+.

### Homepage Sections (build one at a time, review between each)

- [ ] T028 [US1] Create homepage file `src/app/page.tsx` with root structure importing all section components, wrapped in SectionWrapper components
- [ ] T029 [US1] Build Hero section in `src/components/sections/hero.tsx` — large typography headline (text-5xl md:text-6xl font-semibold tracking-tight), minimal subtext (text-lg text-secondary), two clean buttons (primary "Book Consultation", secondary outline "View Services"), no background graphics, subtle fade-in on load via FadeUp
- [ ] T030 [US1] **REVIEW CHECKPOINT**: Verify Hero spacing, typography scale, button sizing at 375px/768px/1440px. Adjust before proceeding.
- [ ] T031 [US1] Build Services Preview section in `src/components/sections/services-preview.tsx` — 3 clean Card components (Study Visa, Visit Visa, Family Reunion) from `src/data/services.ts`, each with title + shortDescription + link to service page, minimal borders, hover scale 1.02, staggered FadeUp animation (0.1s delay between cards)
- [ ] T032 [US1] **REVIEW CHECKPOINT**: Verify vertical rhythm Hero → Services. Consistent py-24. Cards align to grid. No gradient cards.
- [ ] T033 [US1] Build Trust Section in `src/components/sections/trust-section.tsx` — 3–4 TrustMetric items (e.g., "500+ Clients", "98% Success Rate", "10+ Years") in structured grid (3-col desktop, stacked mobile), clean typography, FadeUp animation
- [ ] T034 [US1] Build Process Section in `src/components/sections/process-section.tsx` — 4 ProcessStep items from `src/data/process-steps.ts`, horizontal layout on desktop (flex-row), stacked on mobile, step numbers or minimal indicators, clean typography, staggered FadeUp
- [ ] T035 [US1] Build Testimonials section in `src/components/sections/testimonials.tsx` — minimal cards from `src/data/testimonials.ts`, NO carousel, static grid layout (2-col desktop, 1-col mobile), client name + service + text, FadeUp animation
- [ ] T036 [US1] Build Final CTA section in `src/components/sections/cta-section.tsx` — clean centered layout, strong typographic headline (text-3xl md:text-4xl), supporting text, solid accent Button linking to /consultation, generous vertical padding

**Checkpoint**: Full 6-section homepage. Review end-to-end scroll experience.

---

## Phase 4: Homepage Polish Pass

**Purpose**: Refine homepage to meet SaaS-level quality bar. Remove anything template-like.

- [ ] T037 [US1] Audit all section spacing — ensure consistent py-24, verify horizontal padding alignment across all 6 sections at 375px/768px/1440px
- [ ] T038 [US1] Refine typography across homepage — verify heading/body scale contrast, check line-height, letter-spacing, font-weight at all breakpoints
- [ ] T039 [US1] Remove unnecessary borders and shadows — audit every Card, section divider, and component for excess visual weight. Only subtle elevation on hover.
- [ ] T040 [US1] Simplify UI if cluttered — remove decorative elements, reduce icon usage, ensure each section has clear visual hierarchy with ample whitespace
- [ ] T041 [US1] Validate against quality benchmark — does each section feel like Stripe/Linear/Vercel? Flag and fix any section that looks generic.

**Checkpoint**: Homepage passes visual quality gate. No section looks template-like.

---

## Phase 5: User Story 3 — Research Visa Type (Priority: P2)

**Goal**: Create reusable service page template and build all 3 visa pages with strict consistency.

**Independent Test**: Navigate to each visa page → all sections render (hero, overview, eligibility, documents, process, CTA) → content is specific to visa type → CTA links to consultation with visa type pre-indicated.

- [ ] T042 [US3] Create `ServiceHero` component in `src/components/sections/service-hero.tsx` — large typography with visa type name (text-4xl md:text-5xl), subtitle, clean white background, FadeUp animation
- [ ] T043 [US3] Create `ServiceContent` component in `src/components/sections/service-content.tsx` — renders overview paragraphs, eligibility criteria list, required documents list, and application process steps from VisaService data. Each sub-section in SectionWrapper with proper headings (text-2xl md:text-3xl).
- [ ] T044 [US3] Create `ServiceCTA` component in `src/components/sections/service-cta.tsx` — clean centered CTA matching homepage cta-section style, links to `/consultation?visa={slug}`, accent Button
- [ ] T045 [US3] Create service page layout wrapper in `src/components/layout/service-page.tsx` — composes ServiceHero + ServiceContent + ServiceCTA, accepts VisaService data as prop
- [ ] T046 [P] [US3] Build Study Visa page in `src/app/study-visa/page.tsx` — imports service-page layout, passes study visa data from `src/data/services.ts`, adds page-specific metadata via `metadata.ts`
- [ ] T047 [P] [US3] Build Visit Visa page in `src/app/visit-visa/page.tsx` — same template, visit visa data, page-specific metadata
- [ ] T048 [P] [US3] Build Family Reunion page in `src/app/family-reunion/page.tsx` — same template, family reunion data, page-specific metadata
- [ ] T049 [US3] Verify all 3 service pages have identical layout structure — only content differs. Check at 375px/768px/1440px.

**Checkpoint**: 3 consistent service pages. Template system works. No layout differences between pages.

---

## Phase 6: User Story 4 — Navigate Website (Priority: P2)

**Goal**: Ensure navigation works across all pages, smooth transitions, no layout shift.

**Independent Test**: Click every nav link from header and footer on desktop and mobile → correct page loads → no layout shift.

- [ ] T050 [US4] Wire Navbar links to all routes — Home, Study Visa, Visit Visa, Family Reunion, About, Consultation, Contact, FAQ. Add Services dropdown on desktop.
- [ ] T051 [US4] Wire Footer links to all routes — structured quick links, service links, and contact section matching `src/lib/constants.ts` SiteConfig
- [ ] T052 [US4] Verify mobile menu links navigate correctly and menu closes on link click
- [ ] T053 [US4] Add active link indicator in Navbar — accent color underline or text color on current route

**Checkpoint**: All navigation works. No dead links. Menu closes properly on mobile.

---

## Phase 7: User Story 2 — Submit Consultation Request (Priority: P1)

**Goal**: Build the full consultation form flow — UI, validation, Supabase, email.

**Independent Test**: Navigate to consultation page → fill form → submit → success message appears → row in Supabase → email notification received.

- [ ] T054 [US2] Create Zod validation schema in `src/lib/validation.ts` — consultationSchema matching contracts/consultation-api.md field rules (full_name 2–100 chars, email RFC 5322, phone 7–20 chars, visa_type enum, country_interest optional 100 chars, message 10–2000 chars)
- [ ] T055 [US2] Build consultation form component in `src/components/sections/consultation-form.tsx` — React Hook Form with Zod resolver, fields: Full Name (Input), Email (Input), Phone (Input), Visa Type (Select dropdown), Country Interested In (Input, optional), Message (Textarea). Large inputs, generous spacing, clean inline error messages below each field.
- [ ] T056 [US2] Create consultation page in `src/app/consultation/page.tsx` — page layout with heading, supporting text, and ConsultationForm component. Read `visa` query param to pre-select visa type from service page CTAs. Page-specific metadata.
- [ ] T057 [US2] Create Supabase server client in `src/lib/supabase.ts` — instantiate with `SUPABASE_URL` and `SUPABASE_ANON_KEY` env vars (server-only, no NEXT_PUBLIC_ prefix)
- [ ] T058 [US2] Create Nodemailer email config in `src/lib/email.ts` — SMTP transport using `SMTP_HOST`, `SMTP_PORT`, `SMTP_EMAIL`, `SMTP_PASS` env vars. Export `sendConsultationNotification()` function that formats and sends email with all form fields to SiteConfig email.
- [ ] T059 [US2] Create API route in `src/app/api/consultation/route.ts` — POST handler: rate limit check (10/IP/hour in-memory) → Zod validation → Supabase insert → email send (async, non-blocking) → return 201/400/429/500 JSON responses per contract
- [ ] T060 [US2] Add form submission handling to consultation-form.tsx — fetch POST to /api/consultation, loading state (disabled button + spinner), success message display, error message display. Reset form on success.
- [ ] T061 [US2] Verify form works end-to-end — submit with valid data (check Supabase row + email), submit with invalid data (check error messages), submit rapidly (check rate limiting)

**Checkpoint**: Consultation form fully functional. Data stored. Email sent. Errors handled gracefully.

---

## Phase 8: User Story 5 — About & Contact Pages (Priority: P3)

**Goal**: Build About and Contact pages with premium layout and consistent design system.

**Independent Test**: Navigate to About → company info renders. Navigate to Contact → office details display → phone tap opens dialer on mobile.

- [ ] T062 [P] [US5] Build About page in `src/app/about/page.tsx` — company background, mission statement, values or team section. Clean typography, generous whitespace, SectionWrapper components, FadeUp animations. Page-specific metadata.
- [ ] T063 [P] [US5] Build Contact page in `src/app/contact/page.tsx` — office address (Karachi), phone number (tel: link), email (mailto: link), working hours from SiteConfig. Clean structured layout, no cluttered multi-column. Page-specific metadata.

**Checkpoint**: About and Contact pages match design system quality.

---

## Phase 9: User Story 6 — Legal & Support Pages (Priority: P3)

**Goal**: Build FAQ, Privacy Policy, and Terms pages.

**Independent Test**: Navigate to FAQ → accordion works → Navigate to Privacy/Terms → text renders with heading hierarchy.

- [ ] T064 [US6] Build FAQ page in `src/app/faq/page.tsx` — imports FAQ data from `src/data/faq.ts`, renders Accordion component with all questions, FadeUp animation on section. Page-specific metadata.
- [ ] T065 [P] [US6] Build Privacy Policy page in `src/app/privacy-policy/page.tsx` — standard visa consultancy privacy policy text with proper heading hierarchy (h2, h3), prose styling via Tailwind Typography plugin or manual styles. Page-specific metadata.
- [ ] T066 [P] [US6] Build Terms & Conditions page in `src/app/terms/page.tsx` — standard terms text with proper heading hierarchy, matching privacy policy styling. Page-specific metadata.

**Checkpoint**: All 10 pages now exist and are navigable.

---

## Phase 10: Final Polish & SEO & Deploy

**Purpose**: Final quality pass, SEO optimization, performance audit, deployment.

### Animation & Visual Polish

- [ ] T067 Review and reduce animation intensity across all pages — ensure all animations are subtle, not attention-seeking. Reduce duration or distance if any feel excessive.
- [ ] T068 Check visual consistency across all 10 pages — typography scale, spacing, color usage, button styles, card styles must be identical everywhere
- [ ] T069 Improve spacing where needed — verify py-24 section gaps, container padding, component internal spacing at all breakpoints
- [ ] T070 Final template-like check — remove anything that feels generic: default shadcn appearances, stock-looking layouts, unrefined sections

### SEO & Metadata

- [ ] T071 [P] Create sitemap generator in `src/app/sitemap.ts` — dynamic sitemap listing all 10 pages with proper lastModified dates
- [ ] T072 [P] Create robots.txt generator in `src/app/robots.ts` — allow all crawlers, reference sitemap URL
- [ ] T073 [P] Add JSON-LD structured data in `src/app/layout.tsx` — LocalBusiness schema with SkyRoute name, address (Karachi), phone, email, opening hours
- [ ] T074 Verify all 10 pages have unique metadata — title, description, OpenGraph image, Twitter card tags via metadata.ts helper

### Performance & Accessibility

- [ ] T075 Optimize all images — WebP/AVIF via Next.js Image, proper sizing, blur placeholders, lazy loading for below-fold content
- [ ] T076 Audit and fix CLS issues — verify no layout shift on any page load, check font loading, check image dimension declarations
- [ ] T077 Validate responsive design at 375px, 768px, 1440px — every page, every section, no horizontal overflow
- [ ] T078 Verify keyboard navigation and focus indicators — tab through all interactive elements, visible focus rings, logical tab order
- [ ] T079 Run Lighthouse audits on homepage and consultation page — iterate until 90+ on Performance, Accessibility, Best Practices, SEO

### Deployment

- [ ] T080 Create `.env.example` with all required variable names and descriptions (no actual values)
- [ ] T081 Verify build succeeds with `npm run build` — zero TypeScript errors, zero ESLint warnings
- [ ] T082 Deploy to Vercel with environment variables — test live form submission and email delivery
- [ ] T083 Cross-device final validation — test on real mobile device if possible, verify all pages and form

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 — BLOCKS all user stories
- **US1 Homepage (Phase 3)**: Depends on Phase 2 completion
- **Homepage Polish (Phase 4)**: Depends on Phase 3 completion
- **US3 Service Pages (Phase 5)**: Depends on Phase 2 (can start after Phase 2, parallel with US1 if needed)
- **US4 Navigation (Phase 6)**: Depends on at least homepage + service pages existing
- **US2 Consultation Form (Phase 7)**: Depends on Phase 2 (UI components ready)
- **US5 About/Contact (Phase 8)**: Depends on Phase 2
- **US6 Legal/FAQ (Phase 9)**: Depends on Phase 2
- **Final Polish (Phase 10)**: Depends on ALL previous phases

### Recommended Execution Order (Sequential)

1. Phase 1 → Phase 2 → **STOP & REVIEW** design system
2. Phase 3 (homepage section by section) → Phase 4 (polish) → **STOP & REVIEW** homepage
3. Phase 5 (service pages) → Phase 6 (navigation wiring)
4. Phase 7 (consultation form + backend)
5. Phase 8 + Phase 9 (remaining pages — can parallel)
6. Phase 10 (final polish + deploy)

### Parallel Opportunities

Within each phase, tasks marked [P] can run in parallel:
- Phase 1: T003, T004, T005 (config files)
- Phase 2: T007–T015 (UI components), T019–T027 (data/utilities)
- Phase 5: T046, T047, T048 (3 service pages)
- Phase 8: T062, T063 (About + Contact)
- Phase 9: T065, T066 (Privacy + Terms)
- Phase 10: T071, T072, T073 (SEO files)

---

## Implementation Strategy

### MVP First (Phase 1–4)

1. Complete Phase 1: Setup + tokens
2. Complete Phase 2: Design system components → **STOP & REVIEW**
3. Complete Phase 3: Homepage (incremental) → Phase 4: Polish → **STOP & REVIEW**
4. At this point: homepage is production-ready MVP

### Incremental Delivery

5. Phase 5: Add service pages → 4 pages total
6. Phase 6: Wire navigation → all links work
7. Phase 7: Add consultation form → conversion-ready
8. Phase 8–9: Add remaining pages → complete 10-page site
9. Phase 10: Polish + SEO + deploy → production launch

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story
- REVIEW CHECKPOINTS (T030, T032) are deliberate pauses — do not skip
- Design system MUST be reviewed before page work begins
- Homepage sections are built ONE AT A TIME — not all at once
- No carousel, no gradient backgrounds, no GSAP, no Lenis
- Every component must look custom-built, never default shadcn
