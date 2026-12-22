# Front-end: TypeScript, Svelte 5, SvelteKit

Typical stack: SvelteKit 3, Svelte 5 (runes), TypeScript, `adapter-static`, Tailwind CSS 4 (`@tailwindcss/vite`), Paraglide, `flowbite-svelte` or `@lucide/svelte`, published on GitLab Pages. Tooling: ESLint flat config (`typescript-eslint` strict + stylistic, `@stylistic`, `eslint-plugin-svelte`), Prettier (`prettier-plugin-svelte`, sometimes `prettier-plugin-tailwindcss`), commitlint, Husky, cSpell.

## Checks

```bash
npm run check        # svelte-check + TypeScript
npm run lint         # ESLint
npm run build        # proves the prerender: run it whenever rendering, routes, app.html, data, env or dependencies change
npm run test         # Playwright, headless only (when the project has it)
npm run check-spell  # cSpell (catalogues, content); a new word goes in .cspell.json
```

## TypeScript style (enforced by ESLint, write it by hand)

- 4 spaces, **double quotes everywhere** (TypeScript and markup attributes), **semicolons always**, **no trailing comma, ever**.
- Allman braces.
- Spaces inside parentheses, brackets, computed properties and template placeholders: `foo( bar )`, `[ "a", "b" ]`, `record[ key ]`, `` `${ value }` ``.
- Arrow function parameters always in parentheses: `( value ) => ...`.
- `type` rather than `interface`. One shared type per file in `src/lib/types/`.
- **Arrow functions only**: `const name = ( args ): Return => ...`, exported or not. No `function` declaration. Class methods keep the method syntax.
- Import from `src/lib/` through the `#lib` subpath import, **always with the extension** (`#lib/theme.svelte.ts`, `#lib/locales/messages.js`). A neighbour is imported relatively (`./LinkCard.svelte`).

## Svelte 5

- Runes only: `$state`, `$derived`, `$derived.by`, `$effect`, `$props`, `$bindable`. No `export let`, `$:`, `writable` store or `$store` autosubscription.
- No store module either (`src/lib/stores/`, `writable`, `readable`): an existing one is legacy to migrate to a `$state` class, never a model to copy.
- Read the page with `page` from `$app/state`, never `$app/stores`.
- Shared state: a class holding `$state` fields in `src/lib/**/*.svelte.ts`, exported as a singleton.
- `$derived` before `$effect`: an effect that only writes derived values is a smell.
- Behaviour bound to an element goes in an attachment (`{@attach}`).
- Never touch `localStorage`, `document`, `window` or `navigator` while rendering: only in `onMount`, `$effect` or behind `browser` from `$app/env`. Prerendered HTML never contains data read from the browser.
- `localStorage` keys are namespaced with the project name (`<project>:theme`).
- Every timer, listener, observer, animation frame and audio node a component starts is stopped when it unmounts.

## Static SvelteKit

- Nothing requires a server at runtime: no `+page.server.ts` or `+server.ts`, `prerender = true` in `+layout.ts`.
- Internal navigation through `resolve()` and static files through `asset()` from `$app/paths`, never a literal absolute path (the site is served under a `BASE_PATH`).
- Environment variables are `PUBLIC_` prefixed, declared in `src/env.ts`, imported from `$app/env/public` and inlined at build time (changing one means rebuilding). A feature whose variable is empty renders nothing.
- Browser network calls: always an `AbortSignal.timeout`, independent calls in parallel, a failure resolves to `null` or `[]` and what it would have filled is not rendered.

## Translations (Paraglide)

- Every visible text goes through the catalogue, `aria-label` and `alt` included: add the key to `locales/en.json` (base locale) **and** `locales/fr.json`, in the blank line separated group it belongs to, never at the end of the file. Both locales carry the same keys, in the same order and the same groups (one group per area or section, roughly in the order the user meets them). Call it through `import * as m from "#lib/locales/messages.js"`, then `m.my_key()`.
- `src/lib/locales/` is generated: never edited by hand.
- Message ids are `snake_case`, prefixed by the owning area (`link_form_submit`, `common_cancel` for a repeated text).
- Two states of one control are two messages picked by a ternary, not one message with a boolean parameter.
- No ICU plural syntax (not parsed): a `..._one` / `..._other` pair picked with `Intl.PluralRules`.
- Layers below the interface (services, utilities, API calls) return or throw **codes**, never sentences; the component maps the code to a message.
- `Intl.*` reads the locale through `getLocale()`, never a fixed tag.
- A key nothing reads any more is deleted from both locales.
- Exception: a single-language site without a catalogue (its `CLAUDE.md` says so); do not reintroduce one.

## Components

- One responsibility per component, PascalCase filename. Split when a section gains its own logic; a file past roughly 200 lines is a hint to look, not a limit.
- Route files (`+page.svelte`, `+layout.svelte`, `+page.ts`) stay thin: they load data and compose components.
- A presentation detail shared by several components (icon, colour, list of options) belongs in `src/lib/config/`, not repeated in markup.

## Semantic HTML and accessibility

- The element that carries the meaning: `<main>`, `<header>`, `<footer>`, `<nav aria-label>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<time>`, `<output>`, `<ul>`/`<ol>`, `<dl>`, `<dialog>`, `<p>`. `<button>` for an action, `<a>` for navigation, never the reverse. `<div>`/`<span>` for layout only.
- Every control without visible text has an accessible name; an icon beside a visible label is `aria-hidden="true"`.
- The keyboard reaches everything the pointer does, focus rings stay visible, touch targets are 44 pixels, contrast is WCAG AA in every theme.
- External link (another origin only): `target="_blank"` with `rel="external noopener noreferrer"`, and its accessible name says it opens a new tab. Internal links carry no `rel="external"`. External URLs live in one module (`#lib/links.ts`), not as literals in components.
- An accessibility warning is fixed in the markup, never with `svelte-ignore`.

## Styling

- Tailwind utility classes. A `<style lang="postcss">` block only for what utilities cannot express, opened with `@reference "../../app.css";`.
- `src/app.css` keeps only what is global: imports, `@theme` tokens, base layer.
- **Never a colour literal in a class list** (`bg-[#03040a]`): a named token in `@theme`. Keep the `theme-color` of `app.html` and the theme constants in step.
- Dark theme: every light colour gets its `dark:` counterpart in the same class list.
- Motion is opt in, behind `motion-safe:` / `prefers-reduced-motion: no-preference`, with a still state for reduced motion.
- SCSS projects: tokens as CSS custom properties, no colour literal in a component, declarations sorted as a staircase (by property name length).

## Flowbite (when installed)

- Every element `flowbite-svelte` provides comes from it; import by subpath (`flowbite-svelte/Button.svelte`), never from the package root.
- Its built-in accessible names are English: pass a translated one, otherwise render your own control.
- A new component means adding its folder to the list scanned in `app.css`, or it renders unstyled.

## Security and performance

- A URL from an API, a third party or the reader is validated as `http:`/`https:` before any `href` or `src`. No `{@html}`, `innerHTML` or `eval` on untrusted data.
- Anything heavy and optional (editor, chart, lightbox, generator) loads through a dynamic `import()`. Compare the chunk sizes of `npm run build` with the previous build.
- Images are `loading="lazy"` and `decoding="async"`.
- Avoid effects or derived values that reread a whole store on every keystroke.

## Playwright tests

- Specs live in `tests/e2e/`. Playwright's own `webServer` builds and serves the site: never start a server by hand.
- `npm run test` needs no permission and runs **headless only**: never `--headed`, `--ui` or `--debug`.
- Every change to what the user sees or does updates the matching spec in the same commit; a new view, action or shortcut without a spec is unfinished.
- Add tests sparingly: extend the test that already reaches the same page in the same state. Delete a test that only proves the framework or repeats the one above it.
- Accessible queries (`getByRole`, `getByLabel`, `getByText`) over CSS selectors, asserting on the strings of the locale pinned by the config.
- Mock every external call with `page.route()`; no spec reaches a real host. Use the shared fixtures and helpers of `tests/e2e/`.
- Never `setViewportSize`: the suite already runs on desktop and mobile projects; branch on `isMobile` when a behaviour differs.
- Something loaded after mount: retry inside `expect( ... ).toPass()`, never a fixed delay.
- **The full suite runs once, at the very end of a development**, after every batch is written (and committed, when commits were asked for), never between the steps: type check, lint and build cover the steps. A failure it finds is fixed, then the suite runs again.
