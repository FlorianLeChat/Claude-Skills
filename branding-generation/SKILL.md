---
name: branding-generation
description: Design the logo of a Git repository in a fixed sticker house style (a die-cut motif with a white border and a dark ink outline, drawn from what the project does), delivered as light and dark SVG and WebP variants, with the favicons and README emoji that follow from it. Use when the user asks for a logo, an icon, a favicon, an avatar or a branding mark for a repository or project.
---

# Repository logo

Every repository gets a logo in the same family, so that a list of projects (a GitHub profile, a GitLab group, a browser tab) reads as one set while each project keeps its own subject and colour. The family is defined by its construction, not by a template: two logos share their canvas, their sticker outline and their way of shading, never their content.

Nothing below is a fixed recipe. The numbers describe the reference logos in [references/examples.md](references/examples.md), so a new logo can sit next to them without looking foreign. When the subject calls for something else, follow the purpose of the style rather than its figures, and say what you changed and why.

## The style

What makes a logo belong to the family:

- **A square canvas** of `viewBox="0 0 128 128"`, filled edge to edge by the background. The motif keeps about 10 units of margin once its sticker border is counted, so nothing touches the edge or the rounded corners the favicons add.
- **A sticker motif**: the subject is built from a few silhouettes (the _parts_), each painted with a dark **ink** outline, and the union of all parts sits on a white die-cut border. The construction is three passes over the same parts; [references/construction.md](references/construction.md) gives the skeleton.
- **Details on top, without outline**: shading, cut-outs, screens, text lines, highlights are drawn after the parts and carry no stroke, so they read as printed on the sticker.
- **Volume in two tones**: each part gets a lighter step on its lit side (top or top-right) and a deeper step at its base, like the crystal ball and its highlight. A crescent or a band per part is often enough; add more where it makes the volume clearer.
- **A cheerful palette per project**: one dominant hue taken from the project's own branding, a deeper and a lighter step of it, and small accents where the subject needs them (a red tie, a gold rim, a green LED). The dominant hue stays distinct from the other logos of the family, so two projects never read as one.
- **Meaningful elements only**: every element names something the project is or does. Sparkles belong to Magic Answers, where they mean magic; elsewhere the subject carries the whole logo.
- **Shapes, not text**: numbers and letters are drawn as paths, since an SVG `<text>` depends on the fonts of the machine that renders it.
- **Hand-readable SVG**: one element per line, rounded coordinates, `transform="rotate(angle cx cy)"` for repetition, so a colour or a ray count can be retuned by reading the file.

## Light and dark variants

Both variants share the motif, its colours and its ink; only the background changes:

- **Dark**: a flat, very deep tint of the dominant hue, which is also the ink colour (`#1e0b55` for Magic Answers, `#1a0f06` for an amber sun).
- **Light**: a diagonal gradient between two pastel stops that echo the palette (`#ff8fab` to `#ffa98f` for Magic Answers).

The white border carries the contrast on both, so the motif needs no retuning between them.

## Working method

The steps below are the usual path, not a script: skip, merge or revisit them as the request needs. What counts is the result, a logo that belongs to the family and a complete set of files.

### 1. Read the project

Pick the subject from what the project does, read in its README and its interface, rather than from the emoji of its title: the emoji follows the logo, never the other way round. Note the brand colours (CSS custom properties, Tailwind or theme config, `theme_color` of the manifest, an existing logo) and where each comes from. A project named after a creature (Raven) gets that creature as a mascot with an attitude that matches its tone; choose the view (profile or facing) that gives the clearest silhouette.

### 2. Choose the subject

Pick the subject that fits best, with a palette checked against the rest of the family, and say in a sentence why. Explore a few sketches when several ideas compete. Prefer generic symbols: a subject that recalls a third-party mark (a red rounded rectangle with a white play triangle) is recoloured or reshaped until it no longer does. Ask only when several subjects are equally strong, or when an existing logo would be replaced without the user having asked for it.

### 3. Draw and check

Aim for a polished illustration with some character, not the simplest shape that names the subject. Composition, pose and details are yours to choose within the style above, as long as they survive at small sizes.

Generate the variants with a script rather than by hand, then render a preview board of every logo at 24, 48 and 128 px in both variants, and look at it. Iterate until you would be happy to see it beside the reference logos. The usual faults to look for:

- a silhouette that no longer reads at 24 px;
- overlapping parts of one colour that merge (an ink stroke or a different step separates them);
- interlocked shapes that do not cross (each chain link passes over the other once);
- a part hidden by another for nothing (a shield covering the guards turns swords into spears);
- a motif touching the canvas edge.

### 4. Deliver the set

The logo is finished when the whole set exists, each file named after the repository's conventions (`.gitlab/images/` for the logos, the existing favicon folder for the rest):

- `logo-dark.svg` and `logo-light.svg`, plus a 512 px lossless `.webp` of each;
- `logo.webp`: 512 px, the dark variant clipped to a rounded tile (`rx` 28);
- the favicons under their **existing file names**, so no layout, template or manifest changes: rounded dark `.webp` at every size the project already ships, a `favicon.svg` that switches its background with `prefers-color-scheme`, an `.ico` where the site serves one;
- the README title emoji, and every listing that names the project with an emoji (a project command of a homepage, for instance), changed to the emoji closest to the new logo.

[references/construction.md](references/construction.md) has the rendering recipes. Commits come only when the user asks for them.
