# AGENTS.md

Next.js 16 (App Router, React 19) headless blog frontend that renders content from a WordPress REST API. Package name is `bloodfang`.

## Commands

Use npm (`package-lock.json` is the lockfile; `pnpm-lock.yaml` was removed; ignore README's template wording):

- `npm run dev` — Next dev server on port 3000
- `npm run build` — production build
- `npm run lint` — ESLint flat config (`eslint-config-next`)
- `npm test` — Vitest. Single file: `npm test -- --run src/lib/api/posts.api.spec.ts`
- `npm run test:watch` — currently runs `vitest run` (one-shot), not watch mode
- `npm exec -- tsc --noEmit` — typecheck (no npm script for this)

Tooling is mid-migration from Jest to Vitest: `jest.config.ts`/`jest.setup.ts` are gone, `@types/jest`/`jest` deps were removed, and no `vitest.config.*` exists yet. Current verification caveats:

- `npm test` fails on `@testing-library/jest-dom` (`expect is not defined`) because Vitest globals/jsdom/setup are not configured.
- `tsc --noEmit` fails on stale `.next/types/validator.ts` (references deleted `src/app/posts/[id]/page`) and on `describe`/`it`/`expect` types in `*.spec.ts`.
- `npm run lint` fails on empty `PostQuery`/`TagQuery`/`CategoryQuery` interfaces (`@typescript-eslint/no-empty-object-type`) plus a warning in generated `coverage/`.

## Setup / environment

- Requires `.env` with `BLOG_URL` (WordPress REST root, e.g. `https://host/wp-json`). `.env` is gitignored and present locally; API modules read `process.env.BLOG_URL` at module load.
- `API_SECRET` is in `.env` but unused in source.
- No CI workflows or pre-commit hooks in this repo.

## Architecture

- `src/app/` — App Router pages. `/` and `/page/[page]` list posts; `/posts/[slug]` renders a post; numeric slugs redirect to the canonical slug inside `findPost` (`next/navigation` `redirect`). `params` is a Promise and must be awaited (Next 16 style).
- `src/lib/api/` — WordPress REST clients (`posts`, `categories`, `tags`, `users`, `site-meta`) plus `query.util.ts` for query-string serialization. Re-exported from `src/lib/api/index.ts`.
- `src/lib/components/` — server components; `src/lib/components/posts/` holds post-specific pieces. All are re-exported from barrel `index.ts` files; add new components to the relevant barrel.
- `src/testing/` — `@faker-js/faker`-based fixture factories (`postFixture`, `Fixture<T>` type) for tests.
- `src/styles/` — Tailwind v4 (`@import 'tailwindcss'` in `globals.css`, no `tailwind.config`), plus per-component plain CSS files imported directly by the components that use them.

## Gotchas

- Components are async server components with no `'use client'`; next/image remote hosts are unrestricted (`hostname: '**'` in `next.config.ts`).
- WordPress HTML is rendered with `dangerouslySetInnerHTML`; post body content passes through `renderContent` (`stripFigureBreaks` via `node-html-parser` then archive-link rewriting in `src/lib/components/posts/post-body.tsx`). Keep that pipeline when rendering WP HTML.
- Path alias `@/*` maps to `src/*` in `tsconfig.json`; Jest's old `moduleNameMapper` equivalent is gone with Jest, so any new Vitest config must define the alias.
- `findPost` also works with a numeric post ID, triggering a redirect — calling it from tests/pages can throw a Next redirect; account for that.
