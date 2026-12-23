"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* Each icon acts out its card. Yellow is the thing, white is the part that moves.
   The resting drawing is complete on its own, so reduced motion still shows a full icon. */
const art = {
  // waiting for the data: time keeps passing
  clock: <>
    <circle cx="12" cy="12" r="9" />
    <path className="pi-hour" d="M12 12h3.4" />
    <path className="pi-minute" d="M12 12V6.6" stroke="#fff" />
  </>,
  // the same rows typed in, cleared, typed in again
  rows: <>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M7.8 11.6h.6M7.8 14.9h.6M7.8 18.2h.6" />
    {[11.6, 14.9, 18.2].map((y, i) => (
      <path key={y} className="pi-row" d={`M11.6 ${y}h4.6`} pathLength={1} stroke="#fff" style={{ animationDelay: `${i * 0.32}s` }} />
    ))}
  </>,
  // work leaves one department and gets stuck before the next
  stuck: <>
    <circle cx="6" cy="6" r="3" />
    <circle cx="18" cy="18" r="3" />
    <path d="M6 9v5a4 4 0 0 0 4 4h5" />
    <path className="pi-stuck" d="M6 9v5a4 4 0 0 0 4 4h5" pathLength={100} stroke="#fff" strokeWidth={4.4} />
  </>,
  // the job keeps leaving the software window
  outside: <>
    <rect x="2.5" y="2.5" width="15" height="15" rx="2.4" />
    <path d="M2.5 7h15" />
    <rect className="pi-out" x="14" y="14" width="7.5" height="7.5" rx="1.8" stroke="#fff" fill="var(--color-navy)" />
  </>,
  // a report redrawn to the management's own measures
  report: <>
    <path d="M3.5 3v15.5a2 2 0 0 0 2 2H21" />
    {[[8.4, 9], [13, 5.5], [17.6, 11]].map(([x, y], i) => (
      <path key={x} className="pi-bar" d={`M${x} 16.6V${y}`} stroke="#fff" strokeWidth={2.4} style={{ animationDelay: `${i * 0.16}s` }} />
    ))}
  </>,
  // the same window, its panel moved to the other side
  screen: <>
    <rect x="3" y="3" width="18" height="18" rx="2.6" />
    <path d="M3 8.2h18" />
    <rect className="pi-panel" x="6" y="11.2" width="4.4" height="6.8" rx="1" fill="#fff" stroke="none" />
    <path className="pi-lines" d="M13.6 12.4h4M13.6 16.6h4" />
  </>,
  // the old way fades, a new route runs all the way through
  route: <>
    <circle cx="5" cy="17.5" r="2.6" />
    <circle cx="19" cy="17.5" r="2.6" />
    <path className="pi-old" d="M7.6 17.5h8.8" />
    <path className="pi-new" d="M5 14.9V8.5a3.5 3.5 0 0 1 3.5-3.5h7a3.5 3.5 0 0 1 3.5 3.5v6.4" pathLength={1} stroke="#fff" />
  </>,
  // three modules in place, the fourth one arrives
  module: <>
    <rect x="3" y="3" width="7.4" height="7.4" rx="1.8" />
    <rect x="3" y="13.6" width="7.4" height="7.4" rx="1.8" />
    <rect x="13.6" y="13.6" width="7.4" height="7.4" rx="1.8" />
    <rect className="pi-new-block" x="13.6" y="3" width="7.4" height="7.4" rx="1.8" stroke="#fff" fill="#fff" />
  </>,
} satisfies Record<string, ReactNode>;

export type ActIconName = keyof typeof art;

/** Marks an element while it is on screen, so its loops run only then. */
export function useLive<T extends Element>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-live", e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function ActIcon({ name }: { name: ActIconName }) {
  const ref = useLive<HTMLSpanElement>();
  return (
    <span ref={ref} className="act-icon grid size-14 place-items-center rounded-full bg-navy text-yellow">
      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {art[name]}
      </svg>
    </span>
  );
}
