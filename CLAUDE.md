# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Saakshar currently holds the **Tricolor Design System**: a static design spec plus a single preview page. There is no build step, package manager, linter or test suite. To check a change, open `design-system.html` in a browser (on Windows: `start design-system.html`).

## How it fits together

- `DESIGN.md` is the source of truth for tokens, type, spacing and usage rules. Read it before you change anything visual.
- `design-system.html` is a self-contained preview: inline `<style>`, Google Fonts (Inter, Fraunces), no JS beyond an inline `onclick` theme toggle.
- Tokens live in **three places that must stay in sync**: the token table in `DESIGN.md`, the CSS custom properties in `:root` / `[data-theme="dark"]`, and the hex labels written by hand in each `.swatch .info` in the HTML.
- Dark mode works by setting `data-theme="dark"` on `<html>`, which overrides the custom properties. `saffron-500` is the same in both themes, so the dark block does not redefine it.
- The signature background is `linear-gradient(163deg, saffron 0%, paper 50%, green 100%) fixed` on `body` (163deg = 17° anticlockwise from vertical).

## Design rules to respect

- Never put white text on saffron; use `ink-900`. White text is fine on green.
- Every text/background pair must meet 4.5:1 contrast in **both** themes.
- Body text is at least 16px, and nothing is smaller than 14px. Fraunces is for headings/display only.
- Spacing steps are 16/24/32px. Radius is 8px for cards and buttons, 999px for tags and chips.
- No chakra wheel or flag imagery unless the brief asks for it. No novelty effects, and no motion people must wait for.
- Body text over the gradient needs a solid panel behind it. Known issue: the `main` panel is currently `color-mix(... 25%, transparent)`, which DESIGN.md says is too transparent for readable body text.
