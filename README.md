# Saakshar

**Education for all.** Saakshar is a one-page website about making learning reachable for everyone: kids, young adults, parents and grandparents. It covers four pillars (access, quality, inclusion and lifelong learning), ways to help, and a pledge you can take and share as an image card.

The site is built on the **Tricolor Design System**, a warm, high-contrast system based on the saffron, white and green bands. It works in light and dark themes.

Live site: <https://d4rkr0n1n.github.io/saakshar/>

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack), exported as a static site
- React 19
- Tailwind CSS 4, loaded through `@tailwindcss/turbopack`
- TypeScript

## Getting started

You need Node.js 22 (the version CI uses) and npm.

```sh
npm install
npm run dev       # http://localhost:3000
```

Other scripts:

```sh
npm run build     # static export to out/ (also type-checks)
npm run lint      # eslint
npx tsc --noEmit  # type-check only; run `npm run build` once first
```

There is no test suite.

## Project layout

```
app/
  layout.tsx        Root layout, fonts (next/font), metadata, theme
  page.tsx          The home page (a server component)
  globals.css       Design tokens as CSS variables, mapped into Tailwind
  og.png/           Social preview image (static route handler)
  apple-icon.png/   Apple touch icon (static route handler)
components/
  PledgeForm.tsx    Pledge form (client component)
  Parallax.tsx      Scroll-linked parallax wrapper and layers
  HeroArt.tsx, PillarIcon.tsx
lib/
  content.ts        All page copy: pillars, generations, ways to help, pledge options
  pledgeCard.ts     Draws the downloadable PNG pledge card on a canvas
assets/fonts/       Font files used to draw the social preview image
DESIGN.md           Tricolor Design System: tokens, type, spacing, usage rules
design-system.html  Standalone preview of the design system (not part of the app)
PLANS.md            What's coming next
```

To change the words on the page, edit `lib/content.ts`. To change colours, edit the CSS variables in `app/globals.css` and keep `DESIGN.md` in step.

## Privacy

The pledge is saved only in your browser's `localStorage`. Nothing is sent to a server, and the pledge card is drawn in the browser.

## Design rules

`DESIGN.md` is the source of truth. The main rules:

- Never put white text on saffron.
- Every text and background pair meets 4.5:1 contrast in both themes.
- Body text is at least 16px; nothing is smaller than 14px.
- Spacing steps are 16, 24 and 32px. Radius is 8px for cards and buttons, 999px for tags and chips.
- Motion respects `prefers-reduced-motion`.

## Deployment

Every push to `main` runs `.github/workflows/nextjs.yml`, which builds the static export and publishes it to GitHub Pages. The workflow sets `PAGES_BASE_PATH` so the site is served from `/saakshar`; locally the base path is empty.

Because the site is a static export, features that need a server (request-time rendering, image optimisation, non-GET route handlers) are not available.

## Roadmap

See [PLANS.md](PLANS.md): an English course, an AI study helper, features for older users, and Hindi and Bengali versions of the site.

## Contributing

Issues and pull requests are welcome. Read `DESIGN.md` before changing anything visual, and run `npm run lint` and `npm run build` before you open a pull request.

## License

Released into the public domain under [The Unlicense](LICENSE).
