# ร้านหินโชควาสนา: garden stone landing page

## Stack
- Next.js 16 App Router, TypeScript. No UI/animation libraries; icons from `lucide-react` only. Exception: `three` + `@react-three/fiber` for the 404 scene only, lazy-loaded.
- Tailwind v4. Use the `@theme` tokens in `app/globals.css`, not raw hex colors.
- Next.js APIs may differ from training data: check `node_modules/next/dist/docs/` before using them.
- Commands: `npm run dev|build|lint|check:theme`, `npm test`

## UI
- Mobile-first (375–430px): tap targets ≥44px, no horizontal overflow.
- Minimal, earthy neutral palette; large stone photos take priority over text.
- Thai copy. Stone cards show only: name, 1–2 short uses, brief size/tone.
- Keep on landing: hero + CTA, category filter, stone grid, project gallery, videos, delivery/location info, FAQ, non-intrusive sticky LINE/`tel:` CTA on mobile.

## Code
- Images: `next/image` with accurate `sizes`, WebP/AVIF; `priority` on the hero only, lazy below the fold.
- Stone data lives only in `src/data/stones.ts`.
- Every page needs a Thai title, meta description, and OpenGraph tags (helpers in `app/lib/seo.ts`).

## Project context
- `docs/project-context.md` holds non-obvious project facts. Read it before changing env/contact, stone ids or URLs, SEO, or landing motion/gallery. Skip it for small edits.
- When a task reveals or changes such a fact, update that file in the same task. Record only what the code does not show, would cause a wrong change or costly rediscovery, and will stay true.
- Never record progress, changelogs, file lists, secrets, env values, or phone numbers. A fact about one file goes in a code comment there.
- Keep it under 60 lines: edit or delete stale lines instead of appending.

## Workflow
- NEVER read `.env*` files in any environment, directly or via shell, searches, or scripts. No exceptions.
- Keep replies brief. Modify only what was requested; no unrelated refactors.
- Skip `.next/`, `node_modules/` (except the Next.js docs), and `public/` when scanning.
- When compacting, keep only modified file paths, active architectural decisions, and pending tasks.
