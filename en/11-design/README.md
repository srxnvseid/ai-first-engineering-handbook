[Azərbaycanca](../../az/11-design/README.md) · **English** · [Русский](../../ru/11-design/README.md)

# Design: inspiration, components and 3D

> Sources and a method so that a site built with AI does not look like an "AI site".

**In this section:** [three.js: ready components](threejs-components.md)

## The method

```mermaid
flowchart LR
  A[Find 3 references] --> B[Write DESIGN.md] --> C[Build one screen] --> D[Compare screenshots] --> E[Other screens]
  D --> C
```

1. **References:** take 3 images from Mobbin, Landbook or Recent. For each write what you like: "spacing", "headline size".
2. **DESIGN.md:** colours, fonts, spacing, things to avoid. [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) has ready examples.
3. **One screen:** build and polish just one, not the whole site.
4. **Compare:** have the agent take a screenshot and list the differences.

### A starter DESIGN.md

```markdown
# Design
Feeling: a calm, well-lit salon. Not a tech startup.
Colours: background #FAF7F2, text #1F1B16, accent #B4532A (only for the main button). No gradients.
Type: headings "Fraunces" 600, text "Inter" 400/500. Sizes 14 / 16 / 20 / 28 / 44. Line length under 70 characters.
Space: steps of 8. Sections 96 on desktop, 56 on mobile. Corners 10. Borders instead of shadows.
Motion: 200 ms ease-out, only on things the user touches. Respect prefers-reduced-motion.
Never: purple gradients, three equal cards with icons, emoji as icons, centred paragraphs, fake reviews.
States: every screen has empty, loading, error and long-text versions. Azerbaijani words are long: test with real text.
```

## Inspiration sites

| Site | What you find | Price |
| --- | --- | --- |
| [Mobbin](https://mobbin.com) | Screens and flows of real apps, MCP | limited free; Pro $10/mo (yearly) |
| [Landbook](https://land-book.com) | Gallery of sites and sections | free + Pro |
| [Recent](https://recent.design) | Picked web, motion and logo work | free |
| [Dark Design](https://dark.design) | Dark websites | free |
| [Dribbble](https://dribbble.com) | Visual ideas (not always real products) | free |

## Ready components and tools

| Name | What it is | Note |
| --- | --- | --- |
| [shadcn/ui](https://ui.shadcn.com) | The base for React components; the code stays yours | free |
| [tweakcn](https://tweakcn.com) | Theme editor for shadcn | free |
| [React Bits](https://reactbits.dev) | 239 animated components | free + Pro; read the licence |
| [Aceternity UI](https://ui.aceternity.com) | 119+ moving blocks, Tailwind + Motion | free + paid templates |
| [Magic UI](https://magicui.design) | Landing page effects | open source |
| [lucide-animated](https://lucide-animated.com) | Animated icons | MIT |
| [LottieFiles](https://lottiefiles.com/free-animations) | Ready small animations | free + paid |
| [CodeFronts](https://codefronts.com) | CSS and Tailwind to copy | free |
| [unDraw](https://undraw.co) | Illustrations in your colour | free |
| [Ultramock](https://ultramock.io) | Device mockups | see site |
| [ForgeGUI](https://www.forgegui.com) | Game interface assets with AI | has a trial |
| [TinyPNG](https://tinypng.com) | Image compression | free limit |
| [JSON Crack](https://jsoncrack.com) | Shows JSON as a diagram | free |
| [websiteprompts.ai](https://websiteprompts.ai) | Ready prompts for websites | see site |

### Adding a component

```powershell
npx shadcn@latest init
```

```powershell
npx shadcn@latest add button dialog form
```

```powershell
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

## How to spot the "AI look"

- [ ] No purple-blue gradients and glow.
- [ ] No row of three identical cards with icons.
- [ ] The headline is concrete: what and for whom. Not "Transform your future".
- [ ] Images show the real product.
- [ ] Contrast at least 4.5:1, buttons at least 44 pixels.
- [ ] Everything can be reached by keyboard.

Skills: [impeccable, frontend-design, web-design-guidelines](../07-skills-and-workflows/README.md)

- ▶ [Build a Mindblowing 3D Portfolio Website // Three.js Beginner’s Tutorial](https://www.youtube.com/watch?v=Q7AOvWpIVHU) — Fireship, 15:38 (EN)

---

[Home](../../README.en.md)
