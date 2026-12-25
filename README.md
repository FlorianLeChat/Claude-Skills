# 🧰 Claude Skills

## In French

> [!IMPORTANT]
> Le code du projet est aussi hébergé sur mon instance GitLab personnalisée, accessible à [cette adresse](https://git.florian-dev.fr/floriantrayon/Claude-Skills). Le dépôt GitHub est un miroir du dépôt GitLab, **mis à jour automatiquement**.
>
> **Les contributions publiques restent sur GitHub et sont les bienvenues** ; les pull requests validées y seront ensuite transférées manuellement sur GitLab pour être intégrées. 🙂

### Introduction

Ce dépôt rassemble une collection de [skills](https://docs.claude.com/en/docs/claude-code/skills) utilitaires pour [Claude Code](https://www.claude.com/product/claude-code), pensés pour mes projets personnels. Chaque skill est un dossier contenant un fichier `SKILL.md` et, au besoin, des fichiers de référence chargés à la demande. 😏

L'objectif est simple : écrire une seule fois les règles communes à tous mes dépôts plutôt que de les recopier dans chaque `CLAUDE.md`. Ces derniers ne gardent alors que ce qui est propre à leur projet et s'appuient sur les skills d'ici pour le reste. ✨

### Skills disponibles

- `coding-conventions` : conventions de code transverses à tous les projets et à tous les langages (méthode de travail, commits, typographie, commentaires, style), avec des références détaillées pour TypeScript, Svelte et SvelteKit (`references/typescript-svelte.md`) et pour PHP et Symfony (`references/php-symfony.md`).
- `branding-generation` : logo d'un dépôt dans un style maison d'autocollant (motif tiré de ce que fait le projet, liseré blanc et contour encré), en variantes claire et sombre au format SVG et WebP, avec les favicons et l'emoji du README qui en découlent ; logos de référence dans `references/examples.md` et recettes de rendu dans `references/construction.md`.
- `project-screenshots` : captures de présentation des projets refaites depuis leur site en production (en anglais et en thème sombre quand le site le permet), puis synchronisées entre les README et les vignettes du portfolio ; registre des projets dans `scripts/projects.mjs` et outil de capture dans `scripts/screenshots.mjs`.

### Installation

- Cloner le dépôt ;
- Rendre chaque skill visible par Claude Code en créant une jonction (Windows) ou un lien symbolique (Linux, macOS) dans `~/.claude/skills/` vers son dossier, par exemple `New-Item -ItemType Junction -Path "$HOME\.claude\skills\coding-conventions" -Target "<dépôt>\coding-conventions"` ;
- Faire référence au skill depuis le `CLAUDE.md` d'un projet pour que Claude le charge avant de travailler.

## In English

> [!IMPORTANT]
> The project's code is also hosted on my custom GitLab instance, available at [this address](https://git.florian-dev.fr/floriantrayon/Claude-Skills). The GitHub repository is a mirror of the GitLab repository, **automatically kept up to date**.
>
> **Public contributions remain on GitHub and are welcome**; validated pull requests will then be manually transferred to GitLab to be integrated. 🙂

### Introduction

This repository gathers a collection of utility [skills](https://docs.claude.com/en/docs/claude-code/skills) for [Claude Code](https://www.claude.com/product/claude-code), designed for my personal projects. Each skill is a folder holding a `SKILL.md` file and, when needed, reference files loaded on demand. 😏

The goal is simple: write the rules shared by all my repositories once rather than copying them into every `CLAUDE.md`. Those files then keep only what is specific to their project and rely on the skills from here for the rest. ✨

### Available skills

- `coding-conventions`: coding conventions shared by every project and every language (working method, commits, typography, comments, style), with detailed references for TypeScript, Svelte and SvelteKit (`references/typescript-svelte.md`) and for PHP and Symfony (`references/php-symfony.md`).
- `branding-generation`: logo of a repository in a sticker house style (a motif drawn from what the project does, a white die-cut border and an ink outline), in light and dark SVG and WebP variants, with the favicons and README emoji that follow from it; reference logos in `references/examples.md` and rendering recipes in `references/construction.md`.
- `project-screenshots`: presentation screenshots of the projects, retaken from their production sites (in English and dark theme when the site allows it), then kept in sync between the READMEs and the Portfolio thumbnails; project registry in `scripts/projects.mjs` and capture tool in `scripts/screenshots.mjs`.

### Setup

- Clone the repository ;
- Make each skill visible to Claude Code by creating a junction (Windows) or a symbolic link (Linux, macOS) in `~/.claude/skills/` pointing to its folder, for example `New-Item -ItemType Junction -Path "$HOME\.claude\skills\coding-conventions" -Target "<repository>\coding-conventions"` ;
- Reference the skill from a project's `CLAUDE.md` so Claude loads it before working.
