import { MoveDownRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import FourOhFour from "./_components/not-found/FourOhFour";
import { sharedOpenGraph, siteName } from "./lib/seo";

const title = "ไม่พบหน้าที่คุณหา";
const description =
  "หน้านี้อาจถูกย้าย หรือลิงก์ไม่ถูกต้อง เลือกดูหินจัดสวนของร้านโชควาสนา หรือติดต่อสอบถามได้";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...sharedOpenGraph, title: `${title} | ${siteName}`, description },
};

const ctaClassName =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong motion-reduce:transition-none";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center px-5 py-20 text-center sm:py-28">
      <div aria-hidden="true" className="flex w-full justify-center">
        <FourOhFour />
      </div>
      <span aria-hidden="true" className="mt-8 h-px w-12 bg-line-strong" />

      <h1 className="mt-8 text-xl font-medium sm:text-2xl">{title}</h1>
      <p className="mt-3 text-sm leading-7 text-ink-muted">
        หน้านี้อาจถูกย้าย หรือลิงก์ไม่ถูกต้อง
      </p>

      <div className="mt-8 flex w-full max-w-xs flex-col gap-2">
        <Link href="/#collection" className={`${ctaClassName} bg-ink font-semibold text-white hover:bg-accent-strong`}>
          เลือกดูหิน <MoveDownRight aria-hidden="true" size={18} />
        </Link>
        <Link href="/contact" className={`${ctaClassName} text-ink-muted hover:text-ink`}>
          ติดต่อสอบถาม
        </Link>
      </div>
    </section>
  );
}
