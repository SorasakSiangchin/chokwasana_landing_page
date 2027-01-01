import Link from "next/link";
import { contact } from "../site-data";
import SectionLink from "./SectionLink";

const Footer = () => {
  return (
    <footer id="site-footer" className="border-t border-line px-5 py-8 text-ink-muted sm:px-8 sm:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-[1.3fr_0.8fr_1fr] sm:gap-6">
          <div>
            <Link
              href="/"
              className="font-serif text-xl font-bold tracking-[-0.04em] text-accent transition-colors hover:text-accent-hover"
            >
              โชควาสนา
            </Link>
            <p className="mt-2 max-w-xs text-xs leading-6">
              หินธรรมชาติคัดสรรสำหรับสวน บ้าน และพื้นที่ที่เป็นตัวคุณ
            </p>
          </div>

          <nav aria-label="ลิงก์ท้ายเว็บไซต์" className="flex flex-col gap-2 text-xs">
            <SectionLink sectionId="collection" className="w-fit transition-colors hover:text-ink">
              สินค้า
            </SectionLink>
            <SectionLink sectionId="location" className="w-fit transition-colors hover:text-ink">
              แผนที่ร้าน
            </SectionLink>
            <Link href="/contact" className="w-fit transition-colors hover:text-ink">
              ติดต่อเรา
            </Link>
          </nav>

          <div className="text-xs sm:text-right">
            <p className="font-semibold text-ink-warm">คุยกับเรา</p>
            <p
              
              className="mt-2 block transition-colors hover:text-ink"
            >
              {contact.phone_1}
            </p>
            <p
              className="mt-2 block transition-colors hover:text-ink"
            >
              {contact.phone_2}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;