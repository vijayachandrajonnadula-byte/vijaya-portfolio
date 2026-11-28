# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: **a recruiter or hiring manager screening for a Senior UX Designer.** They arrive from a résumé or LinkedIn link, often on a laptop and sometimes on a phone, and decide in under a minute whether to shortlist. The job: find out who this is, what level they work at, whether the work is real, and how to contact them.

Secondary (inferred from the site, not confirmed as a priority): a design lead reading one or two case studies closely before or during an interview.

## Product Purpose

The personal portfolio of Vijaya Chandra Jonnadula (Vijay). Success is a recruiter shortlisting him and opening at least one case study or working prototype.

## Positioning

**He designs it and builds it.** His design work continues into working React prototypes and a design system that AI tools can read, delivered through GitHub pull requests and preview deployments. A portfolio of static screens could not truthfully claim this.

## Operating Context

- Live at https://vijaya-chandra.vercel.app, deployed from `main` by Vercel.
- Pages: home, Ask (a finder over curated answers, not a chatbot), nine case studies, a not-found page. Hosted PULSE component gallery, Storybook and a working Electronic Execution prototype sit under `public/`.
- AI tools accelerate research framing, exploration, implementation and review. Design judgement, product decisions and final acceptance stay with Vijay. Never present AI as replacing judgement.

## Capabilities and Constraints

- React, TypeScript, Vite, CSS, React Router. No backend, no CMS, no forms that collect input.
- No Three.js or WebGL. Motion pauses off-screen and respects reduced motion. No scroll-jacking.
- Content lives in `src/data/`. Project rules are in `AGENTS.md`, which this file does not replace.

## Brand Commitments

- Name: Vijaya Chandra Jonnadula; short name Vijay; VJ initials logo.
- Current role (from the résumé): Senior UX Designer at ValGenesis since July 2026. Previously UX/UI Designer at ZoomInfo (Aug 2022 to Jun 2026), Product Designer Consultant at CredAvenue, founder of Amigos Arts.
- Hyderabad, India. vijayachandrajonnadula@gmail.com. Education: B.Tech Electronics and Communications Engineering, RGUKT-IIIT Nuzvid, 2017 to 2021.
- A phone number may be visible (confirmed by the owner on 2026-11-28: it is how people can reach him); it is in the published résumé. Do not use placeholder people (Maya, Bhargav, Kay Taylor, Eli, John Doe). Company logos and product names stay out of the PULSE and Electronic Execution public copy.
- Permission for design changes: on 2026-11-28 the owner allowed changing, adding or removing anything on the site to improve it. Factual claims are still never invented.

## Evidence on Hand

- Résumé: `public/Vijaya_Chandra_Jonnadula.pdf`.
- Case studies and screens: `src/data/`, `public/images/projects/`.
- Working prototypes: `public/pulse-gallery/` (Electronic Execution), external prototypes linked from case studies.
- Recorded project clips: `public/videos/projects/`.
- Absent, and not to be fabricated: testimonials, usage metrics, business outcomes, usability test results beyond what a case study already states.

## Product Principles

1. The first screen answers who, what level, and what to do next.
2. Show working things over describing them.
3. Say only what can be backed up, and state limits plainly.
4. One primary action per view.
5. The site itself is evidence of the craft it claims.

## Accessibility & Inclusion

WCAG 2.2 AA as the floor, 44px touch targets, visible focus, full reduced-motion support (project rules).
