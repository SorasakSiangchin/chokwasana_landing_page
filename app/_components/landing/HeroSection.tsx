import Image from "next/image";
import { MoveDownRight, Phone } from "lucide-react";
import { contactMethods } from "../../site-data";
import styles from "./HeroSection.module.css";

const buttonClassName =
  "inline-flex min-h-11 items-center gap-3 rounded-full px-5 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-6";

export default function HeroSection() {
  // Server component: the phone number comes from a server-only env var.
  const phoneHref = contactMethods.find(({ id }) => id === "phone-1")?.href;

  return (
    <section className="w-full">
      <div className="relative isolate flex min-h-[min(38rem,calc(100svh-4.5rem))] flex-col overflow-hidden bg-champagne sm:min-h-162.5">
        <Image
          src="/images/background-the-best.jpeg"
          alt="ลานหินร้านโชควาสนา มีโต๊ะหิน หินก้อนใหญ่ และป้ายชื่อร้านแกะบนหิน"
          fill
          priority
          className={`${styles.image} object-cover object-[97%_center] sm:object-center`}
          sizes="(max-width: 640px) 150vw, 100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-ink-deep/80 via-ink-deep/55 via-35% to-transparent to-55% sm:bg-linear-to-r sm:from-ink-deep/80 sm:via-ink-deep/35 sm:via-50% sm:to-transparent sm:to-100%" />
        <div aria-hidden="true" className={styles.seam} />

        <div className="relative z-10 flex flex-1 flex-col justify-between gap-8 p-5 pb-24 text-white sm:p-10 sm:pb-28 lg:p-14 lg:pb-28">
          <div className="max-w-xl">
            <p
              className={`${styles.rise} ${styles.brand} flex items-center gap-3 font-serif text-xl font-bold text-hero-accent`}
            >
              โชควาสนา
              <span
                aria-hidden="true"
                className="h-px w-20 bg-linear-to-r from-hero-accent/80 to-transparent"
              />
            </p>
            <h1 className="mt-2 font-serif">
              <span
                className={`${styles.rise} ${styles.titleTop} ${styles.titleGradient} block text-[clamp(3rem,14vw,3.75rem)] font-extrabold leading-[1.3] whitespace-nowrap sm:text-[5rem] lg:text-8xl lg:leading-[1.3]`}
              >
                หินธรรมชาติ
              </span>
              <em
                className={`${styles.rise} ${styles.titleBottom} block text-[1.625rem] font-light leading-[1.4] text-surface not-italic sm:text-[2.625rem] lg:text-5xl lg:leading-[1.4]`}
              >
                ให้บ้านและสวนคุณมีชีวิต
              </em>
            </h1>
            <p
              className={`${styles.rise} ${styles.summary} mt-3 text-sm leading-6 sm:text-base sm:leading-7`}
            >
              หินประดับ · หินจัดสวน ทุกชนิด · กาญจนบุรี
            </p>
          </div>

          <div
            className={`${styles.rise} ${styles.actions} flex flex-col items-start gap-3 pr-16 sm:flex-row sm:pr-0`}
          >
            <a
              href="#collection"
              className={`${buttonClassName} bg-surface text-ink hover:bg-hero-accent`}
            >
              เลือกดูหิน
              <MoveDownRight aria-hidden="true" size={20} />
            </a>
            {phoneHref && (
              <a
                href={phoneHref}
                className={`${buttonClassName} bg-ink-deep/60 text-white backdrop-blur-sm hover:bg-accent-strong`}
              >
                <Phone aria-hidden="true" size={18} />
                โทรสอบถาม
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
