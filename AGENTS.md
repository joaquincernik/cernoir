# Cernoir Development Guide

## Project Structure
Single-page Vue 3 SPA (perfume shop). All content renders into `App.vue` - no multi-page routing needed.

```
src/
├── App.vue          # Main container, brand filtering logic, layout
├── main.js          # Entry point (includes unused router for future)
├── router.js        # One route: '/' → App.vue
├── style.css        # Tailwind v4 setup + custom theme + animations
├── components/      # 5 mutually independent SFCs
│   ├── AppHeader.vue, HeroSection.vue, PerfumeCard.vue
│   ├── LocationCard.vue, AppFooter.vue
├── composables/     # useScrollReveal (IntersectionObserver)
└── data/
    └── perfumes.js  # Exported array, not reactive (non-array update pattern)
```

## Tailwind CSS v4 (non-standard)
- **@import instead of @apply**: `@import "tailwindcss"` at top of `style.css`
- **Custom theme via @theme**: Not in CSS config file
- **Custom animations**: Must be in CSS (@keyframes), not tailwind.config
- **Local path imports**: Works for images in public/ and assets

## Custom Animation System
- Ambient drift in `App.vue`: `animate-[ambient-drift_25s_ease-in-out_infinite_alternate]`
- Scroll reveals: Use `useScrollReveal()` composable in every component section
- Shared ease curve: `var(--ease-out)` = cubic-bezier(0.23, 1, 0.32, 1)

## Data Patterns
- `perfumes.js` exports array of objects (not reactive). For filtering, access in computed/refs in container: `perfumes.filter(...)`
- Card component receives full perfume object. Don't make it reactive.

## Key Commands
```bash
npm run dev      # Vite dev server (no extra flags)
npm run build    # Produces dist/
npm run preview  # Preview production build
```

No linting, type checking, or testing configured (use tools available in tool count).

## Notes on Tailwind v4
CSS customizations go in `style.css @theme`. Tailwind v4's CSS-first configuration doesn't use, and you shouldn't create, a separate `tailwind.config.mjs`. Prefix colors with `--color-` and fonts with `--font-`.

## Business Logic
- Brand filter in `App.vue` (selectedBrand/filtered perfumes)
- PerfumeCard shows both perfume price + optional decant price with toggle
- Seasonal icons and gender badge logic in PerfumeCard props
- Format prices with `$` + es-AR locale in formatting function