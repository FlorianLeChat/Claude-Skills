# Reference logos

The logos that define the family: a sunflower and a portfolio in their dark variant, and a computer in both variants. They show how far apart subjects can be while staying recognisably related: same canvas, same tile, same reliance on a few repeated primitives. Use them to calibrate proportions and density, not as templates to fill in.

## Sunflowers

Radial construction: twelve copies of one ellipse rotated in steps of 30 degrees around the centre, alternating two yellows for depth, then a brown heart and a scatter of small seeds in a muted gold. The seeds follow a loose spiral, which is what makes the heart read as a sunflower rather than a plain disc.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="7" fill="#2a1a05"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffc400" transform="rotate(0 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffa000" transform="rotate(30 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffc400" transform="rotate(60 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffa000" transform="rotate(90 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffc400" transform="rotate(120 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffa000" transform="rotate(150 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffc400" transform="rotate(180 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffa000" transform="rotate(210 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffc400" transform="rotate(240 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffa000" transform="rotate(270 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffc400" transform="rotate(300 16 16)"/>
  <ellipse cx="16" cy="7.2" rx="2.6" ry="5" fill="#ffa000" transform="rotate(330 16 16)"/>
  <circle cx="16" cy="16" r="5.4" fill="#4a2c0a"/>
  <circle cx="15.30" cy="16.64" r="0.45" fill="#c98a1a"/>
  <circle cx="16.12" cy="14.66" r="0.45" fill="#c98a1a"/>
  <circle cx="17.00" cy="17.31" r="0.45" fill="#c98a1a"/>
  <circle cx="14.13" cy="15.67" r="0.45" fill="#c98a1a"/>
  <circle cx="17.79" cy="14.86" r="0.45" fill="#c98a1a"/>
  <circle cx="15.40" cy="18.25" r="0.45" fill="#c98a1a"/>
  <circle cx="14.84" cy="13.77" r="0.45" fill="#c98a1a"/>
  <circle cx="18.52" cy="16.92" r="0.45" fill="#c98a1a"/>
  <circle cx="13.37" cy="17.09" r="0.45" fill="#c98a1a"/>
  <circle cx="17.27" cy="13.28" r="0.45" fill="#c98a1a"/>
  <circle cx="16.94" cy="19.01" r="0.45" fill="#c98a1a"/>
  <circle cx="13.15" cy="14.35" r="0.45" fill="#c98a1a"/>
  <circle cx="19.35" cy="15.26" r="0.45" fill="#c98a1a"/>
  <circle cx="13.96" cy="18.91" r="0.45" fill="#c98a1a"/>
  <circle cx="15.53" cy="12.35" r="0.45" fill="#c98a1a"/>
  <circle cx="18.91" cy="18.45" r="0.45" fill="#c98a1a"/>
  <circle cx="12.09" cy="16.16" r="0.45" fill="#c98a1a"/>
  <circle cx="18.86" cy="13.16" r="0.45" fill="#c98a1a"/>
  <circle cx="15.81" cy="20.14" r="0.45" fill="#c98a1a"/>
  <circle cx="13.28" cy="12.74" r="0.45" fill="#c98a1a"/>
  <circle cx="20.31" cy="16.58" r="0.45" fill="#c98a1a"/>
</svg>
```

## Portfolio

Layered construction: three rounded squares of the same size, offset diagonally by 2.5 units, from the deepest blue at the back to the brightest cyan at the front, which reads as a stack of pictures. The front card carries a mountain and a sun cut out in the tile colour, the usual shorthand for "image".

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="7" fill="#0b1a2e"/>
  <rect x="11" y="6" width="15" height="15" rx="2.5" fill="#1f5f99"/>
  <rect x="8.5" y="8.5" width="15" height="15" rx="2.5" fill="#2f8fd8"/>
  <rect x="6" y="11" width="15" height="15" rx="2.5" fill="#00c8ff"/>
  <path d="M9 23 L13 18 L15.5 21 L17 19.5 L19 23 Z" fill="#0b1a2e"/>
  <circle cx="16.5" cy="15" r="1.4" fill="#0b1a2e"/>
</svg>
```

## Computer

Object construction: a rounded screen, a short neck and a pill-shaped base, with the screen's inside cut out in the tile colour and a terminal prompt `>_` drawn on it in a light red accent. The neck is one step deeper than the screen, so the stand reads as sitting behind it. This one comes with both variants: compare them to see how the light variant shifts every step deeper rather than inverting the palette.

Dark:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="7" fill="#2a080b"/>
  <rect x="14" y="20" width="4" height="4.5" fill="#9e1b22"/>
  <rect x="10" y="23.5" width="12" height="2.5" rx="1.25" fill="#e53935"/>
  <rect x="6" y="6.5" width="20" height="14.5" rx="2.5" fill="#e53935"/>
  <rect x="8" y="8.5" width="16" height="10.5" rx="1.2" fill="#2a080b"/>
  <path d="M10.5 11.2 L14.6 13.75 L10.5 16.3 L10.5 14.8 L12.5 13.75 L10.5 12.7 Z" fill="#ff8a80"/>
  <rect x="15.4" y="15.1" width="4.6" height="1.2" rx="0.4" fill="#ff8a80"/>
</svg>
```

Light:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="7" fill="#ffffff"/>
  <rect x="14" y="20" width="4" height="4.5" fill="#7f0f16"/>
  <rect x="10" y="23.5" width="12" height="2.5" rx="1.25" fill="#c62828"/>
  <rect x="6" y="6.5" width="20" height="14.5" rx="2.5" fill="#c62828"/>
  <rect x="8" y="8.5" width="16" height="10.5" rx="1.2" fill="#ffffff"/>
  <path d="M10.5 11.2 L14.6 13.75 L10.5 16.3 L10.5 14.8 L12.5 13.75 L10.5 12.7 Z" fill="#e53935"/>
  <rect x="15.4" y="15.1" width="4.6" height="1.2" rx="0.4" fill="#e53935"/>
</svg>
```

On a white page the light variant's tile merges with the background and only the motif shows; that is expected, and the reason the dark variant exists for light-on-dark contexts.

## What they share

- The tile, its radius, and a motif that fills about two thirds of it.
- A motif in three steps of one hue at most, plus a muted accent where the subject needs one (the seeds).
- Details cut out in the tile colour instead of drawn with a new one.
- A construction a reader can follow in the source: one primitive, repeated or layered.
