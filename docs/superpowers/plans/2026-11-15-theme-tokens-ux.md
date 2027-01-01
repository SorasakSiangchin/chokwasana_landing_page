# Theme Tokens + UX Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace ~126 hardcoded hex colours with one Tailwind v4 `@theme` token set, and fix the header/card/type/error-copy UX papercuts, without changing the site's visual identity.

**Architecture:** Tokens live once in `app/globals.css` (`@theme` for colours, `@theme inline` for fonts that reference `next/font` CSS variables). Components use generated utilities (`bg-canvas`, `text-ink-muted`, …). A small node script (`scripts/check-theme.mjs`, `npm run check:theme`) is the "test": it fails on raw hex in components, on small type, on leaked "Google Sheets" copy, and on token contrast pairs below WCAG AA. The repo has no test runner; adding one is out of scope.

**Tech Stack:** Next 16.3.5, React 19, Tailwind v4 (`@tailwindcss/postcss`), lucide-react, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-11-15-theme-tokens-ux-design.md`

## Global Constraints

- No new dependencies. No dark mode. No copy changes except the two error messages.
- Headings keep Noto Serif Thai (`font-serif`); body switches to Noto Sans Thai (user chose option A).
- Body/meta text >= 12px; eyebrow/label text >= 11px. No `text-[9px]`, `text-[10px]`, `text-[0.58rem]`, `text-[0.7rem]` anywhere in `app/`.
- All small text >= 4.5:1, large/bold logo text >= 3:1 against its background.
- `html`/`body`/`main` background is `canvas #f6f3ee` (was `#efe7dc` on html/body).
- `app/stone-landing.tsx` and `app/_components/landing/StorySection.tsx` are dead code: do not migrate, do not delete.
- Do not `git commit` unless the user has said to; when committing, stage only the paths listed in the task (the working tree contains many unrelated staged/untracked files).

## Token contract (every task uses these exact names)

Colour tokens in `@theme` (`--color-<name>`), usable as `bg-<name>`, `text-<name>`, `border-<name>`, `from-<name>/80`, etc.

| token | hex | replaces / role |
|---|---|---|
| `canvas` | `#f6f3ee` | page bg, header bg, `#efe7dc` on html/body, `#f7f1e6` (/contact) |
| `section` | `#efebe5` | Collection/Location/Video section bg |
| `surface` | `#f8f5f0` | cards, chips, `#fff9f0` (/contact) |
| `sand` | `#efe7dc` | hover bg, `::selection` bg stays `accent-soft` |
| `sand-deep` | `#e9dfd3` | chip hover/active bg, `#e8dfd4`, `#e6d8c5` |
| `placeholder` | `#ddd4c9` | image placeholder bg, `#ddd3c8`, `#d7cec2`, skeleton uses `line-strong` |
| `line` | `#ded5ca` | borders, `#e1d9d0` |
| `line-strong` | `#d4c8bc` | chip borders, skeletons |
| `line-hover` | `#8f7866` | hover borders |
| `rule` | `#b8a99a` | logo dash |
| `ink` | `#1d1b19` | primary text/buttons, `#1b1917` |
| `ink-warm` | `#2f2924` | `#2f2722`, `#332b25` |
| `ink-deep` | `#171411` | hero/gallery/video overlays |
| `ink-soft` | `#655b53` | nav/secondary text, `#635950` |
| `ink-muted` | `#6b625b` | meta text, `#74695f`, `#71665d`, `#715c4d` |
| `bronze` | `#5f4938` | active chip text, `#714b35`, `#4f4740` |
| `accent` | `#a97b43` | logo (was `#b8894f`), `#a16f43` |
| `accent-hover` | `#8f653b` | logo hover |
| `accent-strong` | `#80624d` | hover/CTA/focus outline, `#8a624a` |
| `accent-text` | `#8a5f43` | small eyebrow/icon text, `#a2775b`, `#8a654d` |
| `accent-soft` | `#d9c7af` | `::selection`, soft accent bg |
| `accent-light` | `#d5af8e` | accent on dark (footer/contact CTA hover) |
| `hero-accent` | `#f0c99d` | hero eyebrow/em/hover |
| `brand-line` / `brand-line-hover` | `#06C755` / `#05b64d` | LINE bubble |
| `brand-facebook` / `brand-facebook-hover` | `#0866FF` / `#0757d8` | Facebook bubble |

Font tokens: `--font-sans` -> `var(--font-body)` (Noto Sans Thai), `--font-serif` -> `var(--font-root)` (Noto Serif Thai), declared in `@theme inline`.

## Review Focus

1. Mobile menu: tapping the toggle button while open must close it once (outside-click handler must not fight the button's own onClick).
2. Active nav section: at page top (hero visible) nothing is active; on `/contact` nothing is active; fast scroll never leaves two items active.
3. Opacity modifiers on tokens (`bg-canvas/80`, `from-ink-deep/80`, `bg-surface/90`) must compile — verified by `next build` and by the header still being translucent.
4. Category/product fetch failure still renders with `role="alert"` and the new copy (no "Google Sheets").
5. Font fallback: if Noto Sans Thai fails to load, Thai text still renders (system fallback `"Leelawadee UI", Tahoma, sans-serif` kept in the stack).

---

### Task 1: Theme foundation + check script

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`, `package.json`, `.gitignore`
- Create: `scripts/check-theme.mjs`

**Interfaces:**
- Produces: the colour/font tokens above; `npm run check:theme` (exit 1 with a list of violations); layout exposes `--font-body` CSS variable on `<html>`.

- [ ] **Step 1: Write `scripts/check-theme.mjs`.** Node ESM, no dependencies. It must: (a) parse `--color-<name>: #hex;` pairs from `app/globals.css`; (b) fail if any `.ts/.tsx` under `app/` (excluding `app/stone-landing.tsx`, `app/_components/landing/StorySection.tsx`) contains `/#[0-9a-fA-F]{6}\b/`, printing `file:line`; (c) fail on `text-\[(9|10)px\]` and `text-\[0\.\d+rem\]`; (d) fail on `Google Sheets` in `app/_components`; (e) fail if a contrast pair below is under its minimum (WCAG relative-luminance formula). Pairs `[fg, bg, min]`: `ink/canvas 4.5`, `ink-soft/canvas 4.5`, `ink-muted/canvas 4.5`, `ink-muted/section 4.5`, `ink-muted/surface 4.5`, `accent-text/canvas 4.5`, `accent-text/section 4.5`, `accent-strong/canvas 4.5`, `accent/canvas 3`, `accent-light/ink 4.5`, `hero-accent/ink-deep 4.5`.
- [ ] **Step 2: Add `"check:theme": "node scripts/check-theme.mjs"` to `package.json` scripts; append `.superpowers/` to `.gitignore`.**
- [ ] **Step 3: Run `npm run check:theme`.** Expected: FAIL listing >100 raw-hex lines, small-type lines, "Google Sheets" lines, and contrast pairs "token not found" (tokens not yet defined).
- [ ] **Step 4: Rewrite `app/globals.css`:** `@import "tailwindcss";` first line; then `@theme { …colour tokens from the table… }` and `@theme inline { --font-sans: var(--font-body), "Leelawadee UI", Tahoma, sans-serif; --font-serif: var(--font-root), "Leelawadee UI", Georgia, serif; }`; keep the base rules, but `html`/`body` background -> `var(--color-canvas)`, `body` colour -> `var(--color-ink)`, `::selection` -> `accent-soft` bg / `ink` text. Remove the old `:root` font block.
- [ ] **Step 5: In `app/layout.tsx`** add `Noto_Sans_Thai` from `next/font/google` (`subsets: ["latin","thai"]`, `display: "swap"`, `variable: "--font-body"`), add its `.variable` to the `<html>` className, and change `<main>`/sticky wrapper hex classes to token utilities (`bg-canvas text-ink`, `border-line bg-canvas/80`).
- [ ] **Step 6: Run `npm run check:theme`.** Expected: contrast pairs all PASS; remaining failures are only raw-hex/small-type/"Google Sheets" lines in files owned by Tasks 2–4 (layout.tsx and globals.css no longer listed).
- [ ] **Step 7: Run `npm run build`.** Expected: succeeds. (Commit if the user has approved: `git add app/globals.css app/layout.tsx package.json .gitignore scripts/check-theme.mjs`.)

### Task 2: Header, Footer, SocialContactBubbles (+ header UX)

**Files:**
- Modify: `app/_components/Header.tsx`, `app/_components/Footer.tsx`, `app/_components/SocialContactBubbles.tsx`
- Create: `app/_components/useActiveSection.ts`

**Interfaces:**
- Consumes: token utilities from Task 1.
- Produces: `export function useActiveSection(ids: string[]): string | null` — client hook; `IntersectionObserver` on `document.getElementById(id)` for each id (rootMargin `-30% 0px -60% 0px`), returns the id currently intersecting or `null`; returns `null` when `window.location.pathname !== "/"`; disconnects on unmount.

- [ ] **Step 1: Run `npm run check:theme`** and note the violating lines in these three files (expected: FAIL).
- [ ] **Step 2: Migrate colours** in the three files using the token table (`#b8894f` logo -> `text-accent`, hover `text-accent-hover`; `#80624d` -> `accent-strong`; LINE/Facebook bubbles -> `bg-brand-line hover:bg-brand-line-hover`, `bg-brand-facebook hover:bg-brand-facebook-hover`; the SVG `fill="#06C755"` on the LINE `<text>` -> `className="fill-brand-line"`; focus outline `#a2775b` -> `outline-accent-text`).
- [ ] **Step 3: Header type floor:** tagline `text-[0.58rem]`/`sm:text-[0.7rem]` -> `text-[11px]`; CTA `text-[10px] sm:text-xs` -> `text-xs`; desktop nav `text-xs` -> `text-sm`.
- [ ] **Step 4: Implement `useActiveSection`** per the interface above in `app/_components/useActiveSection.ts`.
- [ ] **Step 5: Header active state:** `const active = useActiveSection(["collection","location","contact"])`; desktop nav link whose section id equals `active` gets `text-ink font-semibold border-b-2 border-accent-strong` and `aria-current="location"`; others unchanged.
- [ ] **Step 6: Shared scroll handler:** desktop and mobile links for "แผนที่ร้าน" and "ติดต่อ" call `handleSectionLinkClick(event, "location" | "contact")` exactly like "สินค้า" does (mobile links no longer use bare `closeMenu`).
- [ ] **Step 7: Outside click:** while `isMenuOpen`, a `useEffect` registers a `pointerdown` listener on `document` that calls `closeMenu()` when the event target is outside the `<header>` element (use a ref on `<header>`); cleanup on close/unmount. Escape handling stays as is.
- [ ] **Step 8: Verify.** `npm run check:theme` shows no violations for these files; `npm run lint` clean; `npm run dev`, open at 375px width: open menu, tap outside -> closes, tap toggle while open -> closes once; at 1280px scroll through Collection -> Location -> Contact and the matching nav item underlines, none is active at page top or on `/contact`. (Commit if approved: stage the four paths above.)

### Task 3: Landing sections

**Files:**
- Modify: `app/_components/landing/HeroSection.tsx`, `CollectionSection.tsx`, `LocationSection.tsx`, `ProjectGallerySection.tsx`, `VideoSection.tsx`, `ContactSection.tsx` (all under `app/_components/landing/`)

**Interfaces:**
- Consumes: token utilities from Task 1.
- Produces: nothing later tasks use.

- [ ] **Step 1: Run `npm run check:theme`**; note violations in these six files (expected: FAIL).
- [ ] **Step 2: Migrate colours** per the token table. Eyebrow `text-[#a2775b]` -> `text-accent-text`; error/meta `#74695f` -> `text-ink-muted`; chip states keep their structure (`border-ink bg-ink text-white` active, `border-line-strong bg-surface text-ink-soft hover:bg-white hover:border-line-hover` inactive); gradients `from-[#171411]/80` -> `from-ink-deep/80`; hero eyebrow/em `text-hero-accent`.
- [ ] **Step 3: Type floor:** every `text-[10px]`/`text-[9px]` eyebrow in these files -> `text-[11px]` (Hero's `text-[9px] … sm:text-[10px]` -> `text-[11px]`).
- [ ] **Step 4: CollectionSection:** delete the `MoveUpRight` badge `<span>` (and the unused `MoveUpRight` import); change error copy to `โหลดข้อมูลหมวดหมู่ไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง` and `โหลดข้อมูลสินค้าไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง`, both keeping `role="alert"`. Check Gallery/Video for any other user-facing "Google Sheets" text and reword the same way.
- [ ] **Step 5: Verify.** `npm run check:theme` shows no violations for these files; `npm run lint` clean; in `npm run dev` at 375px and 1280px the page looks unchanged apart from the intended changes (no arrow on cards, slightly darker eyebrows); temporarily block `/api/products` in DevTools and confirm the new alert copy appears. (Commit if approved: stage the six paths.)

### Task 4: /contact page

**Files:**
- Modify: `app/contact/page.tsx`, `app/_components/view/ContactImage.tsx`

**Interfaces:**
- Consumes: token utilities from Task 1.

- [ ] **Step 1: Screenshot `/contact` at 375px and 1280px before changing anything** (for the before/after comparison).
- [ ] **Step 2: Migrate by this mapping:** `#f7f1e6`->`canvas`, `#fff9f0`->`surface`, `#e6d8c5`->`sand-deep`, `#2f2722`->`ink-warm`, `#715c4d`->`ink-muted`, `#8a624a`->`accent-strong`, `#714b35`->`bronze`, `#a16f43`->`accent`. Apply the type floor to any `text-[9px|10px]`.
- [ ] **Step 3: Verify.** `npm run check:theme` -> no violations (only the two excluded dead files still hold hex); compare against the Step 1 screenshots — layout identical, colours within the same warm family; keyboard-tab through the form/links and confirm focus outlines are visible.
- [ ] **Step 4: Final gate:** `npm run check:theme` (exit 0), `npm run lint` (clean), `npm run build` (succeeds). (Commit if approved: stage the two paths.)
