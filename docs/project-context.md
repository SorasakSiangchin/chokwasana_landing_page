# Project context

Non-obvious facts about this system. Upkeep rules are in `CLAUDE.md`.

## Env (names only; never read `.env*`)
- `CONTACT_01`, `CONTACT_02` (shop phones), `LINE_OA_URL`, `FACEBOOK_PAGE_URL`: server-only, read in `app/site-data.ts`. Import it from Server Components only; a client component would get empty values.
- Pages are prerendered, so every value here is fixed at build time: changing one needs a rebuild or redeploy.
- A missing contact value raises no error: its buttons disappear (footer included), and `ContactButtons` links to `/contact` without `LINE_OA_URL`. Check env before treating this as a bug.
- `GOOGLE_MAPS_EMBED_URL`: server-only; without it the location section has no map.
- `NEXT_PUBLIC_SITE_URL`: unset or localhost means an empty sitemap and no JSON-LD or OG images, on purpose (`app/lib/seo.ts`).
- `CONTACT_TIKTOK_URL`: read but unused; the TikTok entry is commented out.

## Deploy (Cloudflare)
- Build and deploy commands are set in the Cloudflare dashboard, not in the repo. Use `npm`/`npx`, never `yarn`: `npx opennextjs-cloudflare build`, then `npx opennextjs-cloudflare deploy`.
- Both commands are required: `next build` alone does not create `.open-next/`, and the OpenNext deploy step fills the page cache. Without cache hits every request runs the Next server, which can exceed the Free plan's 10 ms CPU limit (error 1102).
- `.env*` is not in the clone. Set each env name in the dashboard twice: under Build (prerendered pages read it there) and under runtime "Variables and Secrets" as type Secret (a plain variable is wiped by the next `wrangler deploy`).

## URLs and SEO
- Renaming a stone `id` or a category `slug` (`src/data/stones.ts`) needs a permanent redirect in `next.config.ts`, so shared links and search results keep working.
- `shop.address` in `app/site-data.ts` is deliberately `undefined`, which keeps the shop JSON-LD off. Fill it only with the owner's exact Google Business Profile address.

## Landing motion and gallery
- `ScrollReveal` collects `[data-reveal]` once on mount; elements rendered later get no reveal. Its keyframes animate `transform`, so keep other transforms and animations off those elements.
- Gallery stage photos are picked in `featuredCrops` (`app/_components/landing/project-gallery-data.ts`). The page and the lightbox share the `orderedGalleryItems` index, featured first.

## Design decisions
- Direction: minimal and modern with lively motion, one dominant photo. A scattered 8-photo editorial layout was rejected (2027-01-02) as busy and plain.
- No dark mode or theme toggle (owner's choice).

## Traps
- npm only (`package-lock.json`). A `yarn.lock` makes the deploy build switch to Yarn 4, which fails its immutable install on a lockfile it has to rewrite.
- Unused legacy, do not copy from: `app/stone-landing.tsx`, `app/_components/landing/StorySection.tsx`, and `products` in `app/site-data.ts`. The first two are exempt from `check:theme` and still use raw hex.
- `scripts/*.test.mjs` run TypeScript with plain Node, so any module a test imports cannot use runtime `@/` path aliases.


ความปลอดภัย: ควรทำทันที
URL ของ origin มี GitHub token ฝังอยู่ และคำสั่งที่ผมรันแสดง token นั้นออกมาในแชทนี้แล้ว

เข้า GitHub > Settings > Developer settings > Personal access tokens แล้ว revoke token นั้น
ตั้ง remote ใหม่ด้วย git remote set-url origin https://github.com/SorasakSiangchin/chokwasana_landing_page.git
ครั้งต่อไปที่ push ให้ login ผ่าน credential manager แทนการใส่ token ใน URL

ให้ผม commit ไฟล์ที่แก้ใน branch dev/arm_kung เลยไหม (ยังไม่ push และไม่รวมไฟล์ใน error_log)?