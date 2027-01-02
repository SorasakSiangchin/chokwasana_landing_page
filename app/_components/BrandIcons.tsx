// lucide-react has no brand logos.
type BrandIconProps = { className?: string };

/** The lettering is cut out in the LINE green, so place this on `bg-brand-line`. */
export function LineIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <path
        fill="currentColor"
        d="M20 5C11.7 5 5 10.5 5 17.3c0 3.8 2.1 7.2 5.5 9.4l-1.1 5.1c-.1.5.4.9.9.6l5.7-3.1c1.3.3 2.6.5 4 .5 8.3 0 15-5.5 15-12.3S28.3 5 20 5Z"
      />
      <text
        x="20"
        y="20"
        className="fill-brand-line"
        fontFamily="Arial, sans-serif"
        fontSize="7"
        fontWeight="700"
        textAnchor="middle"
      >
        LINE
      </text>
    </svg>
  );
}

export function FacebookIcon({ className }: BrandIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.2v3.2H10V21h3.4Z" />
    </svg>
  );
}
