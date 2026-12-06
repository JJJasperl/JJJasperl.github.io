# Design System

## 1. Visual direction

The site uses a **Living Landscape Index** language: one author-derived watercolor landscape, a compact information rail, open editorial spacing, concise records, and a small amount of ambient movement. It should feel personal, warm, technically literate, and playful without becoming a product landing page.

The visual system remains quiet, but the page is no longer work-first. Projects, places, interests, and practices share the same hierarchy. Distinction comes from illustrated memories derived from Jasper's photographs, asymmetric composition, type scale, and the contrast between spacious media and dense indexes.

Project discovery behaves like a small interactive exhibition rather than a uniform catalogue: imagery leads, the active work gains emphasis, and text and explicit navigation remain stable. Interaction should clarify what can be explored without turning the site into an effects showcase.

Design dials for the homepage:

- Design variance: 8/10
- Motion intensity: 7/10
- Visual density: 4/10

## 2. Design tokens

The canonical implementation lives in `tailwind.config.mjs`.

### Color

| Token | Value | Role |
|---|---:|---|
| `paper` | `#f2ece2` | Warm cream light background |
| `ink` | `#242720` | Light-theme text and strong rules |
| `night` | `#171a18` | Dark background |
| `cloud` | `#f4eee3` | Dark-theme text |
| `mist` | `#ddd6c8` | Quiet media and honest empty states |
| `accent` | `#bd6544` | Terracotta focus and interaction |
| `surface` | `#fffaf1` | Warm elevated content surface |
| `slate` | `#3b4658` | Deep blue-grey feature surface |
| `sage` | `#788278` | Muted supporting accent |

Use the accent sparingly. It marks focus, active navigation, selection, and one important interaction per view. Do not introduce a competing accent without updating this document.

### Typography

- Primary sans: self-hosted Archivo Variable with system fallbacks.
- Data and compact metadata: the system monospace stack.
- Display type stays below `6rem`, uses tracking no tighter than `-0.04em`, and relies on weight and scale rather than decorative italics.
- Body copy stays around `1rem-1.125rem`, line-height `1.6-1.75`, and a readable maximum measure.
- Monospace is reserved for dates, measurements, statuses, and compact navigation data.

Typography creates hierarchy before borders or containers are added.

## 3. Layout and spacing

- Main content width: `max-w-7xl`.
- Page gutters: `1.25rem` on mobile and `2rem` from small screens upward.
- The homepage opens with an editorial split between a large landscape window and a compact index rail.
- Multi-column sections collapse to a strict single reading column below `768px`.
- Sections use distinct layout families rather than repeating cards or alternating image-text rows.
- Use generous separation between major subjects and tighter spacing inside a record.

## 4. Shape, borders, and depth

- The portrait, map, and major information surfaces may use a confident `rounded-3xl` radius.
- Fine rules separate real records. Avoid wrapping every section in a card.
- Empty states are flat, clearly labeled surfaces. They never imitate screenshots, maps, or data.
- Use warm tinted shadows only to separate the primary photographic composition from the cream canvas.
- Avoid obvious glass effects, thick neutral shadows, decorative outlines, and deeply nested containers.

## 5. Homepage patterns

### Landscape Index hero

- An author-approved landscape illustration derived from Jasper's own photograph leads the first viewport; personal portraits are not required.
- The text stack contains Jasper's name and one short description.
- A compact index links to Projects, Places, Interests, and Practices.
- Index hover and focus states can select a corresponding landscape and subtle palette wash without moving the layout.

### Projects

- Project entries prioritize title, concise summary, status, and one verified area of focus.
- Draft covers are rendered as explicit media-pending states instead of decorative SVG substitutes.
- Repository links are optional because private projects may still have public case studies.
- Project detail pages are one-minute case notes: one evidence image, three short narrative sections, and a persistent overview with the primary external link.
- Desktop detail pages keep the overview in a quiet sticky side surface; mobile places it inline below the title and summary.
- Metrics strips and multi-image galleries are not part of the default detail template. Additional evidence belongs in the repository unless a future project genuinely needs a longer story.

### Places

- Places eventually use real travel photographs, a location, a year, and a short caption.
- Never show real-time location or infer a place from image metadata.
- The homepage retains its lightweight dotted atlas; its link and the main navigation open `/places/`.
- The Places page uses a fixed Google street map without a map-type selector. Keep the Google basemap light in both site themes to preserve the approved cartography; surrounding controls follow the site theme.
- Center the Places heading and map in a `max-w-5xl` column. On tablet and desktop, aim for a 4:3 map canvas within viewport-based height limits of 62–67svh and absolute limits of 24–48rem. Keep a single toolbar above the map. Use the standard arrow cursor over the basemap, including while dragging. Desktop wheel zoom follows scroll distance and eases continuously around the pointer. Embedded touch interaction keeps two-finger gestures so visitors can scroll the page.
- Full-screen mode fills the browser viewport, preserves the map instance, locks background scrolling, and exits with Escape or its visible button. When a photo viewer is open, fit its travel area to the new viewport.
- Preserve provider attribution and accessible keyboard controls. Do not hide legal notices or internal Google elements with CSS.
- Cluster photo pins by screen distance. Show one representative cover with a small count while clustered, then reveal individual photos as space opens up. Keep the chosen cover stable for the same group.
- Open the displayed photo's album directly from a photo pin, including a clustered cover. Move and zoom together in a short, interruptible transition that fits the trip beside or above the viewer. Leave room around the pins and move directly to the final view for reduced motion. For mixed clusters, make zooming in available from the album.
- Use a fixed viewer along the right edge of wide maps or along the bottom of narrow maps. Center the full photo at its original ratio and keep the filmstrip and its arrows in place when the photo changes. Highlight the current photo on the map, including at shared coordinates. Pan when the marker would otherwise be hidden. Refit the trip if the previous and current stops cannot fit at the current zoom. Show reflections only for photos whose place has one.
- The local preview uses capture coordinates for selected geotagged photos. When viewing a photo without GPS at a known destination, use the destination pin and label its position approximate. Keep preview data and photos out of production builds. Use stripped copies by default and serve an unchanged original locally when Jasper requests it.
- Until public locations are approved, only explicitly labeled sample locations may appear on the preview. Do not invent personal memories or photographs.

### Interests and practices

- Interests are selective and optional. A missing music list disappears cleanly.
- Practices favor structured records such as topics, routines, distances, and verified personal records.
- Do not invent preferences, listening history, training numbers, or progress indicators.

## 6. Motion and interaction

- Use low-density, palette-derived particles as the only perpetual ambient layer on the homepage.
- Use restrained portrait parallax tied to native scroll position; never replace or hijack scrolling.
- Do not add cursor replacements, generic promotional carousels, or competing perpetual animations. The homepage project exhibition may use one slow, manually draggable horizontal loop because it creates a distinct section rhythm; it must stop on hover, focus, touch interaction, and reduced-motion preference.
- Animate only transform and opacity when motion is necessary.
- Nonessential motion is disabled under `prefers-reduced-motion`.

## 7. Responsive behavior

- The first viewport must remain legible without horizontal overflow.
- Landscape crops keep their focal point legible across mobile, tablet, and desktop.
- Index rows retain at least 44px touch targets and never depend on hover.
- Project metadata and external links remain understandable on narrow screens.

## 8. Accessibility

- Maintain WCAG AA contrast in both themes.
- Use semantic landmarks, ordered headings, and descriptive links.
- Provide a visible focus treatment distinct from hover.
- Personal and project imagery uses meaningful alt text when it conveys information.
- Theme controls expose an accurate name and visible state.
- Never use accent color as the only indication of selection or status.

## 9. Content and privacy

- The public site does not host Jasper's resume. LinkedIn carries professional history.
- Private repositories may be described only at an author-approved level of abstraction.
- Travel data is historical and intentionally selected, never live.
- Music and training modules render only supplied public entries.
- Every project claim, metric, image, link, place, and personal datum must be real.

## 10. Anti-patterns

Do not introduce:

- Recruiting language, resume CTAs, or fake availability status.
- Timeline structures that imply frequent publishing.
- Equal card grids used only to fill space.
- Fake maps, fake screenshots, invented metrics, or generated personal memories.
- Gradient text, neon particles, heavyweight 3D scenes, obvious paper textures, or excessive reveal animation.
- Decorative section numbers, status dots, scroll prompts, or poetic micro-labels.
- Multiple accent colors, unrelated typefaces, or inconsistent radius systems.

## 11. Pre-delivery checklist

- The first screen reads as a personal index rather than a recruiting portfolio.
- The page remains credible when Places, Interests, or Practices have no entries.
- Light and dark themes have equivalent hierarchy and contrast.
- Mobile, tablet, and desktop layouts have been visually checked.
- Focus, hover, empty, missing-link, long-title, and overflow states have been checked.
- All visible copy is concise, grammatical, and free of invented facts.
- Published media and personal data have explicit author approval.
