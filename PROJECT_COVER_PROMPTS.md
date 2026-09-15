# Project cover prompts

These prompts are for the project cards on the homepage and Projects index. They intentionally describe the project through a single visual metaphor instead of reproducing a UI screenshot. Real screenshots and diagrams remain inside each project detail page.

Generated WebP assets are stored in `public/images/projects/covers/`. The existing homepage watercolors and the first Lumen cover were used as the consistency anchors for the set.

## Active bright product direction

This direction supersedes the older watercolor prompts below for Computational Photography, RunLink, and MealMate. These three covers should feel like optimistic product invitations rather than dark engineering diagrams. Lumen and Build Your Own World keep their current darker technical scenes.

### Computational Photography, active prompt

```text
Create a warm, simplified 3:2 editorial 3D animation still that explains a Gaussian stack through one apple-orange hybrid. Place one matte hybrid fruit in front, with its apple-red left side and orange right side joined by a broad, soft multiresolution blend. Repeat the same image across four thin, semi-opaque frosted planes behind it, progressing from clear to increasingly soft and low-frequency. Use rounded geometry, restrained hand-painted gradients, subtle print grain, diffuse daylight, muted oxblood, warm tangerine, pearl gray, and warm ivory. Keep it approachable and quietly technical. No faces, text, labels, arrows, charts, logos, extra props, wet shine, hyper-detailed peel, photographic skin texture, hard central seam, or uncanny realism.
```

### RunLink, active prompt

```text
Create a restrained 3:2 editorial cover for a social product that helps people find compatible running partners. Show four simplified adult runners moving together along a geometric waterfront park. Build the people from rounded volumes with faceless heads, solid-color clothing, minimal hair shapes, and no exaggerated expressions; use spacing and shared rhythm to communicate companionship. Use matte geometric 3D illustration, soft morning light, warm ivory, muted sky blue, terracotta, sage, butter yellow, and restrained navy. No animated-film rendering, big eyes, forced smiles, phone UI, dating hearts, race branding, text, logos, or dark background.
```

### MealMate, active prompt

```text
Create a calm 3:2 editorial cover for a meal-planning app. Place one phone with exactly three image-only meal cards at the center, surrounded by three achievable dishes and familiar groceries connected by one restrained luminous line. Keep a single simplified faceless home cook small and secondary behind the island. Use geometric modernist 3D forms, matte ceramic, pale wood, warm ivory, tomato coral, basil green, pale blue, and butter yellow. No animated-film character, big eyes, detailed hair, readable text, logos, chat bubbles, robots, dark background, stressful clutter, or luxury restaurant styling.
```

## Archived watercolor direction

## Shared source-selection prompt

Use this before generating a cover from a new project repository:

```text
Review the supplied README, public code tree, screenshots, diagrams, and result images. Return:
1. The project's central problem in one plain-English sentence.
2. Three visual ideas that would still communicate the project without logos or interface text.
3. The strongest one or two source images to use as factual reference, with a short reason for each.
4. Any visual claim that would be misleading and must be avoided.
5. A final image-generation prompt using the shared watercolor direction below.

Do not summarize the README section by section. Prefer a concrete mechanism, transformation, or human action that distinguishes this project from a generic software product.
```

## Shared visual direction

Use the existing homepage watercolor landscapes as style references.

```text
Use case: stylized-concept
Asset type: project index cover, landscape 3:2
Style/medium: restrained watercolor and opaque gouache on a warm cream field, broad hand-painted shapes, soft pigment blooms, feathered unfinished edges, no visible paper grain
Composition: one decisive subject occupying roughly two thirds of the frame, generous quiet space, readable when cropped into a tall project card
Lighting/mood: calm, curious, technically literate
Color palette: blue-grey, muted sage, charcoal, warm cream, with one restrained terracotta accent
Constraints: no text, no logos, no watermarks, no fake interface, no decorative code, no photorealism, no neon, no glossy 3D rendering
```

## Lumen

```text
Use case: stylized-concept
Asset type: project index cover, landscape 3:2
Primary request: create a watercolor interpretation of a small white rabbit sculpture inside a dark architectural light chamber, where soft red light arrives from one side and cool blue indirect light pools beneath and behind the sculpture
Subject: the rabbit, the room planes, and the visible movement of indirect light; faint card-like planes may orbit the sculpture as a secondary technical motif
Style/medium: match the supplied homepage watercolor references, with broad gouache geometry and feathered edges on warm cream
Composition: asymmetrical, rabbit below center, large quiet dark field around it, strong silhouette when vertically cropped
Constraints: communicate light transport rather than a fantasy animal scene; no Unreal Engine branding, no text, no code, no photorealistic renderer window
```

Suggested factual references: the animated Cornell-box result and the surface-card visualization.

## Computational Photography

```text
Use case: stylized-concept
Asset type: project index cover, landscape 3:2
Primary request: create a watercolor image in which three slightly misregistered color layers converge into one restored portrait, then dissolve at the edge into a stitched landscape and a few frequency-like bands
Subject: alignment, transformation, and reconstruction across one continuous image; the image should feel like several photographic methods sharing one canvas
Style/medium: match the supplied homepage watercolor references, using translucent cyan, muted red, charcoal, sage, and cream washes
Composition: the aligned image is the focal point, with the other experiments appearing as sparse peripheral fragments rather than a collage
Constraints: no identifiable modern face, no camera icon, no software interface, no text, no pixel-art effect, no generic AI brain imagery
```

Suggested factual references: the restored Prokudin-Gorskii portrait, the Griffith Observatory panorama, and the diffusion hybrid image.

## RunLink

```text
Use case: stylized-concept
Asset type: project index cover, landscape 3:2
Primary request: paint two small runners moving on separate curved paths that gradually converge into one shared route, with a few restrained map-like lines suggesting pace, time, and meeting points
Subject: compatible movement and coordination, not athletic competition
Style/medium: match the supplied homepage watercolor references, with misty blue-grey ground, charcoal figures, muted sage route lines, and one terracotta meeting point
Composition: wide open landscape, runners separated on the left and moving together toward the right, enough negative space for tall-card cropping
Constraints: no app screens, no logos, no race bibs, no medals, no photorealism, no location pins covering the image
```

Suggested factual reference: the course poster, especially the matching, invitation, and scheduled-run phone flows.

## MealMate

```text
Use case: stylized-concept
Asset type: project index cover, landscape 3:2
Primary request: create a watercolor still life where a loosely painted bowl and a few ingredients become three distinct recipe compositions, then a branching line connects selected ingredients to a simple shopping basket; the transformation should read from left to right without using words
Subject: a request becoming structured choices and an actionable cart through two coordinated agent roles
Style/medium: match the supplied homepage watercolor references, with cream, charcoal, muted blue, sage, and a restrained terracotta accent
Composition: one continuous workflow expressed through objects and lines, not separate UI panels; readable in a tall crop
Constraints: no robot mascots, no chat interface, no grocery-store logos, no text, no photorealistic food advertising, no generic glowing AI symbols
```

Suggested factual references: the MealMate workflow diagram, the recipe-selection screen, and the line-cook matching diagram.

## Build Your Own World

```text
Use case: stylized-concept
Asset type: responsive project index cover, landscape 3:2
Primary request: reinterpret a procedurally generated 2D world as an overhead watercolor labyrinth of irregular rooms connected by turning hallways, with one very small traveler and a warm lamp whose light fades naturally before reaching the walls
Subject: world generation, exploration, deterministic structure, and dynamic light
Style/medium: match the supplied homepage and project-cover references, using restrained watercolor and matte gouache on warm cream with softly feathered unfinished edges and minimal paper grain
Composition: the connected rooms form one readable silhouette occupying roughly two thirds of the frame; use a charcoal-blue void around the floor plan and one restrained terracotta-gold light; keep the labyrinth readable in wide and tall card crops
Constraints: no text, no logos, no UI, no code, no literal pixel-art rendering, no fantasy castle, no photorealism, no neon, no glossy 3D
```

Suggested factual references: the saved generated-world screenshot and the dynamic-lighting recording migrated from the previous site.
