# Design direction — Hubin

Product: career and industry relations portal for alumni, school staff and partner companies.
Character: composed, warm, professional.
World: graphite workspaces, physical portfolios, warm paper and ink.
Moments: the amber portfolio illustration and the application-status distribution, using actual API counts.
Signature: amber connection mark and the segmented recruitment progress bar.

The supplied dashboard screenshot defines the dark translucent surfaces, asymmetrical dashboard, and quiet navigation. It is a reference, not a copied interface. The navigation is wider for readable labels and access on small screens. One warm accent is used for focus/selection; the hero alone has richer materials. Status colors retain semantic meaning. Spacing uses a 4px base; figures have tabular numerals, copy is concise, controls have keyboard focus, and motion is limited to feedback and a short entrance. Reduced-motion preferences are respected. The dashboard never supplies invented statistics when the API fails.

Design approach adapted from [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop), CC BY 4.0. The skill was read and applied as design guidance; no external plugin or script was installed or executed.

## Batch 6 refinements

Screen-only visual tokens, restrained glass highlights, transparent panels and a richer landing-page network illustration. Route entrances, dialog/drawer transitions and status bars use short CSS animations instead of layering additional motion libraries. Reduced-motion preferences disable these animations. Skeleton shapes are decorative, with screen-reader loading announcements, and never represent invented metrics. Mobile navigation uses a native modal; desktop labels remain visible. The CV print template is preserved.

## Landing public redesign

The landing uses the existing graphite and amber palette with a locally hosted Outfit variable font, centered editorial hero, and a generated editorial career-center photograph (illustrative, not actual Hubin users). Feature previews describe existing capabilities without fabricated records or counts. Audience switching keeps the original login and alumni registration routes. GSAP provides a scoped intro, one-time scroll reveals, desktop image parallax and a scrubbed closing statement; reduced motion disables these effects, and navigation reverts the GSAP context. All new CSS is scoped to the public home.
