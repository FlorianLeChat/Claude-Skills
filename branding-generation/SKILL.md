---
name: branding-generation
description: Design the square SVG logo of a Git repository in a fixed house style (a rounded tile with one central geometric motif, such as a flower, a stack of cards or any icon the user picks), delivered as a light and a dark variant whose colours come from the repository's own branding. Use when the user asks for a logo, an icon, a favicon, an avatar or a branding mark for a repository or project.
---

# Repository logo

Every repository gets a small logo in the same family, so that a list of projects (a GitHub profile, a GitLab group, a browser tab) reads as one set while each project keeps its own colour and subject. The family is defined by its construction, not by a template: two logos of the family share their proportions and their way of building a shape, never their content.

Nothing below is a fixed recipe. The numbers describe the reference logos in [references/examples.md](references/examples.md), so a new logo can sit next to them without looking foreign. When the subject or the brand calls for something else, follow the purpose of the style rather than its figures, and say what you changed and why.

## The style

What makes a logo belong to the family:

- **A square canvas** of `viewBox="0 0 32 32"`, the size of a favicon. Designing at the size where it will be seen most keeps the motif bold: a shape that only reads at 512 px is the wrong shape.
- **A rounded tile** filling the canvas (`rect` of 32 by 32, corner radius around 7). It carries the background colour and gives every logo the same silhouette whatever its subject.
- **One central motif**, built from a handful of plain primitives (`circle`, `ellipse`, `rect` with rounded corners, short `path` of straight segments) rather than drawn freehand. Repetition, rotation and layering of a single primitive do most of the work: twelve rotated ellipses make the sunflower's petals, three offset rounded squares make the portfolio's stack. The motif keeps a margin of roughly 4 to 6 units from the tile's edge so the corner radius never clips it.
- **An icon source when needed**: for a subject that is hard to draw from scratch, start from an icon of [Lucide](https://lucide.dev/icons/), whose shapes are simple and consistent. Its icons are outlines on a 24 by 24 grid with a stroke of 2, so treat one as a silhouette to rebuild: scale it into the motif area of the 32 by 32 canvas and redraw it with filled primitives in the house style rather than pasting its strokes. Lucide is under the ISC licence, which allows this reuse.
- **A narrow palette**: one hue family for the motif (two or three steps of it to give depth, such as alternating petals or stacked layers from deep to bright), a background that contrasts strongly with it, and at most one accent. Cut-outs (a mountain, a sun, a seed) are painted in the background colour, so they read as holes without masks or clip paths.
- **Flat colour only**: no gradient, filter, shadow, text or stroke-heavy outline. They blur or disappear at 16 px, and flat fills keep the file small and easy to edit by hand.
- **Hand-readable SVG**: one element per line, two-decimal coordinates at most, `transform="rotate(angle 16 16)"` for radial repetition. Someone should be able to retune a colour or a petal count by reading the file.

## Light and dark variants

Each logo comes in two variants that share the same motif and geometry and differ only in colour:

- **Dark**: a deep, low-saturation tint of the brand hue as the tile (the references use `#2a1a05` for a yellow brand, `#0b1a2e` for a cyan one and `#2a080b` for a red one), with the motif in the bright brand colours.
- **Light**: a white or near-white tile, with the motif shifted to deeper steps of the same hues so it keeps its contrast on white (the computer reference shows both variants side by side). A bright yellow that glows on brown can vanish on white: retune the steps, do not simply invert.

Check each variant at 16 px and 32 px against both a white and a dark page: the tile's edge, the motif's outline and every cut-out should stay distinct. Contrast between the motif and the tile matters more than fidelity to the exact brand colour.

## Working method

### 1. Study the repository's branding

Before proposing anything, look for what the project already says about itself, and note where each colour comes from:

- an existing logo, favicon, icon or social preview (`static/`, `public/`, `assets/`, `.github/`, `docs/`);
- the visual system: `docs/DESIGN.md`, CSS custom properties, Tailwind or theme config, design tokens, `theme_color` in a web manifest;
- the README: its title, its emoji, its badges, the tone of its introduction;
- the project's name and purpose, which often suggest a subject (a sunflower for a garden app, a stack of frames for a portfolio).

When the repository has no branding at all, say so and derive a palette from its subject instead of picking an arbitrary colour.

### 2. Propose directions

Offer the user two to four directions, each one a subject plus a palette, with a sentence on why it fits this repository. Let the user choose the subject when they already have one in mind; otherwise suggest subjects that the project's name or purpose makes obvious. Show a quick preview of each direction when the environment can render SVG, since a palette is judged by eye, not by hex codes.

Ask rather than guess when the choice changes the result: the subject, which brand colour leads, whether an existing logo should be reinterpreted or replaced.

### 3. Draw and deliver

- Write both variants as standalone SVG files. Name and place them after the repository's own conventions (an existing `static/`, `public/` or `assets/` folder); when none exists, ask where they belong.
- Reread each file: every shape inside the canvas, no element hidden behind another for nothing, coordinates rounded, the two variants identical except for their `fill` values.
- Do not copy the `<metadata>` block of the references: it is a content credential signed for those files and is meaningless, even misleading, on a new one.
- Wiring the logo into the project (favicon links, README header, manifest) is a separate step: propose it, do not do it unasked.
