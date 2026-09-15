# Personal Website — Agent Instructions

## Project

This is Jasper's personal portfolio website, built with Astro 5, React 19, TypeScript, and Tailwind CSS 3.

Before changing UI or content structure, read:

1. `PRODUCT.md` for the audience and product goals.
2. `DESIGN.md` for the visual system and interaction rules.
3. `INTERACTION_BACKLOG.md` before adding animation or interactive components, so saved ideas are considered without turning the site into an effects showcase.

## Design workflow

- For new pages, redesigns, or substantial UI work, use the project-local `taste-skill` to shape the visual direction and prevent generic AI-generated patterns.
- Before delivering UI changes, use the project-local `impeccable` skill to critique, audit, and polish the result.
- Treat `DESIGN.md` as the source of truth. Update it intentionally when introducing a new token, component pattern, or interaction rule.
- Preserve the site's quiet editorial character. Do not turn it into a generic SaaS landing page, bento dashboard, or effects showcase.
- Ask for or infer content hierarchy before adding decorative elements.

## Engineering constraints

- Prefer Astro components for static content and React only where client-side state is necessary.
- Keep the existing content-collection architecture for projects.
- Reuse Tailwind tokens from `tailwind.config.mjs`; avoid one-off color values and arbitrary radii.
- Avoid adding dependencies unless they materially improve the experience.
- Use semantic HTML, visible focus states, keyboard-accessible interactions, descriptive link text, and meaningful image alt text.
- Respect `prefers-reduced-motion` for nonessential animation.
- Preserve existing routes and content field names unless the task explicitly requires a migration.

## Visual verification

For interface changes:

- Verify the homepage, projects index, and at least one project detail page.
- Check mobile, tablet, and desktop layouts in a real browser.
- Check light and dark themes.
- Check long titles, missing optional links, and content overflow.
- Run `npm run check` and `npm run build` before handoff.
