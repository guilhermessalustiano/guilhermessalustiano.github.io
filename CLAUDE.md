# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Single-page personal portfolio built with React 19 + TypeScript + Vite 8 + Tailwind CSS v4. No router, no backend, no test suite. Code comments and user-facing defaults are in Portuguese (pt-BR); keep that convention.

## Commands

- `npm run dev` — Vite dev server (`.claude/launch.json` defines a `dev` config on port 5173)
- `npm run build` — type-check (`tsc -b`) then build to `dist/`
- `npm run lint` — oxlint (config in `.oxlintrc.json`; react, typescript, oxc plugins)
- `npm run preview` — serve the built `dist/`

There is no test runner; `npm run build` is the type-check gate. `tsconfig.app.json` enables `noUnusedLocals`/`noUnusedParameters`, `verbatimModuleSyntax` (use `import type` for types) and `erasableSyntaxOnly` (no enums/namespaces/parameter properties).

## Architecture

- **Composition**: `main.tsx` wraps `<App>` in `LanguageProvider`; `App.tsx` stacks `Header`, the page sections (`Hero`, `About`, …) and `Footer`. New sections are added to `App.tsx` and given an `id` matching the anchor in `Nav.tsx` (`#sobre`, `#projetos`, `#contato`; `#contato` is the `<footer>` itself, which doubles as the contact section).
- **i18n** (`src/i18n/`): no library. `translations.ts` holds a `pt` and `en` object; the `Translation` type is derived from `pt`, and `satisfies Record<Language, unknown>` is used, so **every new string must be added to both languages** with matching shape. Components read strings via `useLanguage().t`. Language persists in `localStorage['lang']`, default `pt`.
- **Theme**: dark by default (`class="dark"` on `<html>`). Tailwind's `dark:` variant is redefined in `src/index.css` to key off the `.dark` class, toggled by `ThemeToggle` and persisted in `localStorage['theme']`.
- **No-flash bootstrap**: an inline script in `index.html` applies the saved theme and `lang` before React mounts. If you change storage keys or defaults, update both that script and the corresponding React code (`ThemeToggle.tsx`, `LanguageProvider.tsx`).
- **Styling**: Tailwind v4 via `@tailwindcss/vite` — no `tailwind.config.js`; theme tokens live in the `@theme` block of `src/index.css` (`--color-accent`, `--font-sans`). Use the custom `page-x` utility for consistent horizontal page padding. The header is sticky, so `scroll-padding-top` is set on `html` for anchor jumps.
- **Content config** (`src/config/`): `skills.ts` (skill groups — group keys must have matching labels in `translations.*.about.groups`) and `social.ts` (links). Shared SVG icons live in `components/icons.tsx`. Static assets go in `public/` (e.g. `/images/foto_perfil.jpeg`).
