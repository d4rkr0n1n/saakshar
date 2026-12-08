# Tricolor Design System

A bright, warm design system built on the three bands of the Indian tricolor. Familiar to parents and grandparents, fresh to students and young professionals.

## Signature background

Use the tricolor as a full-screen gradient for hero areas, splash screens and banners. It is tilted 17 degrees anticlockwise from vertical:

`linear-gradient(163deg, #FF9933 0%, #FFFFFF 50%, #138808 100%)`

The preview page is design-system.html.

- Keep the gradient behind large, simple content only. Put a solid panel over it for body text. The preview's content panel is currently 25% opaque, so body text over it will be hard to read.
- Text on the saffron band uses ink-900 (#1A1A2E). Text on the green band uses #FFFFFF. Never put white text on saffron.
- Do not add a chakra wheel or flag imagery unless the brief asks for it.

## Colour tokens

| Token | Light | Dark | Usage |
| --- | --- | --- | --- |
| saffron-500 | #FF9933 | #FF9933 | Top band of the gradient; warm accents. Pair with ink-900. |
| paper-50 | #FFFFFF | #0B1220 | Middle band; page surface in light mode. |
| green-600 | #138808 | #1FA30F | Bottom band; success and growth. White text passes 4.5:1. |
| navy-800 | #000080 | #9FA8FF | Links, focus rings, primary buttons. |
| ink-900 | #1A1A2E | #F5F5F0 | Body text on light surfaces and on saffron. |
| ink-muted | #4A4A5A | #C4C6D0 | Secondary text and captions. |

Saffron, white and green are the core palette. Navy is the one cool accent. Light mode is the default. Every text pair must meet 4.5:1 on its ground in both themes.

## Type

- **Body and interface:** Inter, falling back to the system UI font. Body 16px / 24px; small 14px / 20px.
- **Headings and display:** Fraunces, falling back to Georgia. Heading 32px / 40px bold; title 48px / 56px bold. Use sparingly.
- Minimum body size is 16px. Nothing smaller than 14px.

## Spacing and shape

- Spacing steps: 16px (card padding), 24px (section gap), 32px (between major blocks).
- Corners: 8px for cards and buttons; fully round (999px) for tags and chips.

## Sticker style

The site uses a flat, bold "sticker" look aimed at younger readers, built only from the colours above.

- Cards, buttons, chips and the hero panel have a 2px ink outline and a solid offset shadow with no blur: `4px 4px 0` (8px for the hero panel). On page surfaces the outline and shadow follow ink-900, so they turn light in dark mode. On the saffron and green bands, and over the gradient, they stay #1A1A2E.
- Buttons lift 2px on hover and press flat on click, over 120ms. This is switched off under `prefers-reduced-motion`.
- One word in a heading can be highlighted with a colour band behind it. The text uses that band's text colour: on-saffron on saffron, on-green on green, #1A1A2E on white.
- Sections open with a small numbered label such as "01 / Why" (14px, bold, uppercase).
- The hero headline may use display size, 64px / 68px. Use it for the hero only.
- A small static tilt (1 to 2 degrees) is allowed on a single chip or card per section. Never animate it.

## Appealing across generations

- Large, clear type and high contrast for older readers.
- Bold colour and simple, flat layouts for younger readers, with no motion people must wait for.
- Avoid novelty effects. Clarity wins over decoration.
