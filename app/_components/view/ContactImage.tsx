import Image from "next/image";

export default function ContactImage() {
  return (
    <section
      aria-label="ภาพประกอบสำหรับติดต่อเรา"
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-accent-strong/35 bg-sand-deep/70 sm:aspect-[3/4] sm:rounded-4xl lg:aspect-auto lg:min-h-[34rem]"
    >
      <Image
        src="/images/contact-image.png"
        alt="ภาพประกอบสำหรับติดต่อเรา"
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-contain lg:object-cover"
      />
    </section>
  );
}
