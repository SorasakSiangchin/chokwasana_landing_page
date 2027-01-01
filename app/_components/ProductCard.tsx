import Image from "next/image";
import Link from "next/link";
import type { Stone } from "@/src/data/stones";

type ProductCardProps = {
  stone: Stone;
  /** `sizes` for the cover, matching the grid the card sits in. */
  sizes: string;
  /** Smaller text for dense grids. */
  compact?: boolean;
  onClick?: () => void;
};

export default function ProductCard({
  stone,
  sizes,
  compact = false,
  onClick,
}: ProductCardProps) {
  return (
    <Link
      href={`/products/${stone.id}`}
      onClick={onClick}
      className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-placeholder">
        <Image
          src={stone.images[0]}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>
      <div className={compact ? "pt-3" : "pt-5"}>
        <h3 className={`font-serif leading-relaxed ${compact ? "text-base" : "text-xl"}`}>
          {stone.name}
        </h3>
        <p
          className={`mt-1 text-ink-soft ${compact ? "text-xs leading-5" : "text-sm leading-6"}`}
        >
          {stone.description}
        </p>
      </div>
    </Link>
  );
}
