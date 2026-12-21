# Construction and rendering

## The three-pass skeleton

The same list of parts is written three times: once in white with a wide stroke (the die-cut border around their union), once with their fills and an ink stroke drawn under the fill (each part outlined, later parts outlined over earlier ones), then the details on top.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="INK"/>
  <g stroke="#ffffff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" fill="#ffffff">
    <!-- the parts, without their fill attribute -->
  </g>
  <g stroke="INK" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke">
    <!-- the parts, with their fills, back to front -->
  </g>
  <g>
    <!-- the details: shading, cut-outs, highlights, no stroke -->
  </g>
</svg>
```

The light variant replaces the background rect with a gradient:

```svg
<defs><linearGradient id="bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="PASTEL_A"/><stop offset="1" stop-color="PASTEL_B"/></linearGradient></defs>
<rect width="128" height="128" fill="url(#bg)"/>
```

Keep the parts and details of every project in one generator script (one entry per project with `ink`, `light`, `parts`, `details`) and emit both variants and the preview board from it: retouching a logo is then a one-entry edit and a rerun.

## Shapes that need care

- **Rings** (chain links, handles) are one path with `fill-rule="evenodd"`: an outer rounded rectangle and an inner one. The white pass fills small holes, which reads as die-cut paper; give a hole at least 14 units if it must show the background.
- **Interlocking**: draw both links, then redraw in the details the short segment of the first link that passes over the second, in its fill colour.
- **Figures inside a frame** (players on a shield) are clipped to the frame with a `clipPath` in the details, and the front one gets its own ink stroke so it does not merge with the one behind.
- **Held objects**: draw the object before the part that holds it (a chain before the lower beak), so the holder overlaps it.
- **Radial repetition** (rays, petals): leave a gap between neighbours and between them and the core, or the white border fuses them into a gear or a flower.

## Rendering

`sharp` (librsvg 2.61 and later) renders the whole construction, `paint-order` and `clipPath` included. Find a copy in a project's `node_modules` before installing one, and require it by absolute path from a scratch script.

```js
const sharp = require("<project>/node_modules/sharp");
const render = (svg, size) =>
    sharp(Buffer.from(svg), { density: (72 * size) / 128 * 4 }).resize(size, size);
await render(svg, 512).webp({ lossless: true }).toFile("logo-dark.webp");
```

Rendering at four times the size and resizing down keeps the outlines crisp at 16 px.

### Rounded tile

The favicons and `logo.webp` clip the dark variant to a rounded tile: insert after the opening tag

```svg
<defs><clipPath id="tile"><rect width="128" height="128" rx="28"/></clipPath></defs>
<g clip-path="url(#tile)">
```

and close the group before `</svg>`.

### Adaptive `favicon.svg`

One file, rounded tile, both backgrounds; the motif is the dark variant's, since the colours of the motif are the same in both:

```svg
<style>
  .dark { display: none; }
  @media (prefers-color-scheme: dark) {
    .light { display: none; }
    .dark { display: inline; }
  }
</style>
<!-- clipPath, then the light gradient's <defs> -->
<g clip-path="url(#tile)">
  <rect class="light" width="128" height="128" fill="url(#bg)"/>
  <rect class="dark" width="128" height="128" fill="INK"/>
  <!-- the three passes -->
</g>
```

The same file often serves as the small logo of a site's header: it follows the system scheme there too.

### `.ico`

An ICO is a 6-byte header (`0`, `1`, image count), one 16-byte entry per image (width, height, 0, 0, planes 1, bit count 32, byte size, offset) and the PNG buffers one after the other. Pack the 16, 32 and 48 px PNGs of the rounded dark variant.

### Checking

Compose every render on one sheet with `sharp().composite()` and read the image, rather than opening files one by one. For the adaptive SVG, load it in a browser page and switch the emulated colour scheme.
