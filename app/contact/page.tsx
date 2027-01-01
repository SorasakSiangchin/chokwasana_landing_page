import type { Metadata } from "next";
import Link from "next/link";
import { sharedOpenGraph, siteName } from "../lib/seo";
import { contactMethods } from "../site-data";
import {
  ArrowUpRight,
  MessageCircle,
  Mail,
  Music2,
  Phone,
  Users,
  MoveLeft,
  type LucideIcon,
} from "lucide-react";
import ContactImage from "../_components/view/ContactImage";

const contactIcons: Record<ContactIcon, LucideIcon> = {
  phone: Phone,
  line: MessageCircle,
  facebook: Users,
  tiktok: Music2,
  email: Mail,
};

type ContactIcon = (typeof contactMethods)[number]["icon"];

const title = "ติดต่อร้าน สอบถามราคาหิน";
const description =
  "โทรหรือแชต LINE สอบถามราคาหินประดับและหินจัดสวน ร้านโชควาสนา กาญจนบุรี เปิดทุกวัน จัดส่งทั่วประเทศ";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    ...sharedOpenGraph,
    url: "/contact",
    title: `${title} | ${siteName}`,
    description,
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-canvas px-4 py-5 text-ink-warm sm:px-8 sm:py-6 lg:px-10">
      <header className="mx-auto flex max-w-6xl justify-between">
        <Link
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-sm font-bold text-bronze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
          href="/"
        >
          <MoveLeft aria-hidden="true" size={16} /> กลับหน้าหลัก
        </Link>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 py-7 sm:gap-10 sm:py-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
        <div>
          <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] sm:mt-4 sm:text-5xl sm:leading-tight">
            เล่าให้เราฟังว่าคุณ
            <br />
            <em className="font-normal text-accent-strong">ต้องการหินอะไร</em>
          </h1>

          {contactMethods.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-4">
              {contactMethods.map((method) => {
                const Icon = contactIcons[method.icon];

                return (
                  <a
                    key={method.id}
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                    className="group flex min-h-[4.5rem] items-start gap-3 rounded-2xl border border-accent-strong/15 bg-surface/80 p-4 transition duration-200 hover:border-accent-strong/35 hover:bg-sand-deep active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong sm:items-center sm:gap-4 sm:p-5"
                  >
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-sand-deep text-bronze transition-colors group-hover:bg-canvas sm:mt-0">
                      <Icon aria-hidden="true" size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold text-ink-warm">
                        {method.label}
                      </span>
                      {method.icon === "phone" ? (
                        <>
                          <span className="mt-1 block wrap-break-word text-xs leading-5 text-ink-muted">
                            {method.value}
                          </span>
                          <span className="mt-1 block text-xs font-semibold text-accent-strong">
                            แตะเพื่อโทร
                          </span>
                        </>
                      ) : (
                        <span className="mt-1 block wrap-break-word text-xs leading-5 text-ink-muted">
                          {method.value ?? method.detail}
                        </span>
                      )}
                    </span>
                    {method.external && (
                      <ArrowUpRight
                        aria-hidden="true"
                        className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        size={16}
                      />
                    )}
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="mt-8 rounded-2xl border border-dashed border-accent-strong/25 bg-surface/60 p-5 text-sm leading-6 text-ink-muted">
              กำลังอัปเดตช่องทางติดต่อ กรุณาส่งรายละเอียดผ่านแบบฟอร์มด้านข้าง
            </p>
          )}
        </div>

        <ContactImage />
      </section>
    </div>
  );
}
