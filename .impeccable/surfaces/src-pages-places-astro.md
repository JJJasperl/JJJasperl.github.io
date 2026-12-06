---
version: 1
slug: "src-pages-places-astro"
primary_target: "src/pages/places.astro"
related_targets: ["src/components/places/PlacesMap.tsx","src/styles/global.css"]
---

Mode: Experience with Operate support.

Audience and job: Friends and curious visitors can explore travel photographs and place records through a geographic canvas that expands for closer inspection.

Content and proof: The local preview uses Jasper's selected travel photographs and location records. The production build shows four explicitly labeled sample locations in Tokyo: Sensō-ji, Tokyo Tower, Meiji Jingū, and Shibuya Crossing.

Direction: Follow the user-selected clear Google street-map reference inside the established Living Landscape Index system. A compact heading leads directly to one broad map, with one toolbar and a quiet sample caption. Archivo, warm paper, terracotta markers, rounded framing, and theme-aware surrounding controls inherit the site identity. The Google basemap remains light in both site themes; the page does not introduce a replacement global visual world.

Interaction: Regional shortcuts frame the map. The Google street map supports desktop wheel zoom around the pointer and cooperative two-finger gestures on embedded touch layouts. Nearby pins cluster by screen distance, using a representative cover for travel photos. Selecting a photo opens its trip album and fits the trip into the exposed map area. Stable filmstrip controls cycle through the full images and highlight the selected photo on the map.

Full-screen behavior: Expand the existing map to the browser viewport and refit an open trip album to the new space. Keep the toolbar, caption, and provider attribution visible, lock background scrolling, retain keyboard focus inside the expanded surface, and support Escape and a visible exit button. Restore focus to the expand control on exit.

Responsive and accessible behavior: Let toolbar groups wrap on narrow screens, preserve 44px control targets and visible focus, keep native map keyboard support, and avoid covering provider attribution. The expanded map uses the remaining viewport height between its toolbar and caption. Site navigation remains the route into and out of the embedded experience.

Unavailable states: Show an honest message while connecting or when configuration, authentication, network, or allowance issues prevent the map from loading. Disable map-dependent controls until ready and provide a reload action after errors. Do not substitute a fabricated map or imply that samples are personal content.

Scope and unresolved content: The homepage keeps its lightweight dotted atlas and links to this route. Keep local photos and records in the ignored preview directory. The selected originals and precise locations stay local until Jasper approves them for publication.
