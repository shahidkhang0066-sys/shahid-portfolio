# Project memory

## Product intent & audience

- Freelance portfolio/services landing page for "Shahid Khan — Web & App Developer"; goal is lead generation via WhatsApp inquiries.
- Audience: small businesses needing landing pages, custom web apps, AI tools; PKR + USD pricing suggests local Pakistani + international clients.
- Built in the vite-react template but shipped as a standalone static HTML/CSS/vanilla JS page (see `.bolt/prompt` for global tooling rules).

## Brand personality & voice

- Professional, approachable, delivery-focused ("3–5 days delivery" badges, "Most Popular" plan highlight).
- Direct CTAs emphasizing fast contact (WhatsApp-first communication).

## Visual design & UX direction

- Strict light theme only: no dark mode, no `prefers-color-scheme: dark`.
- Colors: body bg `#f8fafc`, text `#0f172a`, white cards `#ffffff`, primary accent blue `#2563eb`; WhatsApp buttons green.
- Style: rounded cards, subtle shadows, generous spacing, hover lift, readable dark text.
- Single-page layout: navbar (SK badge logo, section links, "Hire Me") collapsing to hamburger on mobile; sections: hero (two CTAs), 3 service cards, live portfolio cards with demo buttons, 3-tier pricing, contact form that opens WhatsApp with pre-filled message + direct WhatsApp CTA, footer (2026 copyright).
- Mobile-first/responsive required.

## Decisions, constraints & rationale

- Pure static page, no build step, instant load; no database/Supabase/env setup — contact handled entirely via WhatsApp deep links.
- Real contact details wired in: WhatsApp number as wa.me links across hero, contact button, and pre-filled form message; real email shahidkhang0066@gmail.com replaced the placeholder in the contact section. Never expose credentials, tokens, or secrets in page or memory.
- Live portfolio links out to real demos (e.g. Task Manager App on bolt.host).

## Open questions & assumptions

- Only one portfolio project so far; more live projects may be added over time.
- Pricing tiers may evolve; USD conversions are approximations.