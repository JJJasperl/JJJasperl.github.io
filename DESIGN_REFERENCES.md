# Design References

This file records approved visual directions and candidate components. It is a research note, not an implementation contract. `DESIGN.md` remains the source of truth and must be updated intentionally when a direction moves into production.

## Approved homepage direction

Working concept: **Living Landscape Index**.

- Keep the existing personal-index information architecture.
- Use a warmer cream canvas, but do not imitate paper, sketchbooks, or handmade stationery.
- Let watercolor memories derived from Jasper's landscape and travel photographs provide the main visual identity. A personal portrait is not required.
- Use restrained photo parallax to create depth while preserving native scrolling.
- Use a visible but restrained particle flow as atmosphere, not as the main subject.
- Particles must use colors derived from the page palette, remain visible but quiet on cream, and avoid neon glow or high-contrast starfield styling.
- All automatic motion must become static under `prefers-reduced-motion`.
- Mobile should use fewer particles and simpler or static photo positioning.

### Homepage scene system

- The hero uses five approved watercolor illustrations derived from Jasper's own photographs and optimized as WebP assets.
- The coast is the default scene. Projects uses the mountain-window scene, Places uses Yellowstone, Interests uses the snow forest and car, and Practices uses the mountain reflection.
- Desktop uses an editorial split: the illustration occupies the left field and the index has its own right rail instead of covering the artwork.
- Hover and keyboard focus use a Soft Ink Dissolve transition with a lightweight SVG mask, blur crossfade, and reduced-motion fallback.
- The personal portrait and earlier photographic sunset remain outside the active homepage direction.

## Candidate modules

### Primary candidates

1. [Magic UI Particles](https://magicui.design/docs/components/particles)
   - Candidate for the low-density background layer.
   - Adapt the source to Astro and the site theme instead of importing the demo styling unchanged.
   - Pause when the page is hidden, reduce density on mobile, and avoid React state for continuous pointer values.

2. [Motion](https://motion.dev/docs/react-scroll-animations)
   - Candidate for qzq-style photo parallax using scroll progress, transforms, and spring smoothing.
   - Keep every scroll animation inside a small React island and animate only transform and opacity.

3. [Aceternity Parallax Scroll](https://ui.aceternity.com/components/parallax-scroll)
   - Useful as reference for a travel or project photo grid.
   - Do not use it as the full homepage layout without simplifying its visual treatment.

4. [Aceternity Draggable Card](https://ui.aceternity.com/components/draggable-card)
   - Strong candidate for an optional desktop travel-photo interaction.
   - Provide a normal tap and open interaction on touch devices instead of relying on dragging.

5. [Aceternity Focus Cards](https://ui.aceternity.com/components/focus-cards)
   - Candidate for a small photo collection where one photograph receives focus.
   - Avoid blurring unrelated page content and provide the same information without hover.

6. [Cult UI Expandable Screen](https://www.cult-ui.com/docs/components/expandable-screen)
   - Candidate for opening a photograph or project preview into a larger detail view.
   - Validate keyboard focus, escape behavior, and route semantics before adoption.

7. [Aceternity Parallax Hero Images](https://ui.aceternity.com/components/parallax-hero-images)
   - Mouse-driven depth effect for a maximum of eight photographs.
   - Good prototype reference if the first screen later becomes a loose composition of landscape images.
   - The mobile fallback should become a static crop or small contact sheet.

8. [Aceternity Layout Grid](https://ui.aceternity.com/components/layout-grid)
   - Candidate for a compact gallery whose selected image expands inside the grid.
   - It can combine project and travel imagery without making every item a conventional card.

### Modules to avoid for this direction

- Hero Parallax product walls, because they read as a software landing page rather than a personal index.
- Wavy, aurora, meteor, beam, and star backgrounds, because they compete with the photographs and cream palette.
- Smooth cursor replacements and global cursor trails, because they reduce accessibility and add an unnecessary interaction layer.
- Multiple infinite animations in the same viewport. Particles should be the only perpetual background motion.
- Magic UI Lens and Aceternity Pixelated Canvas. The author reviewed these interactions and does not want them on the homepage.

### Texture direction

- Do not use an obvious paper, grain, fiber, notebook, or hand-drawn texture.
- If a texture layer is used, prefer an extremely subtle monochromatic noise overlay or no texture at all.
- Noise must be a fixed, pointer-inert layer and should disappear if it reduces photo clarity or mobile performance.

## Travel map research

Status: **first flat-map prototype implemented**.

The map should represent only manually selected historical places. It must never use live location, automatic geolocation, or image metadata.

### Candidate approaches

1. [Magic UI Dotted Map](https://magicui.design/docs/components/dotted-map)
   - Lightweight SVG world map with city markers, custom marker overlays, and optional pulse.
   - Easiest fit with the current Astro and React stack.
   - Visual language is graphic and minimal rather than cartoon-like, but colors and marker illustrations can be customized.
   - **Selected for the first implementation** after the preferred package failed compatibility testing.

2. [Aceternity World Map](https://ui.aceternity.com/components/world-map)
   - Dotted map with animated routes between coordinates.
   - Useful if travel routes become part of the story.
   - Default demo feels like a network visualization, so routes and glow would need substantial restyling.

3. [Magic UI Globe](https://magicui.design/docs/components/globe) and [Cobe](https://github.com/shuding/cobe)
   - Small, interactive WebGL globe with markers.
   - Better fit than a full Three.js globe when the goal is one playful object on the page.
   - Stylized rather than geographically detailed.

4. [react-globe.gl](https://github.com/vasturiano/react-globe.gl)
   - React wrapper for the user's saved [globe.gl](https://github.com/vasturiano/globe.gl) project.
   - Supports markers, arcs, polygons, custom textures, camera motion, and rich interaction.
   - Powerful and actively maintained, but pulls in Three.js and is heavier than the homepage currently needs.
   - It is not cartoon-like by default. A custom illustrated globe texture would be required.

5. [@keremmert/react-world-map](https://www.npmjs.com/package/@keremmert/react-world-map)
   - Customizable SVG map with country styling, city markers, zoom, pan, flat projections, and an orthographic globe mode.
   - The easiest option for a colorful illustrated atlas style because every country and marker can be art-directed.
   - Rejected for the current build: its bundled React internals fail under Astro + React 19 during hydration, even when isolated as a client-only island.

6. [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs)
   - Best option if the map eventually needs real street-level zoom, city exploration, and travel-story chapters.
   - Visual style can be changed through a MapLibre style document and edited with [Maputnik](https://maplibre.org/maputnik).
   - Requires a tile source and more engineering than an SVG overview map.

### Provisional recommendation

The first prototype now uses a flat SVG travel atlas rather than a full geographic map service:

- Use `dotted-map` for the base projection, with a custom warm palette, drag, restrained zoom, and local typed travel data.
- Apply a custom illustrated palette with simplified land shapes, soft ocean color, playful location pins, and small photo thumbnails.
- Clicking a city opens a selected photograph and a one-sentence memory.
- Country highlighting shows breadth, while city pins carry the actual stories.
- Keep all location data in a local typed content file so the renderer can later change from SVG to globe without rewriting the content.

If the rotating globe itself becomes a central interaction, test Cobe first. Move to `react-globe.gl` only when polygons, routes, 3D objects, or custom textures justify the additional weight.

## Decisions still needed

- Decide later whether Travel should become a separate index entry or remain part of Places.
- Decide whether travel photos feel better as draggable prints, a focus gallery, or a simple expandable contact sheet.
- Decide later whether the flat atlas needs illustrated country shapes or photo pins; a globe is not required.
- Supply the initial list of public cities and countries before any map data is published.
