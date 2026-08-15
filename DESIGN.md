# Design System

## 1. Visual direction

The site uses a quiet editorial portfolio language: warm paper surfaces, near-black ink, restrained fluorescent accent, large tightly tracked headlines, and compact monospaced metadata. It should feel considered, direct, and technically literate.

The work is the visual focus. Navigation and framing elements stay minimal. Distinction comes from typography, rhythm, imagery, and precise interaction rather than ornamental cards or gradients.

## 2. Design tokens

The canonical implementation lives in `tailwind.config.mjs`.

### Color

| Token | Value | Role |
|---|---:|---|
| `paper` | `#f5f3ed` | Light background |
| `ink` | `#171715` | Light-theme text and strong borders |
| `night` | `#121210` | Dark background |
| `cloud` | `#f2f0e9` | Dark-theme text |
| `mist` | `#e8e5dc` | Quiet media and placeholder surface |
| `accent` | `#d9ff41` | High-signal interaction and selection color |

Use the accent sparingly for active navigation, links, focus, selection, and one or two important moments per view. Do not introduce competing accent colors without updating this document.

### Typography

- Primary sans: Inter, with system fallbacks.
- Display/metadata mono: DM Mono, with monospace fallbacks.
- Hero headings: large sans, medium weight, tight line-height around `0.98`, negative tracking.
- Section headings: restrained sans, medium weight, modest negative tracking.
- Metadata: DM Mono, small uppercase, generous letter spacing.
- Body copy: comfortable `1rem–1.125rem`, line-height around `1.7–1.8`, limited measure.

Typography should create hierarchy before color, borders, or containers are added.

## 3. Layout and spacing

- Main content width: `max-w-6xl`.
- Page gutters: `1.25rem` mobile, `2rem` from small screens upward.
- Use generous vertical separation between narrative sections.
- Align content to a consistent grid; asymmetry is welcome when it strengthens hierarchy.
- Prefer open sections separated by spacing or a single rule. Avoid placing every section inside a card.
- Project lists should read like an editorial index, not a dashboard grid.

## 4. Shape, borders, and depth

- Default radius is minimal: `rounded-sm` for media; pills are reserved for small tags and controls.
- Borders are fine, low-contrast rules using ink/cloud opacity.
- Avoid card nesting, floating glass panels, thick shadows, and decorative outlines.
- Depth should primarily come from imagery, spacing, and overlap—not box shadows.

## 5. Components

### Header

- Compact wordmark at left, short navigation at right.
- Single desktop line and uncomplicated mobile behavior.
- Active state uses the accent; hover does not shift layout.

### Hero

- Clear positioning statement, ideally no more than two lines on desktop.
- Supporting copy stays under roughly 25 words when possible.
- No decorative badge, fake status, scroll prompt, or generic CTA pair.

### Project index and cards

- Each entry must prioritize title, role/status, year, summary, and a strong image.
- Tags are secondary metadata, not decorative color chips.
- The whole structure should remain scannable without turning every entry into a floating panel.

### Case studies

- Lead with problem, role, and outcome.
- Use full-width media selectively to create rhythm.
- Metrics must be truthful and contextualized.
- Long-form text uses the `.prose-case` rhythm and limited line length.

## 6. Motion and interaction

- Motion is subtle by default and should communicate state, continuity, or spatial relationship.
- Small hover scale on project imagery is acceptable; avoid scaling text or moving layout.
- Use transforms and opacity for animation whenever possible.
- Complex scroll animation requires a clear narrative reason.
- Nonessential motion must be disabled or reduced under `prefers-reduced-motion`.
- Animations must not delay navigation or block input.

## 7. Responsive behavior

- Design mobile-first; do not merely shrink desktop composition.
- Headlines must preserve readable line breaks without overflow.
- Multi-column project rows collapse into a clear vertical reading order.
- Touch targets should be at least 44px when controls are icon-only or compact.
- Navigation, project metadata, and external links must remain understandable without hover.

## 8. Accessibility

- Maintain WCAG AA text contrast in both themes.
- Use semantic landmarks and heading order.
- Provide visible keyboard focus distinct from hover.
- Decorative images use empty alt text; project imagery needs useful alt text when it conveys information.
- Theme controls expose an accurate accessible name and state.
- Never rely on accent color alone to communicate status.

## 9. Anti-patterns

Do not introduce:

- Purple/blue AI gradients or gratuitous glassmorphism.
- Bento grids without content-driven justification.
- Large rounded cards wrapping every section.
- Card-inside-card layouts.
- Decorative emoji or hand-drawn icons in place of a coherent icon set.
- Fake product screenshots, fake logos, invented metrics, or placeholder testimonials.
- Excessive reveal animations, cursor effects, particle backgrounds, or scroll hijacking.
- Multiple unrelated typefaces, accent colors, or radius systems.
- Generic copy such as “crafting digital experiences” without evidence.

## 10. Pre-delivery checklist

- Content hierarchy is understandable without animation.
- The page has one clear primary focus.
- Typography, spacing, color, and shape follow this system.
- Light and dark themes have equivalent hierarchy and contrast.
- Mobile, tablet, and desktop layouts have been visually checked.
- Focus, hover, loading, empty, error, and overflow states have been considered where applicable.
- Motion is purposeful, performant, interruptible where interactive, and reduced-motion safe.
- Project claims, links, imagery, and metrics are real.

