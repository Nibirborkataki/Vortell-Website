# Vortell — website redesign (frontend)

React + Vite build of the "website told like a story" concept in `../Vortell_Concept_Screens_v2`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview
```

## Stack

- **React 19 + React Router**: pages `/`, `/about`, `/experience`, `/services`, `/gallery`, `/contact`
- **GSAP + ScrollTrigger**: pinned and stacked chapters, horizontal services, drawn strategy path, text reveals
- **Lenis**: smooth scrolling, synced with ScrollTrigger (`src/lib/smooth.js`)
- **Three.js**: particle spiral galaxy (hero, dark) and end card (light) in `src/components/Galaxy.jsx`
- Fonts: Fraunces + Space Grotesk via `@fontsource-variable`

## Where things live

| Design screen | Code |
|---|---|
| 00 Design system tokens | `src/styles/global.css` |
| 01 Preloader | `src/components/Preloader.jsx` |
| 02 Hero / Prologue | `src/sections/Hero.jsx` |
| 03–04 Ch.01 The Noise → Your story | `src/sections/ChapterNoise.jsx` |
| 05 Ch.02 Services (pinned horizontal) | `src/sections/ChapterServices.jsx` |
| 06 Ch.03 Strategy (drawn path) | `src/sections/ChapterStrategy.jsx` |
| 07 Ch.04 Impact | `src/sections/ChapterImpact.jsx` |
| 08 / 11 Vortex portal, page-turn (+ spark flood) | `src/components/Transition.jsx` |
| 09–10 Our Experience | `src/pages/Experience.jsx`, `src/components/Globe.jsx` |
| 12 Epilogue / Contact | `src/pages/Contact.jsx` |
| 13 End card (footer on every page) | `src/sections/EndCard.jsx` |
| Tello mascot (all poses) | `src/components/Tello.jsx` |

Content (services, process steps) lives in `src/data/services.js`.
Which transition each route uses is set in `ROUTES` in `src/components/Transition.jsx`.

## Adding gallery photos

1. Put the original photos (and reels, `.mp4` with a same-named `.jpg` cover) in `gallery-raw/` (not committed). Optional subfolders become filter
   buttons, e.g. `gallery-raw/Events/`, `gallery-raw/Campaigns/`.
2. Run `npm run gallery`. It writes web-sized WebP files to `public/gallery/` and the list to
   `src/data/gallery.json`. Captions come from file names; edit `title` in that JSON to change them.
3. Commit `public/gallery/` and `src/data/gallery.json`.

Photos show in black & white and fill with colour from the centre on hover (on phones, as they scroll
into view). Clicking opens a full-screen viewer with previous/next buttons, arrow keys and swipe.
Until photos are added, the Gallery shows placeholder tiles.

## Not wired yet

- The contact form only animates and offers a `mailto:` link. Connect it to a real endpoint in `submit()` in `src/pages/Contact.jsx`.
- Gallery photos still need to be added (see above).
- About / Services / Gallery had no design screens; they reuse the design system.

## Visual testing

`scripts/shoot.mjs`, `scripts/sheet.mjs` and `scripts/transitions.mjs` drive the system Chrome via playwright-core
against the dev server on port 5179 (`npx vite --port 5179`) and write screenshots to `$SHOTS`.
