# Project: ร้านหินโชคชวาสนา (Ornamental & Garden Stone Landing Page)

## Tech Stack & Constraints
- Framework: Next.js (App Router), TypeScript — pure setup, zero external UI/animation libraries.
- Styling: Pure CSS Modules (clean, lightweight, native CSS transitions/scroll-snap).
- Commands: `npm run dev` | `npm run build` | `npm run lint`

## UX/UI & Mobile-First Rules
- Mobile-First (375px–430px primary viewport): thumb-friendly tap targets (min 44px), smooth scrolling, zero horizontal overflow.
- Minimalist Aesthetic: earthy/natural neutral palette (off-white, warm gray, charcoal) so stone colors and textures stand out.
- Visual-First Layout: large, crisp stone photos take priority over text.
- Concise Copy (Thai): each stone card shows only:
  1. ชื่อหิน (Stone name)
  2. การใช้งานสั้นๆ (1–2 short tags/lines: เช่น ปูทางเดิน, โรยรอบต้นไม้, ตกแต่งสวนญี่ปุ่น, จัดตู้ปลา)
  3. ขนาด/สีเบื้องต้น (Brief size or tone, no long paragraphs)

## Essential Landing Page Sections
1. Hero: signature garden showcase photo + brief brand intro ("ร้านหินโชคชวาสนา") + primary CTA.
2. Category Filter / Quick Tabs: filter stones by garden use (เช่น หินโรยสวน, หินปูพื้น, หินก้อนใหญ่ตั้งโชว์).
3. Stone Gallery Grid: 1–2 columns on mobile, fast visual browsing, tap to view stone close-up & usage fit.
4. Trust & Delivery Info: brief bullets on sourcing/delivery area + store location/map link.
5. Sticky Mobile CTA: non-intrusive bottom bar or floating button for LINE Official & Tap-to-Call (`tel:`).

## Performance & Architecture
- Images: strictly use `next/image` with proper `sizes`, `webp/avif`, lazy loading below the fold, and `priority` only on Hero image (critical for 4G/5G mobile users).
- Data Separation: keep all stone items in a single static typed file (`src/data/stones.ts`) for easy editing without touching UI components.
- SEO: include Thai `<title>`, meta description, and OpenGraph tags in `layout.tsx`.

## Token & Output Efficiency
- Keep responses brief; skip lengthy explanations unless asked.
- Modify only requested files; do not refactor unrelated code.
- Ignore `.next/`, `node_modules/`, and `public/images/` when scanning.

## Compaction Rules
- When compacting context, preserve only: modified file paths, active architectural decisions, and pending tasks. Drop old debug logs and resolved errors.