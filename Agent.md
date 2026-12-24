# Chhapai: agent rules, map and progress

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep `noindex`. No real business's name, prices or photos, no invented reviews or ratings. No online payment.
5. This repository is public: no lead data, no secrets.
6. Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
7. Content width is at most 1550px (`wrap` in `src/index.css`).

## Goal

A frontend-only sample website for digital print shops (pamphlets, brochures, stickers, visiting cards, posters, banners,
stationery), shown to owners in Bokaro Steel City to sell them a website. English. No backend.

- Live: https://aman-0402.github.io/Chhapai/
- Code: https://github.com/Aman-0402/Chhapai
- Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react, Lenis (smooth scroll).
- Prices are guide prices (invented for the demo). The shop confirms the real price. No payment online.

## Pages

Separate HTML files, built by Vite (`build.rollupOptions.input` in `vite.config.ts`).

| URL | Page | Holds |
|---|---|---|
| `/` | Home | Hero with sample prints laid on a table, photo strip, what we print, counted numbers, live price builder with a growing paper pile, word band, steps, closing band |
| `/products/` | Main | A card per product with size, paper, quantity, sides and design help, plus the job list that sends on WhatsApp |
| `/about/` | About | Story, photo, FAQ |
| `/gallery/` | Gallery | Photo grid with lightbox |
| `/contact/` | Contact | Hours, address, map link, WhatsApp |

Home hands a quote to the products page with `products/?add=id|size|paper|both|qty|design` (read by `jobFromParam`).

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, products with sizes, papers and unit prices, design fee, minimum job. Start here for a client. |
| `src/logic.js` | Quantity discount, quote, job list, WhatsApp message, address parsing. Tested in `test/`. |
| `src/App.tsx` | All five pages plus header, footer and phone bar. `page` decides which one renders. |
| `src/Products.tsx`, `src/products.css` | Products page: jump chips, product cards, job list |
| `src/About.tsx`, `src/about.css` | About page: story, stages, papers, file checklist |
| `src/GalleryPage.tsx`, `src/gallery.css` | Gallery: filters, tiles, viewer |
| `src/Contact.tsx`, `src/contact.css` | Contact page: cards, message builder, map, hours |
| `src/Turn3D.tsx`, `src/turn3d.css` | Turning 3D product pictures (Home cards, Products page) |
| `src/extras.tsx` | `JobForm` (options and live price), `QuoteBuilder` (Home), stats and marquee words |
| `src/PrintTable.tsx`, `src/print.css` | The hero picture: sample prints in CSS, linking to products |
| `src/flair.tsx` | Cursor glow, magnetic buttons, click burst, count-up numbers, word marquee |
| `src/fx.tsx`, `src/fx.css`, `src/sections.tsx` | Reveal and tilt, smooth scroll, steps, FAQ, band, gallery |
| `public/intro.js`, `src/intro.css` | Welcome screen: decides before first paint whether it plays; it plays the film in `public/intro` (source in `film/`) |
| `src/index.css` | Theme colours (ink, magenta, cyan, sun), fonts, halftone tiles, paper pile |
| `public/photos/`, `PHOTOS.md` | hero, s1, s2, s6, s8 (webp) and their sources |

## Commands

`npm run dev` (port 5189), `npm test`, `npm run check`, `npm run build`.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-21: Phone header. The row of page links that slid off the screen is gone. Below 768px one menu button opens a panel with every page, the opening hours, Call and WhatsApp (`src/PhoneMenu.tsx`, `src/menu.css`; page names, icons and hints are listed in `PhoneMenu.tsx`).
- 2026-12-19: About collage uses the 3D renders. `ProductArt.tsx` (flat drawings) removed; `art.css` keeps the price preview, step and stat styles.
- 2026-12-19: Gallery tiles and viewer, and the Home price preview, use the 3D renders too. In the viewer the product turns by itself (larger frames, fetched only when opened). Only the About collage still uses the drawings in `ProductArt.tsx`.
- 2026-12-19: Products page tiles, the set-up picture and the job list use the same 3D renders.
- 2026-12-19: Home "What we print" cards show real 3D renders that turn with the mouse (with the scroll on touch screens). `src/Turn3D.tsx`, `public/products3d/`, source in `film/products.js`. No 3D library on the site. Phones show these cards full width now.
- 2026-12-19: Removed the colour glow that followed the mouse and the spotlight on cards (owner asked). Card tilt, leaning buttons and click burst stay.
- 2026-12-19: Contact page (`src/Contact.tsx`, `src/contact.css`). Three cards (WhatsApp, visit, hours with an "Open now / Closed now" line worked out in India time), a message builder (topic, product, name, details) with a drawn phone showing the message before it opens in WhatsApp, a drawn map (labelled not to scale) with directions and copy address, and the week's hours with today marked. Hours for the open line are `PLACE.hours` in `src/site.ts`; keep it in step with `hoursText`. Logic in `logic.js`, tested in `test/contact.test.mjs`.
- 2026-12-19: Products page reworked so it is easier to follow (owner found the lit chip confusing: with three cards side by side it could only light one). Now three numbered steps: 1 pick a product (six picture tiles with from-price, the chosen one framed and ticked, a count when it is in the list; arrow keys work), 2 set it up (only that product, large), 3 send your list (beside it on wide screens). Each product keeps its choices while you look at another. `products/#cards` links open that product. On phones a tap on a tile scrolls to its options. The jump chips and folded cards are gone.
- 2026-12-19: Welcome screen is now a rendered film (owner found the CSS press fake). A 3D four-colour press (steel and inked cylinders, gears, feeder and delivery stacks) prints the shop poster, which then comes forward. 5 s, `public/intro/press-wide.mp4` (1.3 MB) and `press-tall.mp4` (0.8 MB), source in `film/`. `public/intro.js` loads the film only when it will play, skips it if it has not started in 3 s or autoplay is refused, and keeps once per visit, reduced motion off, Skip and Escape. The earlier CSS press is gone.
- 2026-12-19: Welcome screen rebuilt as a 5-second "press run" (`src/intro.css`, markup in the five HTML files, timings in `public/intro.js`). A sheet travels on a tilted press under four turning ink rollers (C, M, Y, K) and each layer of a poster appears as it passes; the finished poster flies up with a shine and a burst of ink dots, then the screen folds open like a brochure onto the page. CSS only. Same rules as before: once per visit, off with reduced motion, Skip and Escape end it.
- 2026-12-19: Gallery page (`src/GalleryPage.tsx`, `src/gallery.css`). A tiled wall mixes the six product drawings with four press photos, every tile captioned and filtered by All, Sample designs or At the press; captions say the photos are stock and the drawings are not finished jobs. The viewer works with buttons, arrow keys and swipe, shows the position, and drawings link to their prices. Removed `s5` (it showed real officials' names on their cards, against rule 4) and the unrelated `s3`, `s4`, `s7`; page headers, photo strip and preloads point at the remaining photos.
- 2026-12-19: About page (`src/About.tsx`, `src/about.css`). Story beside a collage of the product drawings and four plain facts taken from the price list; a five-stage "file to hands" line (file check, proof, print, cut and fold, collect) that fills with ink colours on scroll; every paper in the price list as a drawn swatch with the products it is offered on; a tick-off "Is your file ready?" checklist with a progress bar and a WhatsApp button (ticks are not saved); the FAQ; a closing band. The old stock photo of print defects is no longer used here.
- 2026-12-19: Products page (`src/Products.tsx`, `src/products.css`, moved out of `App.tsx`). A sticky row of product chips under the header jumps to each product and lights the one in view. On wide screens the job list sits beside the cards and stays on screen. Cards show how many of that product are in the list, and the add button confirms with "Added to your list". On phones each card starts folded behind "Set up and see price" with a from-price (lowest total for 50), so the page is far shorter; a `#product` link opens that card. Job list rows have the product picture. axe 0 violations, no sideways scroll 320/390/1280.
- 2026-12-19: Home sections below the hero. The dot-pattern tiles are replaced by drawn pictures of each product (`src/ProductArt.tsx`, `src/art.css`), used on Home and the Products page; parts shift on hover, and on phones the Home cards are short picture-and-text rows. The price builder shows a proof card beside the form (product picture, the chosen quantity, size, paper and sides, and the paper pile). Step cards have icons and a joining line; counted numbers each have an ink colour. Fixed the second row of the word band, which was invisible (outline colour resolved to transparent).
- 2026-12-19: New Home hero. The 3D sheets and roll (and the colour blobs on phones) are replaced by `src/PrintTable.tsx` + `src/print.css`: a flyer, banner, visiting card and round sticker drawn in CSS (placeholder words only), each linking to that product on the Products page. They are dealt onto the table after the welcome screen, lean with the mouse, bob gently and straighten on hover or focus; still with reduced motion. They show on phones too. Text side gained a "Send your file" WhatsApp button and three facts (guide price first, proof before printing, no online payment). `three` removed (`Hero3D.tsx`, `wants3d.ts` deleted; see git history to restore). Links with `#product` now scroll to the product after the page draws.
- 2026-12-19: Welcome screen (`public/intro.js`, `src/intro.css`, markup in all five HTML files). A paper sheet slides in and the word "Chhapai" is printed in four passes (cyan, magenta, yellow, black), a little out of register, then snaps into place, with crop marks, colour bars and a progress line. About 3.5 s, then it slides up and away. Plays once per visit (sessionStorage `ch-intro`), never with reduced motion, Skip button and Escape end it at once. Page headings are not animated by it. axe 0 violations while it plays.
- 2026-12-19: Accessibility and speed pass (first audit; live Lighthouse before: all pages 92 to 100 perf, 98 to 100 a11y, Gallery desktop CLS 0.09, About mobile LCP 3.4 s). Fixes: product names on the Products page are now `h2` (heading order: h1 then h3 skipped a level; axe now 0 violations on all five pages); each page's hero photo is preloaded at build time (`preload` plugin in `vite.config.ts`, map of page to photo; the photo is drawn by React so the browser could not find it in the HTML); gallery photos carry width and height so tiles have their space before loading (no footer shift); three big photos (`s3`, `s6`, `s8`) re-encoded to 1280 px wide, 354/407/395 KB down to 184/217/160 KB. No sideways scroll at 320 and 390.
- 2026-12-18: added README.md (what the site is, live link, pages).
- Built from the Rangrez demo's structure: five pages, price builder, job list to WhatsApp, flair effects, CC0 press photos.
- Added a 3D hero on Home (`src/Hero3D.tsx`, three.js in its own lazy chunk): four ink-coloured sheets that fan out and a paper roll, leaning towards the pointer. Loads only on screens 760px and wider with WebGL2 and no reduced-motion setting (`src/wants3d.ts`); others keep the drifting colour dots.

- Design polish from the design-taste checklist: balanced headings, no scale-from-zero animations, no repeating stripe gradients, a quicker ease-out on scroll reveals, pressed and invalid-field states, and the counted numbers redone as a left-aligned strip in the text colour (they were accent-coloured and unreadable on pale pages for the yellow and lime themes).
- 2026-12-20: Polish: titles wrap with single spacing; the card mock-ups' link names match their printed words (axe); outline words in the moving band are clean now (no stray lines inside letters).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.

## Still to do

- Real business name, phone number, address, prices and paper list from the client (`src/site.ts`).
- The owner's own photos in place of the stock ones.
- Speed budget script in CI (SafarSathi has `scripts/budget.mjs`) and uptime monitoring have not been done. Accessibility audit done (axe, 0 violations).

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
