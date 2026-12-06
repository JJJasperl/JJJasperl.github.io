# JJJasperl.github.io

Jasper's personal portfolio, built with Astro, TypeScript, React islands, Tailwind CSS, and MDX content collections.

## Local development

```sh
npm ci
npm run dev
```

Run validation before publishing:

```sh
npm run check
npm run build
```

The production site is statically generated and deployed to GitHub Pages through `.github/workflows/deploy.yml`.

## Places preview

Set `PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local` using `.env.example` as a template. The interactive map is at `/places/`.

Local travel records live in `.places-preview/places.json`. The referenced WebP and JPEG files live next to it. Review sheets belong in `.places-preview/review/`, and superseded files belong in `.places-preview/archive/`. Git ignores this entire folder, and the production build uses sample locations.

Product and interface decisions are documented in `PRODUCT.md` and `DESIGN.md`.
