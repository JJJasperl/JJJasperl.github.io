# Interaction Backlog

This file keeps interaction ideas that may be useful later. Review it before starting a new visual module, then choose only the interaction that helps that module communicate. It is a backlog, not a checklist to install every effect.

## Working rules

- Give each route one signature interaction. Supporting motion should stay quiet.
- Keep meaningful content visible before JavaScript loads.
- Respect `prefers-reduced-motion` and preserve keyboard and touch access.
- Prefer the existing `motion/react` dependency for UI state, hover, focus, and shared-layout transitions.
- Add Anime.js only when SVG paths, draggable physics, timelines, or scroll synchronization materially exceed what Motion already handles.
- Treat React Bits and Transitions.dev as pattern references. Adapt their interaction logic to the site's tokens instead of importing their default visual styling.
- Do not add another perpetual background animation beyond the homepage particle field.

## Project interactions

| Project | Candidate interaction | What it communicates | Likely implementation | Status |
|---|---|---|---|---|
| Lumen | Technical field reveals the real renderer under the pointer | The relationship between scene representation and rendered light | Motion values plus CSS mask or clip path | Prototype in review |
| Lumen | Real render, SDF, and surface-cache evidence arranged as an editorial poster | The project is an engineering investigation, not a decorative illustration | Static responsive composition with restrained hover emphasis | Prototype in review |
| Computational Photography | RGB channel registration moves from misalignment into alignment | How multiple source channels become one image | Motion drag or pointer scrub | Saved |
| Computational Photography | Before-and-after comparison slider | The visible result of an imaging operation | Accessible range input with layered real images | Saved |
| RunLink | Two route lines travel toward a shared meeting point | Matching people through pace, place, and availability | Anime.js SVG motion path if the route becomes complex | Saved |
| MealMate | Ingredients progress through recipe, substitution, and basket states | The agent workflow and handoffs | Motion layout transitions between real interface states | Saved |
| Build Your Own World | A light radius follows the pointer across a real tile map | Exploration, visibility, and distance-aware lighting | Motion values plus CSS mask | Saved |

## Site-wide and Places ideas

| Area | Candidate interaction | Source or reference | Status |
|---|---|---|---|
| Project card to detail page | The selected image expands into the detail hero | Transitions.dev page side-by-side and image-open patterns; native View Transitions where practical | Saved |
| Project gallery | Pixel or mask transition from concept cover to real evidence | React Bits Pixel Transition | Saved |
| Places gallery | Irregular travel-photo wall with lightweight reveal | React Bits Masonry | Saved |
| Places exploration | A short pointer image trail using Jasper's approved photographs | React Bits Image Trail | Saved, use once and keep density low |
| Places map | Route or location paths draw into view | Anime.js SVG line drawing and motion paths | Saved |
| Long-form case study | One pinned sequence for architecture stages | React Bits Scroll Stack or a small Motion implementation | Saved, only if the narrative needs it |
| Text and navigation | Short blur cross-fades for state changes | Transitions.dev text-state swap | Saved |
| Page navigation | Shared-image transition between listing and detail | Transitions.dev page transition patterns | Saved |

## References

- Anime.js: https://animejs.com/
- React Bits: https://reactbits.dev/
- Transitions.dev: https://transitions.dev/

## Decisions to revisit

- Choose the Lumen cover direction before redesigning the remaining four project covers.
- Decide whether the chosen project interaction belongs only on the index card or also becomes the detail-page hero.
- Revisit Anime.js only after a concrete SVG path or draggable interaction has been selected. Avoid adding it only for basic fades or hover motion.
