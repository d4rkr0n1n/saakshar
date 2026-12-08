# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this repo is

Saakshar is an "Education for all" website built on the **Tricolor Design System**. It uses Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS 4 and TypeScript. There is no test suite.

```sh
npm run dev     # dev server on http://localhost:3000
npm run build   # production build (also type-checks)
npm run lint    # eslint
npx tsc --noEmit  # type-check only; run `npm run build` once first so Next generates types such as LayoutProps
```

Next.js 16 differs from older versions (see AGENTS.md). `next.config.ts` sets `output: "export"` (a static site for GitHub Pages, deployed by `.github/workflows/nextjs.yml`), takes `basePath` from `PAGES_BASE_PATH`, and loads Tailwind through the `@tailwindcss/turbopack` loader. There is no PostCSS config. `cacheComponents` is off because static export does not support it. Anything needing a server (request-time rendering, image optimisation, non-GET route handlers) will not work. The preview image and Apple icon are `force-static` route handlers at `app/og.png` and `app/apple-icon.png`, so the export gives them a `.png` extension.

## How it fits together

- `DESIGN.md` is the source of truth for tokens, type, spacing and usage rules. Read it before you change anything visual. `design-system.html` is the original static preview of the system and is not part of the Next app.
- **Tokens:** `app/globals.css` defines the raw CSS variables (`--saffron-500` etc.) on `:root` and `:root[data-theme="dark"]`, then maps them into Tailwind with `@theme inline` (`bg-saffron`, `text-on-green`, `text-heading`, `rounded-pill`, `font-display`...). Change a colour in the variables, not in classes, and keep `DESIGN.md` and the hex labels in `design-system.html` in step.
- **Dark mode** works by setting `data-theme="dark"` on `<html>`, and the `dark:` variant is wired to the same attribute. Most components need no `dark:` classes because the variables swap.
- **Text on colour bands:** use `text-on-saffron` (always #1A1A2E) and `text-on-green` (white in light mode, navy-black in dark mode, because white on the dark green #1FA30F is only 3.3:1).
- **Content** (pillars, generations, ways to help, pledge options) lives in `lib/content.ts`. `app/page.tsx` is a server component that renders it.
- **Client components:** `components/PledgeForm.tsx` (saves the pledge to `localStorage` only; nothing is sent anywhere. After saving, it offers a PNG pledge card drawn on a canvas in the browser by `lib/pledgeCard.ts`) and `components/Parallax.tsx`.
- **Parallax:** `<Parallax>` sets a `--p` px offset on its element on scroll, batched with requestAnimationFrame. Each `<Layer speed={n}>` inside it is moved by `--p × --speed` through the `.parallax-layer` class in `globals.css`. `anchor="top"` (used by the hero) keeps layers where they are drawn at load. The default `anchor="center"` is for mid-page bands. Keep speeds within about ±0.3, and remember that both the JS and the CSS switch it off under `prefers-reduced-motion`. A layer that moves needs an `overflow-hidden` parent, and a background layer needs extra height (see the hero's `-top-[35%] -bottom-[35%]`).

## Design rules to respect

- Never put white text on saffron.
- Every text/background pair must meet 4.5:1 contrast in **both** themes.
- Body text is at least 16px, and nothing is smaller than 14px. Fraunces is for headings/display only.
- Spacing steps are 16/24/32px. Radius is 8px for cards and buttons, 999px for tags and chips.
- No chakra wheel or flag imagery unless the brief asks for it. No novelty effects, and no motion people must wait for (scroll-linked parallax is fine).
- Body text over the tricolor gradient needs a solid panel behind it.
