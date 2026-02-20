# Feature Specification: SkyRoute Visa Consultancy Website

**Feature Branch**: `001-skyroute-visa-website`
**Created**: 2026-02-19
**Updated**: 2026-02-20
**Status**: Draft
**Input**: User description: "Build a premium, minimal, modern visa consultancy website targeting Pakistani clients, visually competitive with global SaaS brands (Stripe, Linear, Vercel)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse Homepage and Understand Services (Priority: P1)

A prospective Pakistani client lands on the SkyRoute homepage via search or referral. They immediately see a large typographic headline, understand SkyRoute's value proposition through minimal clean copy, browse three visa service cards (Study, Visit, Family Reunion), see trust signals, understand the application process through a minimal step layout, read client testimonials, and are prompted by a final CTA to book a consultation.

**Why this priority**: The homepage is the primary entry point and first impression. It MUST establish trust through premium design, communicate services clearly, and drive consultation bookings. Without a compelling homepage, no other page matters.

**Independent Test**: Can be fully tested by loading the homepage URL and verifying all six sections render correctly with proper spacing, animations trigger as subtle fade-ups on scroll, CTAs navigate to correct destinations, and the page scores 90+ on Lighthouse.

**Acceptance Scenarios**:

1. **Given** a visitor loads the homepage, **When** the page finishes loading, **Then** the hero section displays with a large typographic headline (text-5xl/6xl), minimal subtext, two clean buttons (primary accent, secondary outline), no background graphics, and a subtle fade-in animation
2. **Given** a visitor scrolls past the hero, **When** the services preview section enters the viewport, **Then** three clean cards (Study Visa, Visit Visa, Family Reunion) appear with fade-up animation, minimal borders, and hover slight elevation (scale 1.02)
3. **Given** a visitor scrolls to the trust section, **When** the section is visible, **Then** clean metrics or short trust statements display in a structured grid layout
4. **Given** a visitor scrolls to the process section, **When** the section enters the viewport, **Then** a minimal step layout displays horizontally on desktop and stacks on mobile with clean typography and fade-up reveals
5. **Given** a visitor scrolls to testimonials, **When** the section is visible, **Then** minimal testimonial cards display without a carousel — simple, clean, and static or with subtle entrance animation
6. **Given** a visitor scrolls to the final CTA, **When** the section is visible, **Then** a clean centered section displays with a solid accent button and strong typographic presence
7. **Given** a visitor clicks either CTA button, **When** the click occurs, **Then** the visitor is navigated to the consultation page

---

### User Story 2 - Submit a Consultation Request (Priority: P1)

A prospective client navigates to the Consultation page, fills out a form with large inputs, soft borders, and generous spacing. They submit their details and visa interest. The system validates the data, stores the request, sends an email notification to SkyRoute staff, and confirms success.

**Why this priority**: This is the primary conversion action. Without a working consultation form, the site cannot generate leads. Equal priority with the homepage.

**Independent Test**: Can be fully tested by navigating to the consultation page, verifying the form has large inputs with proper focus rings, filling with valid data, submitting, and verifying a success confirmation appears. Also test with invalid data to verify clean error messages.

**Acceptance Scenarios**:

1. **Given** a visitor is on the consultation page, **When** the page loads, **Then** a form displays with large inputs, soft borders, focus rings in accent color (#1D4ED8), and generous spacing between fields for Full Name, Email, Phone, Visa Type (dropdown), Country Interested In, and Message
2. **Given** a visitor fills in all required fields with valid data and clicks submit, **When** the form submits, **Then** a loading state appears, the data is validated server-side, stored in the database, an email notification is sent to SkyRoute staff, and a clean success message is displayed
3. **Given** a visitor submits the form with missing required fields, **When** validation runs, **Then** clean inline error messages appear next to each invalid field without page reload
4. **Given** a visitor submits the form with an invalid email format, **When** validation runs, **Then** a specific error message indicates the email format is incorrect
5. **Given** the server-side processing fails, **When** the error occurs, **Then** a user-friendly error message is displayed asking the visitor to try again or contact SkyRoute directly

---

### User Story 3 - Research a Specific Visa Type (Priority: P2)

A prospective client interested in a specific visa type navigates to the corresponding service page (Study Visa, Visit Visa, or Family Reunion) to understand eligibility requirements, required documents, and the application process before deciding to book a consultation.

**Why this priority**: Service pages are the core informational content that builds trust and educates clients before they commit to a consultation.

**Independent Test**: Can be fully tested by navigating to each visa service page and verifying all sections render correctly with proper typography hierarchy, generous spacing, and subtle animations.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the Study Visa page, **When** the page loads, **Then** a hero header displays with the visa type name using large typography and clean layout
2. **Given** a visitor is on any visa service page, **When** they scroll through the content, **Then** they see structured sections for Overview, Eligibility Criteria, Required Documents, Application Process, and a final CTA — all with py-24 minimum section spacing
3. **Given** a visitor is on the Visit Visa page, **When** they reach the CTA section, **Then** a clean centered CTA directs them to the consultation page with the visa type pre-indicated
4. **Given** a visitor accesses any service page on mobile, **When** they view the page, **Then** all content sections stack vertically with proper 8px-system spacing and remain fully readable

---

### User Story 4 - Navigate the Website and Find Information (Priority: P2)

A visitor uses the sticky navbar and footer to move between pages. Navigation is minimal, consistent, and uses a subtle blur effect on scroll. The footer is clean with structured links.

**Why this priority**: Navigation is the structural backbone. Without clear, minimal navigation, visitors cannot find content.

**Independent Test**: Can be fully tested by clicking every navigation link from the header and footer on desktop and mobile breakpoints.

**Acceptance Scenarios**:

1. **Given** a visitor is on any page, **When** they view the header, **Then** a sticky navbar with subtle blur displays minimal navigation links to Home, Services (Study, Visit, Family Reunion), About, Consultation, Contact, and FAQ
2. **Given** a visitor is on a mobile device, **When** they tap the menu toggle, **Then** a clean mobile navigation menu opens with all page links
3. **Given** a visitor is on any page, **When** they scroll to the footer, **Then** a clean footer displays structured navigation links, contact information, and social links without visual noise
4. **Given** a visitor navigates between pages, **When** a page transition occurs, **Then** smooth page transitions play without layout shift

---

### User Story 5 - Learn About SkyRoute and Contact Them (Priority: P3)

A visitor wants to learn about SkyRoute's background via the About page, or reach out directly via the Contact page with office details.

**Why this priority**: About and Contact pages support trust-building but are secondary to homepage, services, and consultation form.

**Independent Test**: Can be fully tested by navigating to About and Contact pages and verifying content renders with premium typography and spacing.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the About page, **When** the page loads, **Then** SkyRoute's background, mission, and team information display in a premium layout with large typography and generous whitespace
2. **Given** a visitor navigates to the Contact page, **When** the page loads, **Then** office address (Karachi), phone number, email, and working hours display in a clean structured layout
3. **Given** a visitor is on the Contact page on mobile, **When** they tap a phone number, **Then** the device dialer opens with the number pre-filled

---

### User Story 6 - Access Legal and Support Pages (Priority: P3)

A visitor accesses the FAQ page to find answers to common visa questions, or reads Privacy Policy and Terms & Conditions.

**Why this priority**: Legal and FAQ pages are necessary for compliance and support but are lowest-traffic.

**Independent Test**: Can be fully tested by navigating to FAQ, Privacy Policy, and Terms pages and verifying content renders with proper heading hierarchy.

**Acceptance Scenarios**:

1. **Given** a visitor navigates to the FAQ page, **When** the page loads, **Then** questions display in an expandable accordion format with smooth open/close animation
2. **Given** a visitor navigates to the Privacy Policy page, **When** the page loads, **Then** the full text displays with proper heading structure and readable formatting
3. **Given** a visitor navigates to the Terms page, **When** the page loads, **Then** the full terms text displays with proper heading structure

---

### Edge Cases

- What happens when the consultation form is submitted with JavaScript disabled? Server-side validation MUST still prevent invalid data from being stored.
- What happens on a very slow connection? Critical content (text, CTAs) MUST be visible before animations and images fully load.
- What happens with a screen reader? All interactive elements MUST have appropriate ARIA labels, content MUST follow logical reading order.
- What happens when email notification fails after form submission? The request MUST still be stored. Email failure MUST be logged for staff follow-up.
- What happens when a visitor resizes the browser during animations? Animations MUST adapt without breaking layout.

## Requirements *(mandatory)*

### Functional Requirements

**Pages & Structure**

- **FR-001**: The website MUST contain 10 pages: Home, Study Visa, Visit Visa, Family Reunion, About, Consultation, Contact, FAQ, Privacy Policy, and Terms & Conditions
- **FR-002**: The homepage MUST display six distinct sections in order: Hero, Services Preview, Trust Section, Process Section, Testimonials, and Final CTA
- **FR-003**: Each visa service page MUST include Hero Header, Overview, Eligibility, Required Documents, Application Process, and CTA sections

**Visual System**

- **FR-004**: The color system MUST use deep blue (#1D4ED8) as primary accent, white (#FFFFFF) as base, soft gray (#F8FAFC) as secondary surface, and dark text (#0F172A) as primary text color
- **FR-005**: Accent color MUST only be used for buttons, small highlights, and active states — never as full-screen backgrounds or gradient fills
- **FR-006**: Hero headings MUST use text-5xl/text-6xl on desktop with font-semibold and tight tracking; section headings MUST use text-3xl/text-4xl; body text MUST use text-base/text-lg with leading-relaxed
- **FR-007**: All page sections MUST have py-24 minimum vertical spacing
- **FR-008**: Layout MUST use a centered container (max-w-6xl or max-w-7xl) with consistent horizontal padding and 12-column grid structure

**Navigation & Layout**

- **FR-009**: The website MUST include a sticky navbar with subtle backdrop blur effect containing minimal navigation links
- **FR-010**: The website MUST include a clean footer on every page with structured navigation, contact information (Karachi office), and social links — no visual noise
- **FR-011**: The website MUST NOT display repeated CTAs across multiple sections — CTA hierarchy MUST be clear and intentional

**Consultation Form**

- **FR-012**: The consultation form MUST collect: Full Name (required), Email (required), Phone (required), Visa Type (dropdown, required), Country Interested In (optional), and Message (required)
- **FR-013**: Form inputs MUST be large with soft borders, focus ring in accent color, clean error messages, and generous spacing — no cramped layout
- **FR-014**: The form MUST validate all fields both client-side (real-time inline) and server-side before storing data
- **FR-015**: Upon valid submission, the system MUST store the request in the database and send an email notification to SkyRoute staff

**Animation**

- **FR-016**: Animations MUST use only Framer Motion — no GSAP, no Lenis, no other animation libraries
- **FR-017**: Permitted animation patterns: fade-up, slight translateY, subtle hover scale (1.02), smooth page transitions — duration 0.4–0.6 seconds with ease-out easing
- **FR-018**: Animations MUST NOT include: parallax, scroll hijacking, bouncing, floating icons, spinning, sliding from multiple directions, or any effect that draws attention to itself rather than to content

**SEO & Accessibility**

- **FR-019**: All pages MUST include per-page metadata (title, description), OpenGraph tags, semantic heading hierarchy, and structured data
- **FR-020**: The website MUST generate a sitemap and robots.txt
- **FR-021**: All pages MUST be fully responsive from 320px to ultra-wide using mobile-first approach with strict 8px spacing system
- **FR-022**: All interactive elements MUST be keyboard-navigable with visible focus indicators, meeting WCAG AA contrast requirements

**Performance & Security**

- **FR-023**: The website MUST achieve Lighthouse 90+ across all four audit categories
- **FR-024**: Images MUST use optimized formats (WebP/AVIF) with lazy loading for below-the-fold content
- **FR-025**: CLS MUST be < 0.1; animations MUST NOT cause jank or dropped frames
- **FR-026**: All secrets MUST be stored in environment variables and MUST NOT be exposed in client-side code

### Key Entities

- **Consultation Request**: A lead submission containing full name, email, phone, preferred visa type, country of interest, message text, and submission timestamp. Each request has a unique identifier.
- **Visa Service**: A category of visa assistance (Study, Visit, Family Reunion). Each has overview, eligibility criteria, required documents list, and step-by-step process.
- **Testimonial**: A client review containing client name, service used, and testimonial text.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can understand SkyRoute's services and navigate to a service detail page within 30 seconds of landing on the homepage
- **SC-002**: A visitor can complete and submit the consultation form in under 2 minutes with real-time validation preventing errors
- **SC-003**: All pages load with visible content (First Contentful Paint) in under 1.5 seconds on a standard 4G connection
- **SC-004**: The website scores 90+ on all four Lighthouse audit categories
- **SC-005**: All pages render correctly across mobile (320px–480px), tablet (768px), and desktop (1440px+) with no horizontal overflow or layout shift
- **SC-006**: All interactive elements are keyboard-navigable and screen-reader accessible, meeting WCAG AA contrast requirements
- **SC-007**: Consultation requests are stored within 3 seconds of submission; staff email notification sent within 30 seconds
- **SC-008**: The website conveys a premium brand impression comparable to Stripe, Linear, or Vercel — zero use of generic templates, stock placeholder styling, or default component appearances
- **SC-009**: All animations complete without dropped frames on mid-range mobile devices
- **SC-010**: Every page has unique metadata, OpenGraph tags, semantic headings, and valid structured data

### Assumptions

- SkyRoute's office is in Karachi, Pakistan. Specific address, phone, and email will be provided or use reasonable placeholders during development.
- Testimonial content will be provided by SkyRoute or realistic placeholder content used during development.
- Privacy Policy and Terms text will be provided by SkyRoute or drafted with standard consultancy language.
- SkyRoute's logo and brand assets will be provided; development may use text-based logo until assets arrive.
- The "trust section" metrics (e.g., years of experience, success rate, clients served) will be sourced from SkyRoute's actual data or use reasonable placeholders.
- shadcn/ui components will be used selectively and fully customized to match the premium minimal design system — no default appearances.
