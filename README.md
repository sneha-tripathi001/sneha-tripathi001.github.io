# Sneha Tripathi — Portfolio

A six-page portfolio for Sneha Tripathi: artist, performer and storyteller based in Basti,
Uttar Pradesh. Built as one coherent design system — floating display typography, original
generative motion studies, a real-time 3D form study and an original ambient score — with
independently art-directed dark and light themes.

Every fact comes from the supplied background. Nothing about education, experience,
achievements or the certificate has been invented, and no generated imagery is presented as
Sneha or as her artwork.

## Pages

| Route | Content |
| --- | --- |
| `/` | Hero, statement, 3D form study, selected work, achievements preview, about preview, contact |
| `/about` | Introduction, education, interests, facts |
| `/portfolio` | Painting and sketching, content creation (reels and mini vlogs), dance and choreography, art and craft, poster making, podcasting and voice |
| `/achievements` | State-level basketball, Blue House Captain, second position in dance, Bhartiya Sanskrit Gyan Pariksha, volunteering, certificate |
| `/experience` | Omni International School experience, six skills |
| `/contact` | Email, LinkedIn, Instagram |

Routing uses the History API with real paths, browser back/forward, deep links and a
transition between pages. The host serves `index.html` for unknown paths (SPA fallback).

## Stack

| Layer | Choice |
| --- | --- |
| Build | Vite 5 + TypeScript |
| UI | React 18 |
| Styling | Hand-written token system (Tailwind v4 preflight only) |
| 3D | Three.js + React Three Fiber + Drei |
| Motion | GSAP + ScrollTrigger, Framer Motion, Lenis |
| Icons | Lucide |
| Type | Inter (display/UI) + Fraunces italic (accents), self-hosted |

No runtime CSS or JS is loaded from third-party CDNs.

## Commands

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Structure

```
Sneha_Portfolio/
├── public/
│   └── assets/
│       ├── audio/ambient.mp3   # original 96s score
│       ├── certificate.webp    # supplied Simplilearn certificate
│       ├── films/              # ten original motion studies (mp4 + jpg poster)
│       └── fonts/              # self-hosted woff2
├── src/
│   ├── components/             # nav, loader, sound, motion film, kinetic type, lightbox
│   ├── data/profile.ts         # every fact and public string
│   ├── lib/                    # router, theme, smooth scroll
│   ├── pages/                  # the six routes
│   ├── sections/Footer.tsx
│   ├── three/                  # 3D form study
│   └── styles/                 # tokens + chrome, page system, motion
├── worker/index.js             # static-asset Worker
├── deploy.json                 # deployment manifest (SPA)
└── netlify.toml                # SPA rewrite for Netlify
```

## Motion studies

No footage of Sneha or her artwork was supplied, so the site does not use stock footage or
photographs dressed up as video. Each sequence is an **original animation drawn in code** and
rendered to a muted H.264 loop with a real poster frame:

`atelier` (hero), `brush` (painting), `reel` (content creation), `motion` (dance),
`craft`, `poster`, `voice` (podcasting), `court` (basketball), `thread` (drawn profile) and
`study` (learning).

They are labelled as motion studies, not as documentation of her work. Films play
automatically when their section is on screen, pause when it leaves, and can be paused by
reduced-motion visitors. They are framed dark in both themes, like printed studies on paper.

Reproduction scripts and the source asset library live in `~/Desktop/Portfolio_Utility`:

```bash
node scripts/generate-score.mjs    # synthesises the 96s score
node scripts/capture-films.cjs     # renders the canvas studies to mp4 + jpg
```

## Audio

`public/assets/audio/ambient.mp3` is an original 96-second ambient piece (felt-piano notes
over D-major pad voicings, wide reverb), synthesised from scratch in Node. It is off until a
browser permits autoplay or the visitor taps the sound control. The control offers play/pause,
mute and volume, with fades in both directions.

## Themes

- **Obsidian & Bone** (dark): near-black green, bone type, pale sage, brass.
- **Paper & Sage** (light): warm paper, olive ink, deep sage, clay.

The light theme is designed separately: paper surfaces, ink typography, framed dark motion
studies and its own 3D lighting. It is not an inversion. Both themes persist in
`localStorage` and switch with a circular reveal where supported.

## Privacy

Contact is limited to email, LinkedIn and Instagram. No phone number is stored, rendered,
embedded in metadata or included in the build.

## Performance and accessibility

- The 3D canvas mounts only near the viewport, pauses off-screen and uses a capped DPR and
  low-poly geometry; a designed gradient fallback is used without WebGL.
- Only the visible film plays; posters (real frames) cover loading.
- Motion respects `prefers-reduced-motion`: smooth scroll and entrances are disabled, films do
  not autoplay, and a play control appears instead.
- Keyboard focus styles, a skip link, labelled controls, a dialog with Escape/backdrop close and
  an accessible name for the split hero heading are included.

## Honest limits

- The motion studies and the 3D object are original artworks, not photographs or videos of
  Sneha. Personal photographs were not supplied.
- The role title and exact dates for the Omni International School experience were not supplied;
  the page says so instead of inventing them.
- No contact form or backend: the email link uses `mailto:`.
- WebGL is required for the 3D study; everything else works without it.

## Deployment

The public build is hosted on Freebuff Sites (Cloudflare-backed static assets), which does not
depend on the author's computer:

**https://sneha-tripathi-portfolio-qdslas.freebuff.site**

Staging: https://sneha-tripathi-portfolio-qdslas-preview.freebuff.site

See `DEPLOYMENT.md` for the steps and alternatives.
