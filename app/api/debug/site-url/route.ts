import { siteUrl } from "@/app/lib/seo";

export function GET() {
  return Response.json({
    raw: process.env.NEXT_PUBLIC_SITE_URL ?? null, // ค่าจาก env ตรงๆ, ไม่ได้ตั้งจะเป็น null
    parsed: siteUrl ?? null, // ค่าที่ SEO ใช้จริง. เป็น null ถ้าเป็น localhost, 127.0.0.1 หรือ URL ผิดรูปแบบ เช่น ไม่มี https://
  });
}
