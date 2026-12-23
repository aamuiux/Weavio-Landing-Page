/* Who each card is for, drawn in the brand's own colours: the owner in front of the factory,
   the manager with a checklist, the operator at a sewing machine. */
import type { ReactNode } from "react";

const navy = "#051d54";
const navy3 = "#133a8a";
const blueInk = "#0067b8";
const pale = "#a6d5fb";
const yellow = "#ffd532";
const skin = "#c98a5e";
const skinDark = "#b07448";
const hair = "#1c1a24";

const owner = (
  <>
    {/* factory */}
    <path d="M12 26h11l2 34H10z" fill={blueInk} />
    <path d="M11 34h13.2l.5 7H10.6z" fill={yellow} />
    <path d="M4 98V60l19-12v12l19-12v12l19-12v50z" fill={pale} />
    <g fill="#fff"><rect x="11" y="68" width="9" height="8" rx="1.5" /><rect x="26" y="68" width="9" height="8" rx="1.5" /><rect x="11" y="82" width="9" height="8" rx="1.5" /><rect x="26" y="82" width="9" height="8" rx="1.5" /></g>
    {/* owner */}
    <path d="M42 98c0-19 13-28 34-28s34 9 34 28z" fill={navy} />
    <path d="M64 70.5 76 92l12-21.5-6-1.5H70z" fill="#fff" />
    <path d="M73 76h6l1.6 14L76 98l-4.6-8z" fill={yellow} />
    <path d="M64 70.5 60 80l9 2 7 14zM88 70.5 92 80l-9 2-7 14z" fill={navy3} />
    <path d="M69 56h14v13c0 4-3 7-7 7s-7-3-7-7z" fill={skinDark} />
    <ellipse cx="76" cy="44" rx="15" ry="17.5" fill={skin} />
    <path d="M60 45c-3-16 5-24 17-24 12 0 19 8 15 24-1-7-3-11-7-13-7 3-14 3-19 1-3 2-5 6-6 12z" fill={hair} />
    <path d="M69 53c4 2.6 10 2.6 14 0-1 4-3.5 6-7 6s-6-2-7-6z" fill={hair} />
  </>
);

const manager = (
  <>
    <path d="M6 98c0-19 13-28 34-28s34 9 34 28z" fill={blueInk} />
    <path d="M33 56h14v13c0 4-3 8-7 8s-7-4-7-8z" fill={skinDark} />
    <path d="M30 69.5 40 81l10-11.5 4 2.5-9 14-5-5-5 5-9-14z" fill="#fff" />
    <path d="M28.5 72 39 92M51.5 72 41 92" stroke={yellow} strokeWidth="2.6" fill="none" />
    <rect x="34" y="89" width="12" height="11" rx="2" fill="#fff" />
    <ellipse cx="40" cy="44" rx="15" ry="17.5" fill={skin} />
    <path d="M24 46c-3-17 6-25 18-25 11 0 17 9 14 25-1-6-2-9-4-12-8 1-16-1-20-5-1 6-5 9-8 17z" fill={hair} />
    <g fill="none" stroke={navy} strokeWidth="2"><circle cx="33.5" cy="46" r="4.8" /><circle cx="46.5" cy="46" r="4.8" /><path d="M38.3 46h3.4" /></g>
    {/* checklist */}
    <rect x="66" y="36" width="46" height="60" rx="6" fill={navy} />
    <rect x="70.5" y="42" width="37" height="49.5" rx="3" fill="#fff" />
    <rect x="80" y="31.5" width="18" height="10" rx="3.5" fill={yellow} />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.8">
      <path d="m75.5 53 2.6 2.6 4.6-5M75.5 66l2.6 2.6 4.6-5" stroke="#15803d" />
      <path d="M88.5 53.5H102M88.5 66.5H99" stroke="#9fb0cf" />
      <path d="M88.5 79.5H102" stroke="#9fb0cf" />
    </g>
    <circle cx="79" cy="79.5" r="3.6" fill="#c2410c" />
    <path d="M70 79c-5-1-9 1-9 5s4 7 10 6z" fill={skin} />
  </>
);

const operator = (
  <>
    {/* operator */}
    <path d="M2 98c0-19 11-29 30-29s31 10 31 29z" fill={navy} />
    <path d="M14 47c0-17 7-26 19-26s19 9 19 24c0 11 3 17 7 24-8 8-17 10-26 10S13 76 7 70c5-7 7-13 7-23z" fill={yellow} />
    <path d="M7 70c8 5 17 7 26 7s18-2 26-8c-1 8-12 15-26 15S9 79 7 70z" fill="#f2c200" />
    <ellipse cx="33.5" cy="46" rx="12.5" ry="15.5" fill={skin} />
    <path d="M21.3 42c1-9 6-13.5 12.2-13.5S45 33 45.9 42c-5-6-8-7.5-12.4-7.5S26 36 21.3 42z" fill={hair} />
    {/* sewing machine */}
    <g transform="translate(9 0)">
    <rect x="50" y="34" width="9" height="10" rx="1.5" fill="#c2410c" />
    <path d="M48.5 33h12M48.5 45h12" stroke={navy} strokeWidth="2.4" strokeLinecap="round" />
    <path d="M44 50a4 4 0 0 1 4-4h56a8 8 0 0 1 8 8v34H92V66H62v8a3 3 0 0 1-3 3H47a3 3 0 0 1-3-3z" fill="#fff" />
    <rect x="66" y="52" width="22" height="7" rx="3.5" fill={pale} />
    <path d="M53 77v11" stroke={navy} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="113" cy="58" r="6" fill={navy3} />
    </g>
    <path d="M22 98c4-10 14-14 26-13 12 1 20 1 30 1v6H50z" fill={pale} />
    <path d="M20 92c4-6 12-8 20-6l3 5c-6 3-14 6-20 6z" fill={skin} />
    <rect x="40" y="89" width="88" height="9" rx="3" fill={navy3} />
  </>
);

const art: ReactNode[] = [owner, manager, operator];

export function RoleArt({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg viewBox={`0 0 ${i === 2 ? 130 : 120} 80`} className={className} aria-hidden="true">
      <g transform="translate(0 -18.5)">{art[i]}</g>
    </svg>
  );
}
