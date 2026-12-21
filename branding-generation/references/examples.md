# Reference logos

The logos that define the family. They show how far apart subjects can be while staying recognisably related: same canvas, same three-pass sticker construction, same two-tone shading. Use them to calibrate proportions, outline weights and density, not as templates to fill in.

## Magic Answers

The model of the style: a crystal ball (a deep violet disc with a lighter, offset disc for the lit side) on a two-tone wooden base, with sparkles in three accent colours. The sparkles are parts, so they get the sticker border; the one inside the ball is a detail, printed on it. Here sparkles mean magic, which is why this logo is the only one to carry them.

Dark:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="#1e0b55"/>
  <g stroke="#ffffff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" fill="#ffffff">
    <rect x="34" y="90" width="60" height="18" rx="9"/>
    <circle cx="64" cy="54" r="38"/>
    <path d="M28 60 Q30.88 73.12 44 76 Q30.88 78.88 28 92 Q25.12 78.88 12 76 Q25.12 73.12 28 60 Z"/>
    <path d="M30 19 Q31.62 26.38 39 28 Q31.62 29.62 30 37 Q28.38 29.62 21 28 Q28.38 26.38 30 19 Z"/>
  </g>
  <g stroke="#1e0b55" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke">
    <rect x="34" y="90" width="60" height="18" rx="9" fill="#7a4a24"/>
    <circle cx="64" cy="54" r="38" fill="#4f1ef0"/>
    <path d="M28 60 Q30.88 73.12 44 76 Q30.88 78.88 28 92 Q25.12 78.88 12 76 Q25.12 73.12 28 60 Z" fill="#ffd43b"/>
    <path d="M30 19 Q31.62 26.38 39 28 Q31.62 29.62 30 37 Q28.38 29.62 21 28 Q28.38 26.38 30 19 Z" fill="#ff4d5e"/>
  </g>
  <g>
    <rect x="34" y="90" width="60" height="10" rx="5" fill="#c07a3c"/>
    <circle cx="70" cy="48" r="30" fill="#7350f5"/>
    <path d="M86 29 Q87.62 36.38 95 38 Q87.62 39.62 86 47 Q84.38 39.62 77 38 Q84.38 36.38 86 29 Z" fill="#74c0fc"/>
  </g>
</svg>
```

The light variant only swaps the background rect for a gradient:

```svg
<defs><linearGradient id="bg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#ff8fab"/><stop offset="1" stop-color="#ffa98f"/></linearGradient></defs>
<rect width="128" height="128" fill="url(#bg)"/>
```

## Claude Skills

An object built from several parts: tools behind a box, a ring handle (an `evenodd` path), a lid over the body. Later parts are outlined over earlier ones, so the lid reads in front of the box and the box in front of the tools. The details add a deeper band at the base, a highlight stripe on the lid and a latch.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="#2a120a"/>
  <g stroke="#ffffff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" fill="#ffffff">
    <rect x="29" y="38" width="5" height="16"/>
    <rect x="24" y="12" width="15" height="30" rx="6"/>
    <rect x="86" y="26" width="10" height="28" rx="4"/>
    <circle cx="91" cy="22" r="11"/>
    <path d="M59 26 L69 26 A13 13 0 0 1 69 52 L59 52 A13 13 0 0 1 59 26 Z M59 33 L69 33 A6 6 0 0 1 69 45 L59 45 A6 6 0 0 1 59 33 Z" fill-rule="evenodd"/>
    <rect x="18" y="52" width="92" height="56" rx="10"/>
    <rect x="14" y="44" width="100" height="20" rx="8"/>
  </g>
  <g stroke="#2a120a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke">
    <rect x="29" y="38" width="5" height="16" fill="#adb5bd"/>
    <rect x="24" y="12" width="15" height="30" rx="6" fill="#4dabf7"/>
    <rect x="86" y="26" width="10" height="28" rx="4" fill="#adb5bd"/>
    <circle cx="91" cy="22" r="11" fill="#adb5bd"/>
    <path d="M59 26 L69 26 A13 13 0 0 1 69 52 L59 52 A13 13 0 0 1 59 26 Z M59 33 L69 33 A6 6 0 0 1 69 45 L59 45 A6 6 0 0 1 59 33 Z" fill-rule="evenodd" fill="#c2603a"/>
    <rect x="18" y="52" width="92" height="56" rx="10" fill="#f4a27e"/>
    <rect x="14" y="44" width="100" height="20" rx="8" fill="#e8875f"/>
  </g>
  <g>
    <rect x="28" y="16" width="3" height="22" rx="1.5" fill="#a5d8ff"/>
    <rect x="33" y="16" width="3" height="22" rx="1.5" fill="#1c7ed6"/>
    <rect x="87" y="7" width="8" height="13" rx="2" fill="#2a120a"/>
    <path d="M18 92 L110 92 L110 98 Q110 108 100 108 L28 108 Q18 108 18 98 Z" fill="#e8875f"/>
    <rect x="22" y="48" width="44" height="4" rx="2" fill="#ffc4a8"/>
    <rect x="54" y="58" width="20" height="14" rx="4" fill="#ffd43b"/>
    <rect x="60" y="63" width="8" height="4" rx="2" fill="#2a120a"/>
  </g>
</svg>
```

## Claire Connection

Radial repetition: eight rays in alternating lengths and tones, kept apart from each other and from the core so the white border does not fuse them. The core is shaded in three steps, from a deep rim to a lit highlight.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <rect width="128" height="128" fill="#1a0f06"/>
  <g stroke="#ffffff" stroke-width="13" stroke-linejoin="round" stroke-linecap="round" fill="#ffffff">
    <rect x="59" y="11" width="10" height="20" rx="5" transform="rotate(0 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" transform="rotate(45 64 64)"/>
    <rect x="59" y="11" width="10" height="20" rx="5" transform="rotate(90 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" transform="rotate(135 64 64)"/>
    <rect x="59" y="11" width="10" height="20" rx="5" transform="rotate(180 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" transform="rotate(225 64 64)"/>
    <rect x="59" y="11" width="10" height="20" rx="5" transform="rotate(270 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" transform="rotate(315 64 64)"/>
    <circle cx="64" cy="64" r="28"/>
  </g>
  <g stroke="#1a0f06" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke">
    <rect x="59" y="11" width="10" height="20" rx="5" fill="#ffb347" transform="rotate(0 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" fill="#ff922b" transform="rotate(45 64 64)"/>
    <rect x="59" y="11" width="10" height="20" rx="5" fill="#ffb347" transform="rotate(90 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" fill="#ff922b" transform="rotate(135 64 64)"/>
    <rect x="59" y="11" width="10" height="20" rx="5" fill="#ffb347" transform="rotate(180 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" fill="#ff922b" transform="rotate(225 64 64)"/>
    <rect x="59" y="11" width="10" height="20" rx="5" fill="#ffb347" transform="rotate(270 64 64)"/>
    <rect x="59" y="19" width="10" height="12" rx="5" fill="#ff922b" transform="rotate(315 64 64)"/>
    <circle cx="64" cy="64" r="28" fill="#ffb347"/>
  </g>
  <g>
    <circle cx="64" cy="64" r="28" fill="#ff922b"/>
    <circle cx="67.5" cy="60.5" r="23" fill="#ffb347"/>
    <circle cx="70" cy="58" r="14" fill="#ffd58a"/>
    <circle cx="74" cy="52" r="4.5" fill="#fff8e6"/>
  </g>
</svg>
```

## What they share

- The motif fills about three quarters of the canvas, sticker border included.
- A white border of 13 units and an ink outline of 6 units, the ink being the dark background colour.
- Two or three steps of one dominant hue, plus small accents where the subject needs them.
- A construction a reader can follow in the source: parts back to front, then details.
