---
id: 001
title: Sky Route Constitution Init
stage: constitution
date: 2026-02-19
surface: agent
model: claude-opus-4-6
feature: none
branch: master
user: User
command: /sp.constitution
labels: ["constitution", "project-setup", "visa-consultancy"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - N/A
---

## Prompt

You are a senior full-stack engineer and UI/UX architect.

Your task is to build a modern, fully functional, static visa consultancy website using professional engineering standards.

This project must result in a premium, high-end, modern visa consultancy website that visually competes with top-tier global SaaS brands.

The website must feel:

- Trustworthy
- Clean
- Structured
- Technologically advanced
- Professional for Pakistani audience

Animation Rules:

- Use Framer Motion for component animations
- Use GSAP ScrollTrigger for advanced section scroll control
- Use Lenis for smooth scrolling
- Use subtle gradient lighting effects
- No flashy or distracting animations
- All motion must feel intentional and premium

UI Quality Standards:

- Consistent spacing scale
- 8px spacing system
- Soft shadows only
- Rounded-xl components
- Proper typography hierarchy
- Maximum 2 font families
- Accessible color contrast
- Fully responsive

Code Standards:

- Modular component structure
- Reusable layout system
- No repeated logic
- Clean folder architecture
- Server-side validation
- Production-ready environment variable handling

Performance Standards:

- Lighthouse score 90+
- Optimized animations
- No layout shift
- Lazy loading sections

This project must follow:

- Clean architecture
- Modular component structure
- Type-safe development
- Accessibility best practices
- Production-level security standards
- Proper separation of frontend and backend logic
- SEO optimization
- Responsive mobile-first design

Design Principles:

- Professional and trust-driven
- Clean white layout
- Blue gradient accents (from-blue-600 via-blue-500 to-indigo-600)
- Smooth medium-level animations (not flashy)
- Structured spacing
- Clear visual hierarchy
- Corporate yet modern feel

Performance Rules:

- Optimized images
- Code splitting where appropriate
- Static-first architecture
- Environment variables for all secrets

Security Rules:

- Server-side form validation
- Secure Supabase integration
- Email credentials in env only
- No client-side secret exposure
- Basic rate limiting suggestion

Target Audience:

- Pakistani clients seeking visa consultancy
- Focus on trust, clarity, and professionalism

Output must be production-ready. The final result should not resemble a template. It must look custom-built and premium.

## Response snapshot

Created the Sky Route Visa Consultancy constitution v1.0.0 with 8 core principles: Premium Visual Identity, Intentional Motion, Mobile-First Responsive Design, Modular Component Architecture, Type Safety & Code Quality, Performance First, Security & Secret Management, and SEO & Accessibility. Defined technology stack (Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, Supabase), performance budgets, development workflow, quality gates, and governance rules.

## Outcome

- ✅ Impact: Initial constitution established — all project principles defined
- 🧪 Tests: N/A (documentation artifact)
- 📁 Files: .specify/memory/constitution.md created
- 🔁 Next prompts: /sp.specify to create feature specification, /sp.plan for architecture
- 🧠 Reflection: User provided comprehensive requirements; mapped cleanly to 8 principles covering visual, motion, responsive, architecture, type safety, performance, security, and accessibility

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Manual validation PASS — no unresolved placeholders
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
