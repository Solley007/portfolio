# Suleiman Yahya — Portfolio

A bold, editorial-style single-page portfolio built with the same stack as the Geodata corporate website:

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **GSAP + ScrollTrigger** for animations
- Custom cursor, grain overlay, scribble underline, marquee — no off-the-shelf templates

## Aesthetic direction

Editorial / brutalist with electric accents. Oversized Fraunces serif paired with JetBrains Mono for labels and Inter for body. Bone (cream) base, ink (near-black) panels, electric orange + acid green for emphasis. Asymmetric 12-column grids, scroll-revealed mask text, hand-drawn-style scribble underlines, and a continuous rotating SVG badge.

## Sections

1. **Hero** — Massive 4-line serif headline with staggered mask reveal, live "available" indicator, rotating orbit badge.
2. **Marquee** — Tech stack scrolling across an ink band as a divider.
3. **About** — Statement-style introduction, magazine-style stats row.
4. **Projects** — Three deep case-study blocks (Geodata corporate site, Southern Bridge City, early Geodata sites). Each with custom SVG previews — no placeholder images.
5. **Stack** — Four-column breakdown: Frontend / Integrations / Cloud & DevOps / Domain edge.
6. **Contact** — Full-bleed electric-orange CTA panel with email + WhatsApp cards.
7. **Footer** — Signature mark, build credit.

## Run it locally

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

```bash
git init && git add -A && git commit -m "initial commit"
gh repo create suleiman-portfolio --public --source=. --push
```

Then on [vercel.com](https://vercel.com): **Add New → Project → Import** the repo. Framework auto-detects as Next.js. No environment variables needed. Click Deploy.

## Customize

- **Update contact details:** `components/Contact.tsx` (email, WhatsApp, LinkedIn, GitHub)
- **Update copy:** `components/Hero.tsx`, `components/About.tsx`
- **Add/edit projects:** `components/Projects.tsx` — the `projects` array. Each project takes a custom SVG preview component at the bottom of the file.
- **Change accent colors:** `tailwind.config.ts` (electric, acid, ink, bone, cobalt, plum)
- **Swap fonts:** `app/globals.css` (font imports + `--font-display`, `--font-mono`, `--font-sans` variables)

## Notes

- Custom cursor auto-disables on mobile (cursor: auto reset under 768px).
- GSAP is loaded via npm — no CDN dependencies.
- The previews in the Projects section are inline SVGs, so the site has no broken image fallbacks even before you add real screenshots. Replace them with real screenshots when ready: drop the image into `/public` and swap the `preview` field for an `<img>` tag.
