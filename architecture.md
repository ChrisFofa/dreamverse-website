# Dreamverse website architecture and design notes

## Current implementation

The website is a React 19, TypeScript, and Vite 7 static application. Routes are handled in `src/App.tsx`, the shared navigation and footer live in `src/SiteFrame.tsx`, the dedicated PCO venture page lives in `src/PcoPage.tsx`, and theme-scoped visual rules live in `src/styles.css`.

`SiteFrame` separates parent-company and venture visual surfaces (`dreamverse-surface`, `venture-surface`, and `pco-surface`). The Dreamverse parent brand kit—warm paper `#F6F2E9`, deep ink `#252426`, terracotta `#C45C3B`, soft sand `#E8D9C5`, DM Serif Display and Inter, the compact hoopoe emblem, and the four Option 1 mountain-and-acacia illustrations—is applied strictly on Dreamverse parent pages (`/`, `/divisions`, `/contact`, `/webdev`, `/brand`). Venture pages do not inherit Dreamverse parent styling or artwork.

## Dreamverse parent tagline and Option 1 artwork

Dreamverse's tagline is set to **Possibilities, connected.** in the homepage hero, parent-page footer, and document title. The four Option 1 illustrations extracted from page 5 of `public/assets/Dreamverse-Brand-Kit.pdf` are stored as optimized WebP files under `public/assets/` and placed across the parent site only: the homepage hero lead visual, the `Our way of work` editorial section, the `/divisions` header, and the `/contact` header. Venture cards on the homepage retain labelled placeholders until venture-specific photography is supplied.

## PCO page international benchmark direction

The `/events` PCO page was redesigned after live research across international and Southern African PCO websites (MCI Group, Arinex, AIM Group International, Kenes Group, Congrex Switzerland, African Agenda, and Turners Conferences). As of 2026-12-29 it applies the draft venture identity from `public/assets/Dreamverse-Events-Conferences-PCO-Brand-Kit.pdf`: warm paper `#F6F2E9`, deep ink `#252426`, event blue `#A8C1D4` as the single highlight, soft sand `#E8D9C5` fills, steel blue `#5F7D95` for small uppercase labels, and the parent type pairing (DM Serif Display display type, Inter body). The earlier cobalt/brass concept palette and Plus Jakarta Sans headings were replaced by this kit. The kit remains a draft pending owner approval, and the earlier international-benchmark layout is unchanged.

The page combines a panoramic editorial hero, dual-audience routing for organisers versus delegates, six modular A-to-Z PCO capability pillars, a four-phase congress delivery lifecycle, an illustrative exhibition showcase reserved for future verified case studies, and a structured client-side RFP project brief form (`mailto:info@dreamverse.africa`). A clear preview-concept note marks illustrative imagery and proposed service wording so no false past-client claims or event announcements are implied.

## Nomoa page venture identity

As of 2026-12-29 the `/nomoa` page applies the draft direction kit from `public/assets/Nomoa-Africa-Safari-Wildlife-Brand-Kit.pdf`: warm paper, deep ink, safari gold `#F2C749` as the single highlight (deep-ink type on gold, never white), ochre `#9A7B2D` for small uppercase labels, and soft sand fills, with the shared DM Serif Display + Inter pairing. A `nomoa-surface` theme in `SiteFrame` scopes the identity to the Nomoa page only; the AI page has its own `ai-surface` theme. Five WebP scenes from the artwork pack live under `public/assets/nomoa-artwork/`; the page uses the elephants hero and the game-drive frame, with draft-artwork captions pending real trip photography. The shared purple "update later" markers are re-tinted per venture (ochre on Nomoa, steel blue on PCO).

## AI Solutions page venture identity

The `/ai` page applies the draft v1 kit from `public/assets/Dreamverse-AI-Solutions-Brand-Kit.pdf`: warm paper, deep ink, soft sand and circuit green `#62A05C` as the single highlight, with `#3F7039` for small text where the kit green lacks contrast. An `ai-surface` theme in `SiteFrame` scopes it to this page. The five disc-free Series B scenes live under `public/assets/ai-artwork/`; the robotics final is also the homepage portfolio cover. The emblem is not chosen, so none is shown.

## Open positioning question

What specific, provable value does Dreamverse provide that would make someone choose it rather than contact a venture or provider directly? Keep this unanswered until owner evidence and real goals support it.
