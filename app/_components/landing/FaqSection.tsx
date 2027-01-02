import { ArrowRight, MessageCircle, Navigation, Plus } from "lucide-react";
import Link from "next/link";
import { categoryPages, type StoneCategory } from "@/src/data/stones";
// Reads non-public env vars: only render from a Server Component.
import { contactMethods, shop } from "../../site-data";
import styles from "./FaqSection.module.css";

const pillClassName =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold text-bronze transition-colors hover:border-ink hover:bg-ink hover:text-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong motion-reduce:transition-none";
const linkClassName = `${pillClassName} mt-3 bg-surface`;

const categoryLink = (category: StoneCategory) => (
  <Link href={`/categories/${categoryPages[category].slug}`} className={linkClassName}>
    ดู{category}
    <ArrowRight aria-hidden="true" size={16} />
  </Link>
);

const questions = [
  {
    question: "ร้านอยู่ที่ไหน เปิดกี่โมง",
    answer: `ค้นหา “${shop.mapsName}” บน Google Maps ${shop.hours}`,
    link: (
      <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        <Navigation aria-hidden="true" size={16} />
        นำทางไปร้าน
      </a>
    ),
  },
  {
    question: "ส่งต่างจังหวัดไหม",
    answer: shop.delivery,
  },
  {
    question: "ขอราคาหินอย่างไร",
    answer: "แชต LINE หรือโทรหาร้าน แจ้งชนิดหินและพื้นที่ที่จะใช้",
    link: (
      <Link href="/contact" className={linkClassName}>
        ช่องทางติดต่อ
        <ArrowRight aria-hidden="true" size={16} />
      </Link>
    ),
  },
  {
    question: "หินแบบไหนใช้ปูทางเดิน",
    answer: "หินกาบ ใช้ปูทางเดินและกรุผนัง",
    link: categoryLink("หินกาบ"),
  },
  {
    question: "หินแบบไหนใช้โรยสวน",
    answer: "หินกรวด ใช้โรยสวนและทางเดิน ส่วนหินก้อนจิ๋วสีดำใช้โรยรอบต้นไม้ได้",
    link: categoryLink("หินกรวด"),
  },
  {
    question: "จัดน้ำตกในสวนใช้หินอะไร",
    answer: "หินน้ำตก ผิวลายชั้นโทนน้ำตาล",
    link: categoryLink("หินน้ำตก"),
  },
];

/** "Still stuck?" prompt. Outlined so the contact card below stays the main CTA. */
function AskUs({ className }: { className: string }) {
  const lineUrl = contactMethods.find(({ id }) => id === "line")?.href;

  return (
    <div className={className}>
      <p className="mb-3 text-sm text-ink-muted">ไม่เจอคำตอบที่ต้องการ?</p>
      {lineUrl ? (
        <a href={lineUrl} target="_blank" rel="noopener noreferrer" className={pillClassName}>
          <MessageCircle aria-hidden="true" size={16} />
          ถามทาง LINE
        </a>
      ) : (
        <Link href="/contact" className={pillClassName}>
          <MessageCircle aria-hidden="true" size={16} />
          ติดต่อเรา
        </Link>
      )}
    </div>
  );
}

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-24 mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-10 lg:pt-20"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div data-reveal="">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-text">
            โชควาสนา
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl tracking-tighter text-ink sm:text-5xl">
            คำถามที่พบบ่อย
          </h2>
          <AskUs className="mt-8 hidden lg:block" />
        </div>
      </div>

      <ul className="mt-7 space-y-3 sm:mt-9 lg:mt-0">
        {questions.map(({ question, answer, link }, index) => (
          <li key={question} data-reveal="">
            {/* A shared name keeps one answer open at a time. */}
            <details
              name="faq"
              open={index === 0}
              className={`group rounded-2xl border border-line transition-[background-color,border-color,box-shadow] duration-300 hover:bg-sand open:border-line-strong open:bg-champagne open:shadow-lg open:shadow-ink/5 open:hover:bg-champagne motion-reduce:transition-none ${styles.item}`}
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 text-base font-semibold text-ink-warm focus-visible:outline-2 focus-visible:outline-accent-strong sm:px-6 [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sand-deep text-bronze transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-surface motion-reduce:transition-none"
                >
                  <Plus size={18} />
                </span>
              </summary>
              <div className={styles.body}>
                <div className="px-5 pb-5 text-sm leading-7 text-ink-soft sm:px-6">
                  <p>{answer}</p>
                  {link}
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>

      <AskUs className="mt-6 text-center lg:hidden" />
    </section>
  );
}
