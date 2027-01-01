import { MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
// Reads non-public env vars: only render from a Server Component.
import { contactMethods } from "@/app/site-data";

const ctaClassName =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong motion-reduce:transition-none";

/** LINE first, then a call. Falls back to the contact page without LINE. */
export default function ContactButtons({ compactCall = false }: { compactCall?: boolean }) {
  const lineUrl = contactMethods.find(({ id }) => id === "line")?.href;
  const telUrl = contactMethods.find(({ id }) => id === "phone-1")?.href;
  const primary = `${ctaClassName} flex-1 bg-ink text-white hover:bg-accent-strong`;

  return (
    <>
      {lineUrl ? (
        <a href={lineUrl} target="_blank" rel="noopener noreferrer" className={primary}>
          <MessageCircle aria-hidden="true" size={18} /> สอบถามราคาทาง LINE
        </a>
      ) : (
        <Link href="/contact" className={primary}>
          สอบถามสินค้านี้
        </Link>
      )}
      {telUrl && (
        <a
          href={telUrl}
          aria-label="โทรหาร้าน"
          className={`${ctaClassName} shrink-0 border border-line-strong bg-surface text-ink hover:bg-sand ${
            compactCall ? "w-12 px-0!" : ""
          }`}
        >
          <Phone aria-hidden="true" size={18} />
          {!compactCall && "โทรหาร้าน"}
        </a>
      )}
    </>
  );
}
