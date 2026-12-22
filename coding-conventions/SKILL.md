---
name: coding-conventions
description: Cross-project coding conventions shared by every repository and every language (TypeScript, JavaScript, Svelte 5 / SvelteKit, PHP / Symfony, CSS, Playwright and PHPUnit tests, commits, working method). Load before writing, editing or reviewing code in any repository, whenever a CLAUDE.md points to it, or when a repository has no CLAUDE.md.
---

# Coding conventions

The common ground of every project. A project's `CLAUDE.md` **wins** over this skill on any conflict (language of comments and commits, tools, exceptions). The repository's own configuration (`.editorconfig`, `eslint.config.mjs`, `.prettierrc`, `phpcs.xml`, `.php-cs-fixer.dist.php`, `phpstan.neon`) wins over both.

Two kinds of rules live here:

- **Firm**: commits and pushes, servers, security and sensitive data, warning suppressions, language and typography, whatever the repository's tools enforce, and any rule worded with "never". Follow them as written, and ask when one seems wrong for the case.
- **Defaults**: everything else. They describe the result the user usually wants, not a procedure. Use your judgment on how to reach it, scale the effort to the size and risk of the change, and depart from a default when its purpose is better served another way. Mention a departure in the reply when it would surprise the user.

Stack details, read according to the files touched:

- [references/typescript-svelte.md](references/typescript-svelte.md): TypeScript, Svelte 5, static SvelteKit, Paraglide, Tailwind, Flowbite, HTML, Playwright.
- [references/php-symfony.md](references/php-symfony.md): PHP, Symfony, Composer, PHPUnit, quality tools, logging.

## Working method

- **Think before a large change, ask only when it matters**: for a feature or a refactor, tell the user the approach in a few lines, then carry on. Wait for approval only when a decision is theirs: a choice between designs the request leaves open, a new dependency, or a change that is hard to undo (data format, public API, deletion). Report minor side effects in the reply instead of stopping for them.
- **Never start a dev or preview server** (`npm run dev`, `npm run preview`, `preview_start`, `symfony serve`...): the user runs it. Ask first if a running server is genuinely needed. Opening an address the user gave is fine.
- **Verify before calling it done**: run the project's checks that the change can affect (type check, lint, build, tests, spelling) and fix the errors it caused. Husky runs them anyway: `lint-staged` reformats staged files, commitlint rejects an off-convention message, `pre-push` runs the build.
- **Keep slow checks short**: run independent checks at the same time, unless they write the same files or share a database, a port or a build folder. Save time by the order, never by skipping a check the change calls for.
- **Reread the diff** as a reviewer would, and leave the code cleaner than a first draft: no dead code or orphaned key, type or token, no literal duplicating an existing constant, no redundant test, no accessibility or performance regression. Ask before deleting what looks like an unfinished feature kept on purpose.
- **Audit large changes** (feature, route, endpoint, dependency, external call, build, CI, Docker, `app.html`) for security and performance, looking hardest where the change opens something up. Report the findings in the reply with their location, severity and suggested fix, and say which are proven and which are suspected; one line is enough when nothing is wrong. Prove a finding through the real code path (test, build, request), never on a copy of the logic. Run `npm audit --omit=dev` or `composer audit` when dependencies are involved.
- **Do not widen the scope**: fix what the change introduced, report the rest. A fix found by an audit is a commit of its own.
- **Fix warnings, do not silence them**: no `eslint-disable`, `svelte-ignore`, `@ts-ignore`, `@ts-expect-error`, `phpcs:disable`, `@SuppressWarnings`, and no rule switched off in a config to the same end. A warning describes the code or the markup, so the fix belongs there: a suppression hides the problem from the next reader and from the tools, and it outlives the reason it was added for. If the tool looks plainly wrong (a false positive, a rule that cannot fit this case), show the user the warning and the line and let them decide. A suppression that predates this rule is legacy, not a precedent.
- **No test mode in `src/`**: no branch, flag or seed that exists only for the tests. Test doubles live in `tests/` and are wired by the test environment's configuration.
- **Keep the docs true in the same commit** as the change that would make them wrong: `docs/PRODUCT.md` (product), `docs/DESIGN.md` (visual system), the Mermaid diagram of `README.md`, the OpenAPI specification, the test specs. A record that drifts from the code is worse than none.

## Commits

- Conventional Commits checked by commitlint: `type(scope): description`, lowercase, no trailing period. English by default (some projects want the description in French: see their `CLAUDE.md`).
- The message is the header line alone, with no body: the header says what changed, the diff says how. Only the `Co-Authored-By` line of the model in use follows, after a blank line.
- **Never commit unless asked, never push without an explicit request.**
- Split large work into commits by coherent batch (CI, client, server, tests, dependencies...), each passing the checks on its own.
- Never run `npm run format` (Prettier over the whole repository) for a small edit: only on a file you rewrote.

## Language and typography

The goal is text that searches and diffs the same in every editor: one character per sign, the ASCII one, so a grep for `'` or `...` finds every occurrence. These rules are mechanical on purpose and apply everywhere.

- Code identifiers in English. Comments, JSDoc and PHPDoc in English unless the project says otherwise.
- Straight apostrophe `'` and three ASCII dots `...`, never `’`, `‘`, `“`, `”` or the `…` character: in code, comments, docs, catalogues, content and HTML.
- No em dash `—` or en dash `–`, docs and `CLAUDE.md` included: use a comma, a colon, parentheses or a new sentence. Besides the search problem, a dash-heavy text reads as machine-written.
- Quotation marks: French guillemets `« ... »` (with inner spaces) in French text shown to the user; straight quotes in code, comments and docs.
- French text shown to the user follows French typography where it matters: a narrow no-break space (U+202F) before `!`, `?`, `:` and `;`, thousands separated by a space, a decimal comma.

## Comments and doc blocks

- Every class, exported function, class member and Svelte component gets a JSDoc / PHPDoc block saying what it is for, with `@param`, `@returns` / `@return` and `@throws` where they add something the signature does not say. A non-exported helper gets one when its name is not enough. Exempt: trivial getters and setters, constructors that only receive services, test methods.
- End every doc block Claude writes with `@author Claude`, so a reader can tell which code an AI wrote and review it with that in mind.
- **Reasons live in doc blocks, not inline**: a reader who wants to know why a declaration works this way looks at its doc block, while a `//` or `/* */` inside a body or a style block is easy to miss and drifts from the code. Keep an inline comment for a technical trap only: a line that looks wrong and would be "fixed" into a bug without it.
- No HTML comment `<!-- -->` in markup (Svelte, Twig, HTML), technical traps included: it can reach the page sent to the browser, and the reason belongs in the doc block of the script behind the markup. A Svelte component's JSDoc sits at the top of its `<script>`.
- No comment that repeats the code or narrates a change ("now", "used to", "fixed"): the git history owns that. Commented-out code goes. A comment whose subject changes behaviour is updated in the same commit.

```ts
/**
 * Counts the words in a single string, ignoring surrounding whitespace.
 *
 * @param value - The text to measure.
 * @returns The number of whitespace-separated words.
 * @author Claude
 */
const countWords = ( value: string ): number =>
{
    const trimmed = value.trim();
    if ( trimmed === "" ) return 0;

    return trimmed.split( /\s+/ ).length;
};
```

## Style shared by every language

- `.editorconfig`: UTF-8, **4 spaces**, **LF**, final newline, **120 columns**, trailing whitespace trimmed. An old file still indented with tabs is converted when modified, unless the project says otherwise. In a repository with mixed line endings, keep the file's own.
- **Legacy**: some older files or configs still use tabs or other limits (`phpcs.xml` of an older project, for example). `.editorconfig` is the truth for new code; a legacy file is converted only when you modify it, and untouched files are never reformatted. Keep a legacy config working until it is aligned on purpose.
- **Allman braces** (opening brace on its own line) in TypeScript, Svelte, SCSS and most PHP.
- **Imports and `use` statements as a staircase**, so every author reaches the same order and a diff shows only real changes: ordered from the shortest statement to the longest, whatever the module they come from, type imports included. Equal lengths are sorted alphabetically, so the result never depends on the file's history. A multi-line statement counts as a whole and sinks to the bottom of its group. A side effect import (`import "../app.css";`) stays at the top of its group, since its position decides when it runs; a run of side effect imports whose order is load bearing (one stylesheet overriding the next) keeps the order it needs. A blank line starts a new staircase, to set groups apart (components apart from the rest, for example). The same rule applies to dependency lists in `composer.json` and `package.json`.
- **Clarity over shortcuts**: extract a long expression or a complex condition into a named constant. A named boolean beats a clever condition, and a regular expression reads better behind a name than inline inside a call.

```ts
const hasQuestion = question.trim() !== "";
const isBusy = status === "generating";

if ( !hasQuestion || isBusy ) return;
```
