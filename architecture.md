# Dreamverse website: how it is built

A static React 19, TypeScript and Vite 7 site, published to GitHub Pages under `/dreamverse-website/` whenever `main` is pushed.

## Where things live

| What | File |
| --- | --- |
| Routes, home, ventures and contact pages | `src/App.tsx` |
| Venture pages | `src/PcoPage.tsx`, `src/NomoaPage.tsx`, `src/AiPage.tsx` |
| Schools, teams and individuals pages | `src/TrainingPage.tsx` |
| Kit catalogue, product pages and quote list | `src/KitPage.tsx`, products in `src/kit.ts` |
| Privacy notice | `src/PrivacyPage.tsx` |
| Header, menu and footer | `src/SiteFrame.tsx` |
| Page titles, descriptions and link previews | `src/seo.ts` |
| Phone numbers and email addresses | `src/contact.ts` |
| Shared picture, page-opening and band components | `src/ui.tsx` |
| Enquiry form (opens WhatsApp or email, stores nothing) | `src/MessageForm.tsx` |
| All visitor-facing styles | `src/styles.css` |
| Internal design studio at `/webdev` (unlinked, `noindex`) | `src/WebdevPage.tsx`, `src/webdev.css` |

`vite.config.ts` writes one HTML file per page in `src/seo.ts`, each with its own title and preview, plus `404.html` and `sitemap.xml`. **To add a page:** add it to `src/seo.ts`, then add its route in `src/App.tsx`.

## Design rules

- Plain paper behind all text. Artwork is never used as a background for reading.
- One strong picture opens each page, edge to edge. Venture pages only use their own artwork.
- Full-width colour bands separate sections: paper, sand, ink, and one pale accent per venture.
- Text is 15px or larger with at least 4.5:1 contrast. Bright brand colours are for shapes; `--accent-text` is the darker version for words.
- No small capital labels above headings. Numbers only where order matters.
- Lists and tables before cards.
- Only publish claims that can be proven.

| Theme | Accent | Accent as text |
| --- | --- | --- |
| Dreamverse | `#C45C3B` | `#A5452A` |
| Events & Conferences | `#A8C1D4` | `#3F5F78` |
| Nomoa | `#F2C749` | `#735916` |
| AI Solutions | `#62A05C` | `#3F7039` |

Type is DM Serif Display for headings and Inter for everything else, both served from this site.

## Pictures

Full-size originals are in `artwork/` and are not published. `npm run images` turns them into small AVIF and WebP files in `public/img`, link previews in `public/og`, and the site icons. Run it after adding or changing a picture.

The Nomoa page uses photographs carried over from nomoaafrica.com. Sources and licence are listed in `artwork/nomoa-photos/CREDITS.md`. The AI training and kit pages use photos listed in `artwork/ai-photos/CREDITS.md`. All other pages use photos listed in `artwork/site-photos/CREDITS.md`. The AI Solutions cards and training pages keep their brand illustrations; the cover is the workshop illustration, which replaced the large classroom picture.

Choose photos that look modern, professional and well equipped. Feature Black professionals, learners and guests prominently, with a balance of men and women. Avoid large pictures that look poor or dusty. The AI page keeps its brand illustrations on the audience cards and kit panel; they change to photos on hover (`Reveal` in `src/ui.tsx`); on touch screens they change as they scroll into view.

## Kit catalogue

There is no online payment. Visitors build a list and send it on WhatsApp. GitHub Pages does not allow online shops, so move to other hosting before taking orders at scale.

## Open question

What specific, provable value does Dreamverse provide that would make someone choose it rather than contact a venture directly? Leave this unanswered until there is evidence.
