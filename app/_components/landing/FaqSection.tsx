import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { categoryPages, type StoneCategory } from "@/src/data/stones";
import { shop } from "../../site-data";

const linkClassName = "inline-flex min-h-11 items-center font-semibold text-bronze underline underline-offset-4";

const categoryLink = (category: StoneCategory) => (
  <Link href={`/categories/${categoryPages[category].slug}`} className={linkClassName}>
    ดู{category}
  </Link>
);

const questions = [
  {
    question: "ร้านอยู่ที่ไหน เปิดกี่โมง",
    answer: `ค้นหา “${shop.mapsName}” บน Google Maps ${shop.hours}`,
    link: (
      <a href={shop.directionsUrl} target="_blank" rel="noopener noreferrer" className={linkClassName}>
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

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-24 mx-auto max-w-3xl px-5 pt-12 sm:px-8 sm:pt-16">
      <h2 data-reveal="" className="font-serif text-4xl tracking-tighter text-ink">
        คำถามที่พบบ่อย
      </h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {questions.map(({ question, answer, link }) => (
          <details key={question} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-semibold text-ink-warm focus-visible:outline-2 focus-visible:outline-accent-strong [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown aria-hidden="true" size={18} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <div className="pb-4 text-sm leading-7 text-ink-muted">
              <p>{answer}</p>
              {link}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
