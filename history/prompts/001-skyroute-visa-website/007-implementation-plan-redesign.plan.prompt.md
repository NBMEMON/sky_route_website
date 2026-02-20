---
id: 007
title: Implementation Plan Redesign
stage: plan
date: 2026-02-20
surface: agent
model: claude-opus-4-6
feature: 001-skyroute-visa-website
branch: 001-skyroute-visa-website
user: architect
command: /sp.plan
labels: ["plan", "design-system", "framer-motion", "phases", "architecture"]
links:
  spec: specs/001-skyroute-visa-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-skyroute-visa-website/plan.md
  - specs/001-skyroute-visa-website/research.md
  - specs/001-skyroute-visa-website/data-model.md
  - specs/001-skyroute-visa-website/quickstart.md
  - .specify/memory/constitution.md
tests:
  - N/A
---

## Prompt

PHASE 1 — DESIGN SYSTEM FIRST
1. Setup project 2. Define color tokens 3. Define typography scale 4. Create container component 5. Create Section component 6. Create Button component 7. Create Card base component 8. Create Navbar 9. Create Footer. Stop and visually review design system before building pages.

PHASE 2 — HOMEPAGE LAYOUT WIREFRAME
1. Build hero layout only 2. Review spacing + typography 3. Adjust scale if needed 4. Then add services section 5. Maintain consistent vertical rhythm. Do NOT build entire homepage at once.

PHASE 3 — POLISH PASS
1. Adjust spacing 2. Refine typography 3. Remove unnecessary borders 4. Remove excessive shadows 5. Simplify UI if cluttered

PHASE 4 — BUILD SERVICE PAGES USING TEMPLATE
Create reusable page template: Hero header, Content section, CTA section. Maintain strict consistency.

PHASE 5 — FORM + BACKEND
Only after UI is finalized: Implement form, Add validation, Connect Supabase, Add email logic

PHASE 6 — FINAL POLISH
1. Reduce animation intensity 2. Check visual consistency 3. Improve spacing 4. Ensure modern aesthetic 5. Remove anything that feels "template-like"

## Response snapshot

Rewrote the complete implementation plan to align with user's 6-phase approach and updated spec. Key changes:
- Removed GSAP + Lenis from tech stack — Framer Motion only throughout
- Restructured from 8 generic phases to 6 intentional phases: Design System → Homepage (incremental) → Polish → Service Pages → Form/Backend → Final Polish
- Added design token definitions (colors, typography, spacing) directly in plan
- Removed countries-grid and why-choose-us sections from source structure
- Added TrustMetric entity to data model
- Simplified animation components to single FadeUp wrapper
- Updated constitution v2.0.0 → v2.1.0 (MINOR: removed GSAP/Lenis from stack)
- Updated research.md R3 to justify Framer Motion only
- Updated quickstart.md to reference 6 homepage sections

## Outcome

- ✅ Impact: Complete plan rewrite with design-system-first, incremental approach
- 🧪 Tests: N/A (planning document)
- 📁 Files: plan.md, research.md, data-model.md, quickstart.md, constitution.md
- 🔁 Next prompts: /sp.tasks to generate implementation tasks from plan
- 🧠 Reflection: User's phase structure is disciplined — design system first, incremental homepage, polish passes. This prevents the "build everything then fix" anti-pattern.

## Evaluation notes (flywheel)

- Failure modes observed: Previous plan had GSAP/Lenis mismatch with spec
- Graders run and results (PASS/FAIL): Constitution check PASS (all 8 principles)
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
