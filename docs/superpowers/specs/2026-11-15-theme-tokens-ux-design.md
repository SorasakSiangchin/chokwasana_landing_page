# Theme tokens + UX polish — design

## Intent
Site has no theme system: 126 hardcoded hex values across 15 files, three different page backgrounds, tiny text, some low-contrast text. Goal: one source of truth for colour/type in Tailwind v4 `@theme`, and fix the UX papercuts found in review. Visual identity (warm stone palette, serif headings) stays.

## Goals
- All colours come from tokens defined once in `app/globals.css` `@theme`; no raw hex in components (except brand colours of LINE/Facebook, also tokenised).
- One page background, one section background, one surface colour.
- Body/meta text >= 12px; eyebrow labels >= 11px. Text meets WCAG AA (4.5:1) on its background.
- UX fixes (below) without changing layout structure.

## Non-goals / anti-goals
- No dark mode / theme toggle (user chose option A).
- No redesign, no new sections, no change to copy except the error message.
- Not moving product fetching to the server (separate task; offered later).
- Anti-goal: site looking visibly different at a glance.

## Constraints
- Next 16, React 19, Tailwind v4 (`@tailwindcss/postcss`), lucide-react. No new dependencies.
- Thai text; Noto Serif Thai currently loaded via `next/font`.

## Approaches
1. **`@theme` tokens + utilities (chosen).** Define `--color-*` in `@theme`; components use `bg-canvas`, `text-ink`, etc. Trade-off: touches 15 files, but no runtime cost and idiomatic v4.
2. Plain CSS variables in `:root` + `bg-[var(--x)]` in components. Works, but verbose, no autocomplete-style utilities.
3. Leave hex, only fix contrast. Smallest, but does not deliver a theme system.

## Design
**Tokens** (values start from current palette; marked * = my call)
- `canvas #f6f3ee` page · `surface #f8f5f0` cards · `section #efebe5` · `sand #efe7dc` (hover/chip bg) *unifies body/html bg to `canvas`*
- `line #ded5ca`, `line-strong #d4c8bc`
- `ink #1d1b19` (17:1), `ink-soft #655b53` (6.0:1), `ink-muted #6b625b` (5.0:1; was `#74695f` = 4.5:1, borderline) *
- `accent #a97b43` for logo (3.4:1, passes large-text 3:1; was `#b8894f` = 2.8:1) *, `accent-strong #80624d` (hover/CTA, 5.1:1), `accent-text #8a5f43` for small eyebrow text (4.7:1; was `#a2775b` = 3.3:1, failed) *
- Contrast measured against `#efebe5`/`#f6f3ee` backgrounds (WCAG relative luminance).
- `hero-accent #f0c99d`, `footer-accent #d5af8e`, `skeleton #d4c8bc`
- `line-brand #06C755`, `facebook-brand #0866FF`

**globals.css:** move `@import "tailwindcss"` to line 1; add `@theme`; body uses tokens; fix `--font-sans` to point at a sans font.

**Fonts (decided by user in browser preview, option A):** headings stay Noto Serif Thai; body switches to Noto Sans Thai for readability at small sizes. Mockup: `.superpowers/brainstorm/466-1794749371/content/theme-tokens-overview.html`.

**UX fixes**
- Product card: remove the `MoveUpRight` badge (card is not a link).
- Header: active-section highlight on desktop nav; mobile menu closes on outside click; all three mobile links share the smooth-scroll handler; CTA text 10px -> 12px.
- Error copy: drop "Google Sheets" wording ("โหลดข้อมูลไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง").
- Replace `text-[9px]`, `text-[10px]`, `text-[0.58rem]`/`[0.7rem]` with the type floor.

## Addendum (found while planning, my calls)
- `/contact` (`app/contact/page.tsx`, `app/_components/view/ContactImage.tsx`) uses a second palette (`#f7f1e6`, `#8a624a`, `#714b35`, `#fff9f0`, `#e6d8c5`, `#715c4d`, `#a16f43`). Migrate it to the shared tokens by nearest match; its look shifts slightly.
- `app/stone-landing.tsx` and `app/_components/landing/StorySection.tsx` are imported nowhere (dead code, 1 line / 6 hex). Not migrated, excluded from the hex check, flagged for deletion — not deleted without the user's say-so.
- Any raw hex within a few RGB points of an existing token merges into that token (e.g. `#e1d9d0` -> `line`, `#635950` -> `ink-soft`).

## Left to builder
Exact darkened hex values (verify >= 4.5:1), file-by-file migration, `npm run lint` + `npm run build` must pass.
