---
version: 1
slug: "src-pages-projects-index-astro"
primary_target: "src/pages/projects/index.astro"
related_targets: ["src/components/projects/ProjectFocusGallery.tsx", "src/layouts/BaseLayout.astro", "src/styles/global.css"]
---

Mode: Experience with Read support.

Audience and job: Engineers and creative collaborators should be able to scan a small set of selected builds visually, understand each project's focus and summary, and open the project that interests them without the page reading like a resume or recruiting portfolio.

Content and proof: All listed projects come from the project content collection and use their supplied title, summary, cover, cover alt text, and first publishable focus tag. Fallback labels and generated alt-text defaults are implementation safeguards, not approved final content.

Direction: Treat the index as a small editorial exhibition rather than an equal card grid. On wide screens, establish one large anchor work, stack smaller supporting works beside it, and allow a wide project to reset the rhythm. Real project imagery carries the first read; warm cream surfaces, fine rules, rounded framing, restrained shadows, and concise metadata keep the gallery connected to the site's watercolor editorial world.

Interaction: Each gallery piece is one clear link to its project. Pointer and keyboard focus may give the active piece a very small lift and may mildly reduce only the imagery of neighboring pieces through opacity, saturation, and soft blur. Titles, summaries, focus labels, and navigation cues stay legible and stable. The effect is contextual emphasis, not a modal state, filter, carousel, or prerequisite for understanding the collection.

Responsive behavior: Below the large-screen gallery breakpoint, remove all spanning and row relationships and use a strict single-column stack in source order. Every project keeps its image, focus, title, summary, and full-card link. Mobile does not inherit hover-dependent de-emphasis or compressed desktop proportions.

Collection behavior: Keep the current small collection inside one gallery. Express emphasis through image scale, card span, and information density rather than separating less-developed work into an archive. Introduce filtering or an archive only when the collection is large enough to create a real browsing problem.

Constraints: Light and dark themes must preserve the same hierarchy; focus states remain visible; meaningful covers use supplied alt text; motion respects reduced-motion preferences; project detail-page visual design is outside this surface and must not be inferred from the index.

Unresolved content: Final project media, summaries, contribution notes, and focus labels remain content decisions. Do not treat fallback copy as approved narrative or extend unverified claims into the gallery.
