# Case study images

Add files under `public/work/<project-id>/`. Each placeholder in the markdown shows the exact path.

## Slot types

| Class | Use | Suggested export |
|-------|-----|------------------|
| Hero (`cover` + `case-figure--hero`) | Top of page, cinematic | 2400×1030 or 16∶9 WebP |
| Wide (`case-figure--wide`) | Flows, dashboards | 1920×820 WebP |
| Gallery (`case-gallery`) | Side-by-side comparisons | 1200×900 each |
| Portrait (`case-figure--portrait`) | Mobile screens | 780×1380 (9∶16) |
| Trio (`case-gallery--trio`) | Process / wireframe strip | 900×675 each |

## Replace a placeholder

Swap the `<div class="case-figure__slot">…</div>` block for:

```html
<img src="/work/type-b-digital/hero.webp" alt="Describe the screen" class="case-figure__img" />
```

## Type B Digital (`type-b-digital/`)

- `hero.webp` — page cover (also set in frontmatter)
- `context-research.webp`, `context-audit.webp`
- `flows.webp`, `system.webp`
- `process-wire-1.webp`, `process-wire-2.webp`, `process-proto.webp`
- `screen-dashboard.webp`, `screen-detail.webp`, `screen-report.webp`
- `screen-mobile-1.webp`, `screen-mobile-2.webp`, `motion-demo.webp`

## InvoGuide (`invoguide/`)

- `hero.webp`, `context-map.webp`, `context-competitive.webp`
- `onboarding.webp`, `system.webp`
- `process-sketch.webp`, `process-wire.webp`, `process-test.webp`
- `screen-invoice.webp`, `screen-clients.webp`, `screen-payments.webp`
- `screen-mobile-1.webp`, `screen-mobile-2.webp`, `marketing-landing.webp`

## MacroActive (`macroactive/`)

- `hero.webp`, `context-data.webp`, `research.webp`, `strategy-map.webp`
- `system.webp`, `process-audit.webp`, `process-proto.webp`, `process-test.webp`
- `screen-subscribe.webp`, `screen-tracking.webp`, `screen-cycle.webp`
- `screen-mobile-1.webp`, `screen-mobile-2.webp`, `screen-desktop.webp`

## Digital Yogin (`digital-yogin/`)

- `hero.webp`, `context-journey.webp`, `context-content.webp`
- `journey-map.webp`, `moodboard.webp`, `wireframes.webp`
- `process-flow.webp`, `process-test.webp`
- `screen-home.webp`, `screen-journey.webp`, `screen-resources.webp`
- `screen-mobile-1.webp`, `screen-mobile-2.webp`, `screen-safety.webp`
