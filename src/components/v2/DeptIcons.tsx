"use client";

import type { ReactNode } from "react";
import { useLive } from "./ActIcons";

/* The four departments around the hub, each doing its own work on a white disc.
   As with ActIcons, the resting drawing is complete, so reduced motion loses nothing. */
const pale = "#a6d5fb";
const blue = "#0393fb";
const yellow = "#ffd532";

const art = {
  // a sample polo swaying on its hanger
  merchandising: (
    <g className="pi-sway">
      <path d="M12 6.4V5a1.8 1.8 0 1 0-1.8-1.8" />
      <path d="M9 6.4 3.4 9.2l1.9 4.1 2.2-.8v8.6h9v-8.6l2.2.8 1.9-4.1L15 6.4c-1 1.9-5 1.9-6 0z" fill={pale} />
    </g>
  ),
  // a sewing machine at work: needle running, stitches feeding under it
  production: (
    <>
      <path d="M12.6 4.4V2h3.8v2.4" fill={yellow} />
      <path className="pi-needle" d="M5.3 10.5v5.2" strokeWidth={1.7} />
      <path d="M20.4 17.4V7.2a2.8 2.8 0 0 0-2.8-2.8H4.6A1.6 1.6 0 0 0 3 6v5.2h4.6V9.6h7v7.8z" fill={pale} />
      <circle cx="17.5" cy="8.4" r="1.1" fill="currentColor" stroke="none" />
      <path d="M1.8 17.4h20.4v4H1.8z" fill="#fff" />
      <path className="pi-feed" d="M3.6 19.4h16.8" strokeDasharray="2 2" stroke={blue} strokeLinecap="butt" />
    </>
  ),
  // the shipment out at sea
  commercial: (
    <>
      <g className="pi-ship">
        <path d="M6 8.4h4v4.8H6z" fill={yellow} />
        <path d="M10 8.4h4v4.8h-4z" fill={pale} />
        <path d="M15.6 13.2V5h2.8v8.2" />
        <path d="M2.6 13.2h18.8l-2.8 5H5.4z" fill="currentColor" />
      </g>
      <path className="pi-wave" d="M-8 20.8q2-2 4 0t4 0 4 0 4 0 4 0 4 0 4 0 4 0 4 0" stroke={blue} strokeWidth={2} />
    </>
  ),
  // the wage reaching the worker
  hr: (
    <>
      <circle cx="9" cy="6.8" r="4" fill={pale} />
      <path d="M2 20.8v-1.6a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1.6z" fill={pale} />
      <g className="pi-wage">
        <circle cx="17.4" cy="15.8" r="5.4" fill={yellow} />
        <text x="17.4" y="19" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor" stroke="none">৳</text>
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>;

export type DeptIconName = keyof typeof art;

export function DeptIcon({ name }: { name: DeptIconName }) {
  const ref = useLive<HTMLSpanElement>();
  return (
    <span ref={ref} className="act-icon grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink sm:size-12">
      <svg viewBox="0 0 24 24" className="size-6 sm:size-[30px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {art[name]}
      </svg>
    </span>
  );
}
