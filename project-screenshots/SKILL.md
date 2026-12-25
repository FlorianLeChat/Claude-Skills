---
name: project-screenshots
description: Retake the presentation screenshots of the user's projects from their production sites (English, dark theme when the site offers them) and keep the README preview images and the Portfolio thumbnails in sync. Use when the user asks to refresh, redo or resize project screenshots, README preview images or Portfolio project images, or after a redesign has reached production.
---

# Project screenshots

Each project is shown in two places: the preview image of its own `README.md` and its thumbnail in the Portfolio. Both come from one capture of the production site, so they never disagree. The result to aim for is a picture that makes a visitor want to open the site: real content, finished animations, nothing broken.

[scripts/projects.mjs](scripts/projects.mjs) is the registry: address, files to write, and the steps that put each site in a presentable state. [scripts/screenshots.mjs](scripts/screenshots.mjs) does the capturing and the exporting. The registry describes the sites as they were when it was last edited: when a step fails, look at the site and update its entry rather than working around it.

## Working method

The scripts expect every repository side by side in one folder, this one included. They borrow Playwright from Portfolio and `sharp` from Simple-File-Storage, so both need their dependencies installed. When Playwright misses its browser, run `npx playwright install chromium` in Portfolio.

1. **Compare with what exists.** Check that the registry still matches `src/lib/data/projects.ts` in the Portfolio and the image each README points to. A project missing from the registry gets an entry.
2. **Capture** into a temporary folder, never straight into the repositories: `node scripts/screenshots.mjs capture <folder> [names...]`. Without names, every project is captured, which takes a few minutes: run it in the background.
3. **Look at every capture**, at a readable size. An exit code says that a page loaded, not that it is worth showing.
4. **Publish** the good ones: `node scripts/screenshots.mjs publish <folder> [names...]` writes the PNG of the README and the WebP of the Portfolio. Name the projects when some captures are not good enough.
5. **Check** the Portfolio with its own commands, then report what changed, what was left alone and why.

Commits come only when the user asks for them: one per repository, on its current branch, holding only the images (and the README when its link changed). The repositories often carry unrelated work in progress, so stage by path. The Blog takes its commit messages in French.

## Format

- **1024x850** for every image, the size the user settled on. The Portfolio frame is 16:10 with `object-fit: cover` anchored to the top, so the bottom quarter only shows once the thumbnail is opened: what matters belongs in the upper part.
- **407x813** for the two previews of the Portfolio README, a mobile view in each language.
- A site that needs more room (a minimum width, content cut at the bottom) is captured in a larger viewport of the same ratio, then scaled down.

A new size changes the constants in the registry. Matching the ratio of the frame (1600x1000 for 16:10) avoids any cropping.

## What to look for

- **English and dark** when the site has them. Some do not (the Blog and the resume are in French, the resume and Source Web Console are light): keep them as they are and say so, never restyle a page to fake it.
- **Personal details**: the resume shows a real email address and phone number. The registry swaps them for placeholders before the capture. Do the same for any other private detail.
- **Production bugs**: raw shortcodes, untranslated keys, a duplicated card. Keep the previous image, report the bug with its location, and capture again once the fix is deployed.
- **Empty states**: load the demonstration content, or fill in a harmless example.
- **Unfinished pages**: missing styles or fonts, a half-faded card, a digit caught between two values.
- **Rate limiting**: the server answers `429` when pages load in parallel, and the page then renders without its styles or scripts. The script goes one site at a time and retries for that reason: do not run several at once.
