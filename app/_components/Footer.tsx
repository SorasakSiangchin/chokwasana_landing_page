import { ArrowUp, ArrowUpRight, Clock, Navigation, Phone } from "lucide-react";
import Link from "next/link";
// Reads non-public env vars: only render from a Server Component.
import { contactMethods, shop } from "@/app/site-data";
import { categoryPages, stoneCategories } from "@/src/data/stones";
import { FacebookIcon, LineIcon } from "./BrandIcons";
import styles from "./Footer.module.css";
import SectionLink from "./SectionLink";

const focusClassName =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong";
const pressClassName =
  "transition duration-200 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100";
const linkClassName = `group inline-flex min-h-11 items-center rounded-md text-sm text-ink-soft transition-colors hover:text-ink motion-reduce:transition-none ${focusClassName}`;
// The underline grows on the inner span, so the link keeps its 44px hit area.
const linkTextClassName =
  "bg-linear-to-r from-current to-current bg-[length:0%_1px] bg-left-bottom bg-no-repeat py-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px] motion-reduce:transition-none";
// The outline is inset because the card clips anything outside a row.
const contactRowClassName =
  "group flex h-full min-h-13 items-center gap-3 px-3 py-2 transition-colors duration-200 hover:bg-sand active:bg-sand-deep focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent-strong motion-reduce:transition-none lg:px-4 lg:py-3";
const contactIconClassName =
  "flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100";
const headingClassName = "text-sm font-semibold tracking-[0.12em] text-ink-warm";

export default function Footer() {
  const socialRows = [
    { id: "line", Icon: LineIcon, invite: "แชตเลย", glyphClassName: "size-7", iconClassName: "bg-brand-line text-white" },
    {
      id: "facebook",
      Icon: FacebookIcon,
      invite: "ดูผลงาน",
      glyphClassName: "size-5",
      iconClassName: "bg-brand-facebook text-white",
    },
  ];
  const contactRows = [
    ...contactMethods
      .filter(({ icon }) => icon === "phone")
      .map(({ id, href, person, value }) => ({
        id,
        href,
        external: false,
        title: person,
        detail: value?.replace(/^(\d{3})(\d{3})(\d{4})$/, "$1-$2-$3"),
        Icon: Phone,
        glyphClassName: "size-4",
        iconClassName: "bg-sand-deep text-bronze",
      })),
    ...socialRows.flatMap(({ id, Icon, invite, glyphClassName, iconClassName }) => {
      const method = contactMethods.find((item) => item.id === id);
      if (!method) return [];
      const { href, external, label } = method;
      return [{ id, href, external, title: label, detail: invite, Icon, glyphClassName, iconClassName }];
    }),
  ];

  return (
    <footer
      id="site-footer"
      className="bg-sand px-5 pt-12 pb-6 text-ink-muted sm:px-8 sm:pt-16 lg:px-10 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* DOM order is the mobile order; from lg the contacts drop below the columns. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_minmax(0,2fr)] lg:gap-x-12">
          <div className={styles.rise}>
            <h2 className="text-balance font-serif text-3xl tracking-tighter text-ink sm:text-4xl">
              แวะมาดูหินจริง
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm">
              <Clock aria-hidden="true" size={16} className="shrink-0 text-bronze" />
              {shop.hours}
            </p>
            <a
              href={shop.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`group mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-surface hover:bg-bronze sm:w-fit ${pressClassName} ${focusClassName}`}
            >
              <Navigation
                aria-hidden="true"
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
              นำทางไปร้าน
            </a>
          </div>

          {contactRows.length > 0 && (
            <div className={`lg:order-last lg:col-span-full ${styles.rise}`}>
              <h3 id="footer-contact-title" className="font-serif text-xl tracking-tight text-ink">
                คุยกับเราได้เลย
              </h3>
              <ul
                aria-labelledby="footer-contact-title"
                className="mt-3 flex flex-col divide-y divide-line overflow-hidden rounded-2xl border border-line-strong bg-surface lg:flex-row lg:divide-x lg:divide-y-0"
              >
                {contactRows.map(
                  ({ id, href, external, title, detail, Icon, glyphClassName, iconClassName }) => (
                    <li key={id} className="lg:flex-1">
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className={contactRowClassName}
                      >
                        <span aria-hidden="true" className={`${contactIconClassName} ${iconClassName}`}>
                          <Icon className={glyphClassName} />
                        </span>
                        <span className="flex min-w-0 flex-1 items-center justify-between gap-3 lg:flex-col lg:items-start lg:gap-0">
                          <span className="text-sm font-semibold text-ink">
                            {!external && <span className="sr-only">โทรหา</span>}
                            {title}
                          </span>
                          <span className="whitespace-nowrap text-sm text-ink-soft tabular-nums">
                            {detail}
                          </span>
                        </span>
                        {external && (
                          <ArrowUpRight
                            aria-hidden="true"
                            size={16}
                            className="shrink-0 text-ink-soft transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                          />
                        )}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          )}

          <nav aria-label="หมวดหมู่หิน" className={styles.rise}>
            <p className={headingClassName}>หมวดหมู่หิน</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-4">
              {stoneCategories.map((category) => (
                <li key={category}>
                  <Link
                    href={`/categories/${categoryPages[category].slug}`}
                    className={linkClassName}
                  >
                    <span className={linkTextClassName}>{category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="ลิงก์ท้ายเว็บไซต์" className={styles.rise}>
            <p className={headingClassName}>เมนู</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 lg:flex-col">
              <li>
                <SectionLink sectionId="collection" className={linkClassName}>
                  <span className={linkTextClassName}>สินค้า</span>
                </SectionLink>
              </li>
              <li>
                <SectionLink sectionId="location" className={linkClassName}>
                  <span className={linkTextClassName}>แผนที่ร้าน</span>
                </SectionLink>
              </li>
              <li>
                <Link href="/contact" className={linkClassName}>
                  <span className={linkTextClassName}>ติดต่อเรา</span>
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line-strong pt-4 text-xs">
          <p>© โชควาสนา</p>
          <a href="#top" className={`${linkClassName} gap-2 text-xs!`}>
            กลับบนสุด
          </a>
        </div>
      </div>
    </footer>
  );
}
