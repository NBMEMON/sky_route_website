---
id: 006
title: Refined Premium Spec Update
stage: spec
date: 2026-02-20
surface: agent
model: claude-opus-4-6
feature: 001-skyroute-visa-website
branch: 001-skyroute-visa-website
user: architect
command: /sp.specify
labels: ["spec", "visual-system", "animation", "homepage", "form-ux"]
links:
  spec: specs/001-skyroute-visa-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-skyroute-visa-website/spec.md
  - specs/001-skyroute-visa-website/checklists/requirements.md
tests:
  - N/A
---

## Prompt

Project: SkyRoute

Core Goal:
Build a high-end, modern, minimal visa consultancy website targeting Pakistani clients, but visually competitive with global SaaS brands.

TECH STACK: Next.js 14, TypeScript, TailwindCSS, Framer Motion (only), shadcn/ui (light usage, customized), React Hook Form, Zod, Supabase, Nodemailer

Do NOT use: Heavy gradient backgrounds, Pre-made UI kits without customization, Overly styled components

VISUAL SYSTEM: Primary Accent: Deep blue (#1D4ED8), Neutral Base: White (#FFFFFF), Soft gray (#F8FAFC), Dark text (#0F172A). Accent color used only for buttons, small highlights, active states. No full-screen gradient hero backgrounds.

TYPOGRAPHY SCALE: Hero text-5xl/6xl font-semibold tight tracking, Section text-3xl/4xl, Body text-base/lg leading-relaxed. py-24 minimum between sections.

LAYOUT: Centered container (max-w-6xl or max-w-7xl), 12-column grid, consistent padding, no cluttered multi-column chaos.

HOMEPAGE: 1. Hero (large typography, minimal subtext, two buttons, no background graphics, fade-in only), 2. Services Preview (3 clean cards, minimal borders, hover elevation, no gradient), 3. Trust Section (clean metrics, structured grid), 4. Process Section (minimal steps, horizontal desktop), 5. Testimonials (minimal card, no carousel), 6. Final CTA (centered, accent button, strong typography).

FORM UX: Large inputs, soft border, focus ring accent, clean errors, generous spacing.

ANIMATION: Only fade-up, slight translateY, hover scale 1.02, smooth page transitions. Duration 0.4-0.6s ease-out. No parallax, scroll hijacking, GSAP, spinning, sliding from every direction.

UX RULES: Clear CTA hierarchy, no repeated CTAs, minimal navigation, sticky navbar with blur, clean footer, no visual noise.

SEO: Metadata per page, semantic headings, structured layout.

## Response snapshot

Rewrote the full feature specification to align with the user's refined premium minimal vision. Key changes from v1:
- Removed GSAP/Lenis from animation stack — Framer Motion only
- Simplified homepage from 7 sections to 6 (removed Countries grid, merged Why Choose Us into Trust)
- Added explicit animation anti-patterns (no bouncing, floating icons, parallax, carousel)
- Defined specific color tokens (#1D4ED8, #FFFFFF, #F8FAFC, #0F172A) with strict usage rules
- Added typography scale with specific Tailwind classes
- Defined form UX requirements (large inputs, generous spacing)
- Added sticky navbar with blur, clean footer requirements
- Expanded FRs from 20 to 26, all with MUST/MUST NOT language
- Updated checklist — all items pass

## Outcome

- ✅ Impact: Complete spec rewrite aligning with SaaS-level premium minimal vision
- 🧪 Tests: N/A (specification document)
- 📁 Files: spec.md, checklists/requirements.md
- 🔁 Next prompts: /sp.clarify or /sp.plan to proceed with architecture
- 🧠 Reflection: User has extremely clear vision — no NEEDS CLARIFICATION needed. Constitution may need amendment to remove GSAP/Lenis from stack if Framer Motion-only is the permanent direction.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Checklist validation PASS — all items checked
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
