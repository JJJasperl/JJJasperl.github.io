---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/home/IndexHero.astro", "src/components/projects/HomeProjectStage.tsx", "src/components/home/TravelMap.tsx", "src/layouts/BaseLayout.astro", "src/styles/global.css"]
---

Mode: Experience with Read support.

Audience and job: Engineers, creative collaborators, friends, and curious visitors should meet Jasper as a person and explore selected public parts of his work and life without encountering a recruiting funnel.

Content and proof: An author-approved landscape illustration, project collection entries, author-selected travel records, optional interests, and structured learning or training records. Project titles, summaries, covers, and alt text come from the content collection; implementation fallbacks are safeguards, not approved final copy. Private or missing material stays absent or uses an honest empty state.

Direction: An evergreen Personal Index. A spacious watercolor landscape sits beside a compact four-part index. The contrast between open media and dense navigation is the memorable first moment. The page moves through Projects, Places, Interests, Practices, and About without relying on chronology. The Projects section changes rhythm through a horizontal moving exhibition rather than repeating the hero's split layout.

Projects interaction: Listed projects move slowly from right to left in one continuous, variable-width rail backed by a real horizontal scroll position. Hovering the exhibition or focusing any project pauses the rail. Mouse users may grab and drag the rail in either direction; releasing it leaves the rail paused until the pointer exits. Each project remains one clear link, and a drag gesture must suppress accidental navigation. Titles and focus labels stay visible; summaries may appear inside the paused image on hover or focus. Only the center rail group participates in keyboard navigation and the accessibility tree; the groups before and after it exist only for seamless looping.

Responsive and motion: Touch, coarse-pointer, and reduced-motion environments disable automatic travel and retain the same manually scrollable, snap-aligned rail. The project rail is the only content-level automatic motion and must remain slower and more restrained than a promotional ticker.

Constraints: English only, Astro-first with React limited to stateful media interactions, light and dark themes, keyboard access, low motion, no resume, no live location, no automatic music history, and no invented personal data.

Unresolved content: Travel photographs and captions, public interests, verified learning topics, training data, and final project media or copy still require Jasper's approval. Do not promote fallback labels or generated alt-text defaults into final content guidance.
