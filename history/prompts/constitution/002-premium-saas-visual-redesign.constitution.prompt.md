---
id: 002
title: Premium SaaS Visual Redesign
stage: constitution
date: 2026-02-20
surface: agent
model: claude-opus-4-6
feature: none
branch: 001-skyroute-visa-website
user: architect
command: /sp.constitution
labels: ["constitution", "visual-identity", "design-system", "motion"]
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

You are a senior product designer and frontend architect.

Your job is NOT to build a generic consultancy website.

Your job is to design and build a premium, minimal, modern website comparable to high-end SaaS brands in 2026.

This project must NOT resemble:
- A WordPress template
- A Bootstrap theme
- A 2015 corporate website
- A heavy gradient marketing site

Visual Philosophy:

• Minimal
• Structured
• Spacious
• Typographic-driven
• Clean white layout
• Subtle motion
• No visual clutter
• No excessive borders
• No cheap gradients
• No bulky shadows

Design Standards:

• Large typography scale
• Strong headline presence
• Minimal color usage
• Accent color used strategically
• Grid-based layout
• 12-column system
• Proper whitespace
• Modern font pairing
• Clean section transitions
• Premium micro-interactions

Spacing Rules:

• Strict 8px spacing system
• Large vertical rhythm
• No cramped sections
• Generous padding

Animation Rules:

• Motion must be subtle and intentional
• No bouncing
• No floating icons
• No overused fade-ins
• No distracting effects
• Motion should feel like modern SaaS

Quality Benchmark:

The website should visually compete with:
- Stripe
- Linear
- Vercel
- Modern fintech startups

If the UI looks like a typical local consultancy website, it has failed.

Every section must feel deliberate and refined.

Code must follow modular architecture and design system principles.

## Response snapshot

Updated constitution from v1.0.0 to v2.0.0 (MAJOR). Redefined three core principles:
- I. Premium Visual Identity → Premium Minimal Visual Identity (SaaS-level bar, anti-patterns list, quality benchmarks)
- II. Intentional Motion → Disciplined Motion (strict anti-patterns: no bouncing, floating icons, overused fade-ins)
- III. Mobile-First → Spacing & Responsive System (merged 8px grid, vertical rhythm, generous padding)
Added Design System Foundations section, visual quality gate (#7), and explicit quality benchmarks (Stripe/Linear/Vercel).

## Outcome

- ✅ Impact: Major visual direction shift from corporate consultancy to premium SaaS aesthetic
- 🧪 Tests: N/A (governance document)
- 📁 Files: .specify/memory/constitution.md
- 🔁 Next prompts: Create feature spec, define design tokens, implement design system
- 🧠 Reflection: User has a clear premium vision — the constitution now enforces SaaS-level quality as a hard gate

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Manual validation PASS — no unresolved placeholders, dates ISO, version matches report
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A
