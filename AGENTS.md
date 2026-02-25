# AGENTS.md

## Cursor Cloud specific instructions

### Project overview

CoachingAI ("WORK IS AWESOME") is a single Next.js 15 application (no monorepo). It provides AI-powered personal coaching with daily check-ins, belief analysis, coaching chat, dashboards, and knowledge management. All persistent data is stored in browser `localStorage` — there is no database.

### Running the app

- `npm run dev` starts the dev server on port 3000.
- No database or Docker is needed.
- AI features (coaching chat, belief analysis/transformation, insight generation) require `OPENAI_API_KEY` in `.env.local`. Core features (check-ins, dashboards, settings) work without it.

### Available npm scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Next.js dev server (port 3000) |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint via `next lint` |
| `npm run type-check` | Run `tsc --noEmit` |

### Environment variables

Copy `.env.example` to `.env.local`. Only `OPENAI_API_KEY` is required for AI features. See `.env.example` for the full list.

### Non-obvious caveats

- There is no test framework configured (no unit/integration tests exist).
- ESLint warnings about `react-hooks/exhaustive-deps` in `src/app/(app)/belief/page.tsx` are pre-existing; they do not block lint or build.
- Next.js 15.5 emits deprecation warnings about `next lint` and metadata `viewport`/`themeColor` — these are cosmetic and do not affect functionality.
- The app UI is in Japanese.
