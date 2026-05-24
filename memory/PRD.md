# PRD — LUNA Luzern Landing Page

## Original Problem Statement
High-end, modern, professional landing page for "LUNA Luzern", a hybrid Game Center
(Mon–Thu) + Club/Lounge (Fri–Sat) in Luzern / Emmenbrücke, Switzerland.
"Game Center by day. Club by night." Weekend nightlife generates most revenue,
so visual direction prioritises nightlife while clearly showing the Game Center.

## User Decisions (Dec 2025)
- Imagery: gallery URL (pic-time) couldn't be scraped (JS-rendered) → using curated
  Unsplash/Pexels + 3 custom generated lunar nightclub images as editorial placeholders.
  The user will replace with real venue photos later.
- Backend: NOT required for v1 — guest list/reservation flow intentionally deferred.
- Events: hardcoded sample/placeholder cards (Saturday Mainfloor, Friday Lounge, Birthday).
- Language: bilingual EN/DE with toggle (persisted in localStorage, auto-detect on first visit).
- Instagram: https://www.instagram.com/lunaluzern/
- No phone/email collected — purely Instagram-driven for now.

## Architecture
- Frontend: React 19 + Tailwind 3 + custom CSS tokens + lucide-react icons.
- Fonts: Clash Display (Fontshare) for display, Outfit (Google Fonts) for body.
- Animation: pure CSS + IntersectionObserver via `useReveal` hook (no framer-motion).
- Bilingual: `LangContext` + `i18n.js` dictionary (en/de).
- Backend: untouched FastAPI template (no app-specific endpoints yet).

## File Map
- `src/App.js` — composition of sections + `LangProvider`.
- `src/i18n.js` — EN/DE copy.
- `src/context/LangContext.jsx` — lang state + persistence.
- `src/hooks/useReveal.js` — scroll reveal observer.
- `src/components/site/`
  - `Navbar.jsx` — sticky, glass on scroll, fullscreen mobile menu, lang switcher.
  - `Hero.jsx` — full-screen cinematic, dual CTAs (gold gradient + glass).
  - `About.jsx` — "One space. Two energies." bento (Game Center / Club & Lounge).
  - `Marquee.jsx` — horizontal slow marquee separator.
  - `Weekend.jsx` — strongest section, DJ image, 4 weekend blocks.
  - `GameCenter.jsx` — 6-feature grid.
  - `VIP.jsx` — private lounges image + bullet points + CTA.
  - `Gallery.jsx` — 8-image masonry editorial.
  - `Events.jsx` — 3 sample event cards.
  - `Location.jsx` — address + dark-themed Google Maps embed.
  - `FinalCTA.jsx` — "Ready for your next night out?" + 3 CTAs.
  - `Footer.jsx` — 4-column footer with IG link.
  - `StickyCTA.jsx` — gold mobile-only sticky "Guest List".
  - `MoonGlyph.jsx` — SVG moon icon + LUNA wordmark.

## Design Tokens (from `/app/design_guidelines.json`)
- Background: #050505 / #0B0B0C / #111111
- Brand: gold #D4AF37, magenta #FF007F, electric blue #00F0FF, silver #E8E8ED
- Typography: Clash Display (display), Outfit (body)
- Components: glass surfaces, pill tags, gold gradient primary button, glass secondary, glow shadows

## Implemented (Dec 2025)
- All 9 sections (Hero → Final CTA) with full EN/DE copy.
- Mobile-first responsive layout, fullscreen mobile menu.
- Sticky "Guest List" mobile CTA appearing after 600px scroll.
- Smooth scroll, scroll-reveal animations, marquee, hover micro-interactions.
- SEO: title + meta description in `public/index.html`.
- Instagram link wired in nav, mobile menu, final CTA, footer.
- data-testid coverage across all interactive elements.

## Prioritised Backlog
- P1: Replace placeholder photos with real LUNA event photos (user provides assets).
- P1: Hook "Join the Guest List" to a real flow (form → email/WhatsApp/admin).
- P2: Admin panel to manage upcoming events dynamically (FastAPI + Mongo + auth).
- P2: Instagram feed embed pulling latest posts/flyers automatically.
- P3: Reservation form for private lounges with date picker + group size.
- P3: Newsletter signup (Resend/Mailchimp) for weekly weekend lineups.
- P3: Add WhatsApp Business deep link once phone number is available.
- P3: Open-graph image generation for share previews.

## Next Tasks
1. Provide real photo assets → replace `IMAGES` array in `Gallery.jsx`,
   hero background, About cards, Weekend DJ image, VIP image.
2. Decide on guest-list capture flow (form-to-email vs WhatsApp deep link).
3. Add real event data + decide if dynamic admin is needed.
