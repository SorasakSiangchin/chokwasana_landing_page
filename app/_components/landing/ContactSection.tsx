import { ArrowUpRight, Clock, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
// Reads non-public env vars: only render from a Server Component.
import { contactMethods, shop } from "../../site-data";
import styles from "./ContactSection.module.css";

const buttonClassName =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light motion-reduce:transition-none";
const primaryClassName = `${buttonClassName} bg-surface text-ink hover:bg-accent-light`;

export default function ContactSection() {
  const lineUrl = contactMethods.find(({ id }) => id === "line")?.href;
  const phoneHref = contactMethods.find(({ id }) => id === "phone-1")?.href;

  return (
    <section
      id="contact"
      className="scroll-mt-24 mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pt-20"
    >
      <div
        data-reveal=""
        className="overflow-hidden rounded-[26px] bg-ink text-surface lg:grid lg:grid-cols-2"
      >
        <div className="relative aspect-4/3 overflow-hidden sm:aspect-video lg:order-last lg:aspect-auto lg:min-h-128">
          <div className={`absolute inset-0 ${styles.photo}`}>
            <Image
              src="/Inspirations/inspire_28.jpg"
              alt="น้ำตกหินหลายชั้นไหลลงบ่อล้อมด้วยต้นไม้เขียว"
              fill
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 xl:px-14">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-light">
            โชควาสนา
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl tracking-tighter sm:text-5xl">
            ให้เราช่วยเลือกหินที่ใช่
          </h2>
          <p className="mt-4 text-sm leading-7 text-surface/75 sm:text-base">
            บอกพื้นที่ที่จะใช้ หรือส่งรูปมาให้เราดูได้เลย
          </p>
          <p className="mt-2 flex items-center gap-2 text-sm text-surface/75">
            <Clock aria-hidden="true" size={16} className="shrink-0 text-accent-light" />
            {shop.hours}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {lineUrl ? (
              <a href={lineUrl} target="_blank" rel="noopener noreferrer" className={primaryClassName}>
                <MessageCircle aria-hidden="true" size={18} />
                แชตทาง LINE
              </a>
            ) : (
              <Link href="/contact" className={primaryClassName}>
                ปรึกษาเรา
                <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            )}
            {phoneHref && (
              <a
                href={phoneHref}
                className={`${buttonClassName} border border-surface/35 hover:border-surface hover:bg-surface/10`}
              >
                <Phone aria-hidden="true" size={18} />
                โทรหาร้าน
              </a>
            )}
          </div>

          {lineUrl && (
            <Link
              href="/contact"
              className="mt-3 inline-flex min-h-11 w-fit items-center gap-1.5 self-center text-sm font-semibold text-accent-light underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-light sm:self-start"
            >
              ช่องทางติดต่ออื่น
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
