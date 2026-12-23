/** The blue approval stamp: the page's one ritual mark. */
export function Stamp({ size = 132, className = "" }: { size?: number; className?: string }) {
  const id = `ring-${size}`;
  return (
    <svg
      viewBox="0 0 140 140"
      width={size}
      height={size}
      className={`stamp ${className}`}
      aria-hidden="true"
      style={{ filter: "url(#ink)" }}
    >
      <defs>
        <path id={id} d="M70 70 m-50 0 a50 50 0 1 1 100 0 a50 50 0 1 1 -100 0" />
        <filter id="ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </defs>
      <circle cx="70" cy="70" r="66" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="70" cy="70" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text style={{ fontFamily: "var(--font-mono)" }} fontSize="10.5" fill="currentColor" letterSpacing="1.5">
        <textPath href={`#${id}`} startOffset="0">
          WEAVIO · LAB DIP · APPROVED · WEAVIO · LAB DIP ·
        </textPath>
      </text>
      <text data-l="bn" x="70" y="78" textAnchor="middle" style={{ fontFamily: "var(--font-bangla)" }} fontWeight="700" fontSize="21" fill="currentColor">
        ম্যাচড
      </text>
      <text data-l="en" x="70" y="76" textAnchor="middle" style={{ fontFamily: "var(--font-latin)" }} fontWeight="700" fontSize="15" fill="currentColor">
        MATCHED
      </text>
    </svg>
  );
}
