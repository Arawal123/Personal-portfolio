# Editorial research design system

## Visual world

The site uses one identity at two densities: cinematic editorial scenes for the person and journey, then a calmer technical reading system for research, logs, and evidence. The transition is deliberate rather than a second visual brand.

## Colour and light

- Warm paper: `#f7f4ef`.
- Charcoal ink: `#171717`.
- Secondary text: `#6f6a63`.
- Bronze accent: `#9b7b5a`.
- Warm rule: `#d8d0c4`.
- Soft image paper: `#efe9df`.
- Deep editorial field: `#151412`.
- Honour red: `#9a2c24`, used as one controlled chapter rather than a general gradient.

Light surfaces use thin rules, paper texture, and negative space. Dark sections create chapter breaks and technical tension without turning the site into a cyberpunk interface.

## Typography

Cormorant Garamond carries display headlines and large evidence moments. Manrope carries navigation, metadata, labels, and body copy. Technical prose stays between roughly 65 and 75 characters per line. Monospace is reserved for code.

## Spacing and composition

`page-shell` controls wide compositions; `content-shell` controls editorial and reading widths. Hero, photography, and journey scenes use asymmetry and viewport scale. Dense routes use sticky local navigation, strong rules, and narrow prose.

## Motion

Primary easing is `cubic-bezier(0.22, 1, 0.36, 1)`. Reveals use opacity, transform, and restrained clipping. GSAP drives hero and photography parallax; Framer Motion drives component entrances. `prefers-reduced-motion` removes animation and Lenis smooth scrolling. Motion never hides critical content if JavaScript fails.

## Reusable blocks

- Global `SiteHeader`, command palette, and `SiteFooter`.
- `PageIntro` for route openings.
- Homepage scenes for intent, flagship research, principles, manuscripts, honours, work, journal, journey, and personal note.
- `ArchitectureFlow`, metric evidence, limitations, reading progress, and related logs for research.
- `LogArchive` and `MarkdownBody` for content-as-code research notes.

## Photography

Only real local photographs are used. The red portrait anchors identity; the black-and-white portrait carries reflection; forest and landscape photographs separate chapters. Project images document real interfaces. No stock or generated portrait is permitted.
