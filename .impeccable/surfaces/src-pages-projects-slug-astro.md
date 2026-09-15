---
version: 1
slug: "src-pages-projects-slug-astro"
primary_target: "src/pages/projects/[...slug].astro"
related_targets: ["src/content.config.ts","src/styles/global.css"]
---

Mode: Experience with Read support.

Audience and job: Engineers and creative collaborators should understand what each project attempted, what constrained it, how the team or individual made technical decisions, what Jasper contributed, and what evidence supports the result. The page should feel like an editorial project story, not a duplicated README or recruiting case-study template.

Content and proof: Project facts come from the public repository, README, code structure, project website, and public Git history. Team projects use contribution language instead of partner names. Each page selects one public image as evidence and links outward for deeper technical material.

Direction: Continue the site's warm cream, ink, and restrained terracotta palette. Use a controlled typographic opening, one contained hero artifact, a narrow reading column, and a quiet sticky overview containing status, contribution, focus, and the primary external action. Rounded frames and warm tinted shadows connect project material to the editorial world without making technical screenshots look decorative or fabricated.

Interaction: Navigation and repository/demo links are explicit text links with visible keyboard focus. Images are static evidence rather than a carousel. No interaction may be required to reveal the project story. Motion stays limited to existing site transitions and respects reduced-motion preferences.

Responsive behavior: On small screens, the overview moves below the summary and loses sticky positioning. Prose remains single-column, the one project image uses object-contain, and navigation and links retain usable touch targets.

Collection behavior: Only listed, author-approved projects receive statically exported routes. Draft or deliberately hidden entries may remain in the content collection but are not discoverable or published. Every published project uses three concise sections: The project, My contribution, and What stayed with me.

Constraints: Website copy is English-only. Do not expose private course code, company information, private data, or partner names without approval. Avoid unverifiable claims, invented metrics, decorative dashboard UI, excessive motion, generic gradients, and README-length repetition. Light and dark themes must preserve hierarchy and readable contrast.

Unresolved content: Jasper should confirm contribution wording for collaborative work, publication permission for future slides/posters/recordings, and whether private CS 186 or CS 61B BYOW material can be abstracted for a later project page. AI-generated browsing covers remain a separate art-direction decision.
