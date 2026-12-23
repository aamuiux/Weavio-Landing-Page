"use client";

import type { CSSProperties, ReactNode } from "react";
import { useLive } from "./ActIcons";

/* Small illustrations for the three Bangladesh cards, in the same flat colours as RoleArt.
   No disc behind them; one part of each moves. */
const blue = "#0393fb";
const blueInk = "#0067b8";
const pale = "#a6d5fb";
const yellow = "#ffd532";
const yellowDeep = "#f2b600";

const art: ReactNode[] = [
  // two people talking garments
  <>
    <path d="M36 4h32a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-3v9l-10-9H36a8 8 0 0 1-8-8V12a8 8 0 0 1 8-8z" fill={yellow} />
    <path d="M58 14h9M58 22h9M58 30h6" stroke={yellowDeep} strokeWidth="3" strokeLinecap="round" />
    <path d="M12 14h33a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H25L13 64V54h-1a8 8 0 0 1-8-8V22a8 8 0 0 1 8-8z" fill="#fff" />
    <path className="pi-shirt" style={{ transformOrigin: "28.5px 34px" }} d="M23 22l-10 5.5 3.5 7.5 4-1.5V46h16V33.5l4 1.5 3.5-7.5L34 22c-2 4-9 4-11 0z" fill={blueInk} />
  </>,
  // a pin landing on the map
  <>
    <path d="M4 32l22-8v32L4 64z" fill="#fff" />
    <path d="M26 24l24 8v32l-24-8z" fill={pale} />
    <path d="M50 32l24-8v32l-24 8z" fill="#fff" />
    <path d="M4 50c8-6 14 2 22-3s14 6 24 4 14-9 24-7" fill="none" stroke={blue} strokeWidth="3.5" />
    <ellipse className="pi-ring" style={{ transformOrigin: "39px 47px" }} cx="39" cy="47" rx="14" ry="5" fill="none" stroke={blueInk} strokeWidth="2.5" />
    <g className="pi-pin">
      <path d="M39 47S23 32 23 19a16 16 0 0 1 32 0c0 13-16 28-16 28z" fill={yellow} />
      <circle cx="39" cy="19" r="6.5" fill={blueInk} />
    </g>
  </>,
  // the cost fits the wallet
  <>
    <path d="M14 26l44-12a5 5 0 0 1 6 5v12H14z" fill={blueInk} />
    <g className="pi-coin">
      <circle cx="35" cy="17" r="13" fill={yellowDeep} />
      <circle cx="35" cy="17" r="10" fill={yellow} />
      <text x="35" y="22.5" textAnchor="middle" fontSize="15" fontWeight="700" fill="#051d54">৳</text>
    </g>
    <path d="M12 26h52a7 7 0 0 1 7 7v24a7 7 0 0 1-7 7H12a7 7 0 0 1-7-7V33a7 7 0 0 1 7-7z" fill={blue} />
    <path d="M71 38H58a7 7 0 0 0 0 14h13z" fill="#fff" />
    <circle cx="59" cy="45" r="2.8" fill={blueInk} />
  </>,
];

export function PillarArt({ i }: { i: number }) {
  const ref = useLive<HTMLSpanElement>();
  return (
    <span ref={ref} className="act-icon block" style={{ "--u": 2.4 } as CSSProperties}>
      <svg viewBox="0 0 78 68" className="h-[60px] w-auto overflow-visible" aria-hidden="true">{art[i]}</svg>
    </span>
  );
}
