# Portfolio Style Guide

## Design identity

The portfolio combines vintage comic-book storytelling with a dark metallic green and purple palette inspired by the live-action Green Goblin aesthetic. Create a distinctive, mature visual identity that feels like connected comic-book issues while keeping professional content clear and credible.

### Principles
- Storytelling supports the content hierarchy.
- Readability and accurate project information come first.
- Use expressive panels selectively and consistently.
- Prioritize evidence of work over decoration.
- Adapt panel order and composition responsively.
- Use original artwork; do not reproduce characters, logos, costumes or film stills.

## Colour palette

| Token | Name | Hex | Use |
|---|---|---|---|
| `--color-armour-green` | Armour Green | `#174D38` | Primary brand, panels and actions |
| `--color-goblin-purple` | Goblin Purple | `#302044` | Secondary panels and actions |
| `--color-goblin-gold` | Goblin Gold | `#C6A943` | Restrained highlights and emphasis |
| `--color-shadow-black` | Shadow Black | `#101714` | Text, outlines and dark surfaces |
| `--color-comic-ivory` | Comic Ivory | `#E9E5D9` | Reading surfaces |
| `--color-metallic-sage` | Metallic Sage | `#A9B9A8` | Muted detail on dark surfaces |

Use ivory for content-heavy areas, black for readable text and outlines, and gold sparingly. Check actual contrast and never communicate status by colour alone.

## Typography and layout

Use Bebas Neue for display titles, Anton for headings, Bangers for expressive callouts, Roboto for body text and Roboto Mono for technical labels. Keep body text highly readable and avoid placing it over busy textures.

Use a 12-column desktop, 8-column tablet and 4-column mobile grid. Use an 8px spacing rhythm with 4px micro-spacing, fluid sizing where appropriate, consistent black panel outlines and crisp offset shadows. Avoid horizontal scrolling and preserve reading order on small screens.

## Components and interaction

Panels, buttons and forms use consistent borders and clear labels. Provide default, hover, focus, active, disabled and (where relevant) loading, invalid and success states. Essential information must not depend on hover. Use semantic structure, visible keyboard focus, meaningful image alt text and labelled form errors. Meet WCAG 2.2 AA and respect `prefers-reduced-motion`.

Use CSS for layouts, panel shapes, textures and interaction states. Use image assets for original cover art, selected project screenshots and diagrams. Do not render text or navigation as images.

## Content and page guidance

The Home page acts as the portfolio cover. Project claims and career details must be accurate; work in progress must be labelled. The personal avatar is limited to The Origin Story and The Arsenal. Confirm purpose and hierarchy, compose panels, apply tokens, add meaningful imagery, define interactions and check accessibility and responsive behaviour for each page.

## CSS tokens

```css
:root {
  --color-armour-green: #174D38;
  --color-goblin-purple: #302044;
  --color-goblin-gold: #C6A943;
  --color-shadow-black: #101714;
  --color-comic-ivory: #E9E5D9;
  --color-metallic-sage: #A9B9A8;
  --font-display: "Bebas Neue", Impact, sans-serif;
  --font-heading: "Anton", Impact, sans-serif;
  --font-comic: "Bangers", "Arial Black", sans-serif;
  --font-body: "Roboto", Arial, sans-serif;
  --font-mono: "Roboto Mono", monospace;
  --content-max-width: 1440px;
  --border-strong: 3px solid var(--color-shadow-black);
  --border-standard: 2px solid var(--color-shadow-black);
}
```

## Quick checklist

- [ ] Consistent palette, typography and visual identity
- [ ] Clear panel reading order at desktop, tablet and mobile
- [ ] Accurate project content and meaningful imagery
- [ ] Accessible labels, contrast, keyboard focus and reduced motion
- [ ] No decorative effect obstructs content or usability
