import { Clock, MapPin, Navigation, Truck } from "lucide-react";
import { shop } from "../../site-data";

const shopDetails = [
  { label: "ที่ตั้ง", value: shop.mapsName, icon: MapPin },
  { label: "เวลาเปิด", value: shop.hours, icon: Clock },
  { label: "จัดส่ง", value: shop.delivery, icon: Truck },
];

const buttonClassName =
  "inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong";

export default function LocationSection() {
  const mapUrl = process.env.GOOGLE_MAPS_EMBED_URL;

  return (
    <section id="location" className="scroll-mt-24 bg-sand">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div data-reveal="" className="mb-7 sm:mb-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-text">
            โชควาสนา
          </p>
          <h2 className="mt-3 text-balance font-serif text-4xl tracking-tighter text-ink sm:text-5xl">
            แวะมาหาเรา
          </h2>
        </div>

        <div
          data-reveal=""
          className={`overflow-hidden rounded-[26px] border border-line bg-surface ${
            mapUrl ? "lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""
          }`}
        >
          <div className="flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 xl:px-10">
            <dl className="divide-y divide-line">
              {shopDetails.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-4 py-4">
                  <span
                    aria-hidden="true"
                    className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sand-deep text-bronze"
                  >
                    <Icon size={18} />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs text-ink-muted">{label}</dt>
                    <dd className="mt-0.5 text-pretty text-sm font-semibold leading-6 text-ink-warm sm:text-base">
                      {value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex flex-col gap-3 sm:max-w-md sm:flex-row">
              <a
                href={shop.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonClassName} bg-ink text-surface hover:bg-bronze`}
              >
                <Navigation aria-hidden="true" size={16} /> นำทาง
              </a>
            </div>
          </div>

          {mapUrl && (
            <div className="relative aspect-[4/3] border-t border-line bg-section sm:aspect-[16/9] lg:aspect-auto lg:min-h-[28rem] lg:border-l lg:border-t-0">
              <iframe
                title="ตำแหน่งร้านโชควาสนาบน Google Maps"
                src={mapUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
