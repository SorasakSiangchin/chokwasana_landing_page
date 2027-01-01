import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
       //  py-12 sm:px-8 lg:px-10 lg:py-16
      className="scroll-mt-24 mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-16 lg:pt-20"
    >
      <div
        data-reveal=""
        className="flex flex-col justify-between gap-7 rounded-[26px] bg-ink px-6 py-8 text-surface sm:px-10 lg:flex-row lg:items-center"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent-light">
            โชควาสนา
          </p>
          <h2 className="mt-3 font-serif text-4xl tracking-tighter sm:text-5xl">
            ให้เราช่วยเลือกหินที่ใช่
          </h2>
        </div>
        <Link
          href="/contact"
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-surface px-6 text-sm font-semibold text-ink transition hover:bg-accent-light"
        >
          ปรึกษาเรา <ArrowUpRight aria-hidden="true" className="ml-4" size={16} />
        </Link>
      </div>
    </section>
  );
}
