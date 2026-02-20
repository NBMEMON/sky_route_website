---
id: 002
title: SkyRoute Website Spec Creation
stage: spec
date: 2026-02-19
surface: agent
model: claude-opus-4-6
feature: 001-skyroute-visa-website
branch: 001-skyroute-visa-website
user: User
command: /sp.specify
labels: ["spec", "visa-consultancy", "website", "skyroute"]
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

Project Name: SkyRoute Visa Consultancy Website

Objective:
Build a premium, modern, high-performance static website for SkyRoute, a Karachi-based visa consultancy serving Pakistani clients. The website must look globally competitive, highly trustworthy, and technologically advanced.

TECH STACK: Next.js 14 (App Router), TypeScript, TailwindCSS, shadcn/ui, Framer Motion, GSAP + ScrollTrigger, Lenis, React Hook Form, Zod, Supabase, Nodemailer, Lucide React, Vercel.

DESIGN SYSTEM: Primary Blue #1E3A8A, Accent Blue #2563EB, Gradient linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #4F46E5 100%), White background, Dark neutral text #0F172A. 8px spacing, rounded-xl, soft shadows, 2 font families max.

WEBSITE STRUCTURE: 10 pages — Home, Study Visa, Visit Visa, Family Reunion, About, Consultation, Contact, FAQ, Privacy Policy, Terms & Conditions.

HOMEPAGE: Hero (trust headline, 2 CTAs, gradient bg), Visa Categories (3 cards), Countries (flag grid), Process (4-step timeline), Why Choose Us, Testimonials (carousel), Final CTA, Footer.

SERVICE PAGES: Hero, Overview, Eligibility, Documents, Process, CTA.

CONSULTATION FORM: Full Name, Email, Phone, Visa Type, Country, Message. React Hook Form + Zod. Server-side validation, Supabase storage, Nodemailer notification.

DATABASE: consultation_requests table (id uuid, full_name, email, phone, visa_type, country_interest, message, created_at).

ANIMATION: Framer Motion fade/reveal, GSAP ScrollTrigger for timelines, Lenis smooth scroll. Duration 0.4–0.8s, easing cubic-bezier(0.22, 1, 0.36, 1). No bouncing, no excessive parallax.

SEO: Metadata per page, heading hierarchy, OpenGraph, sitemap, robots.txt, favicon, structured data.

SECURITY: Env vars for SUPABASE_URL, SUPABASE_ANON_KEY, SMTP_EMAIL, SMTP_PASS. No client-side secrets. Server-side validation. Rate limiting.

PERFORMANCE: Lighthouse 90+, no layout shift, optimized images, lazy loading, tree-shaking.

Output must be production-ready, no placeholder demo code, custom-built and premium.

## Response snapshot

Created comprehensive feature specification with 6 user stories (P1–P3), 20 functional requirements, 4 key entities, 10 measurable success criteria, 5 edge cases, and 6 documented assumptions. All checklist items passed validation. No NEEDS CLARIFICATION markers — user input was comprehensive enough to make informed decisions for all requirements.

## Outcome

- ✅ Impact: Complete spec ready for planning phase
- 🧪 Tests: N/A (specification artifact)
- 📁 Files: spec.md, checklists/requirements.md
- 🔁 Next prompts: /sp.clarify (optional) or /sp.plan
- 🧠 Reflection: User provided exceptionally detailed input covering stack, design, structure, forms, database, animations, SEO, security, and performance. No clarifications needed.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Quality checklist — all 16 items PASS
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
