/* People for the problem scenes, in the same flat style as RoleArt. The caller is used in full
   colour beside a quote, and washed into the panel colour where a scene only needs quiet company. */

type Tones = { body: string; sleeve: string; shirt: string; skin: string; neck: string; hair: string; phone: string };
const full: Tones = { body: "#0067b8", sleeve: "#133a8a", shirt: "#ffffff", skin: "#c98a5e", neck: "#b07448", hair: "#1c1a24", phone: "#051d54" };
const peach: Tones = { body: "#fbc39b", sleeve: "#f6b485", shirt: "#fff0e4", skin: "#ffeadb", neck: "#fcd3b4", hair: "#f3ab79", phone: "#ea9c67" };

function CallerFigure({ c }: { c: Tones }) {
  return (
    <>
      <path d="M8 104c0-22 13-33 36-33s36 11 36 33z" fill={c.body} />
      <path d="M37 57h14v13c0 4-3 8-7 8s-7-4-7-8z" fill={c.neck} />
      <path d="M34 71l10 13 10-13 4 2.4-9 16-5-6-5 6-9-16z" fill={c.shirt} />
      <ellipse cx="44" cy="45" rx="15" ry="17.5" fill={c.skin} />
      <path d="M28.5 47c-4-17 4-26 16.5-26 11 0 17 9 14 25-1-6-2.5-9-4.5-12-6 .5-12-.5-17-3.5-3 4-7 7-9 16.5z" fill={c.hair} />
      <rect x="57" y="35" width="8" height="21" rx="2.5" fill={c.phone} transform="rotate(8 61 45)" />
      <path d="M74 100 87 84 68 62" fill="none" stroke={c.sleeve} strokeWidth="12.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M58 47c5-1.5 9.5 0 10.5 4.5l1 7.5-7 4.5c-3-2-5-6-4.5-9z" fill={c.skin} />
    </>
  );
}

export function Caller({ className = "" }: { className?: string }) {
  return <svg viewBox="4 18 92 82" className={className} aria-hidden="true"><CallerFigure c={full} /></svg>;
}

/** Step 3: production at a desk, typing the numbers into a spreadsheet. */
export function Updating({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="6 6 130 98" className={className} aria-hidden="true">
      <rect x="7" y="58" width="9" height="50" rx="4.5" fill="#94a9cd" />
      {/* monitor, turned so the sheet can be read */}
      <path d="M113 76h7v15h-7z" fill="#94a9cd" />
      <rect x="104" y="88" width="25" height="4" rx="2" fill="#94a9cd" />
      <path d="M99 29l33-8v61l-33-8z" fill={full.phone} stroke={full.phone} strokeWidth="4" strokeLinejoin="round" />
      <path d="M100 30.5l31-7.5v57l-31-7.5z" fill="#fff" />
      <path d="M100 30.5l31-7.5v11l-31 5.5z" fill="#15803d" />
      <path d="M110.5 53.2l10.5.3v11.2l-10.5-1.3z" fill="#ffd8c2" />
      <path d="M100 46.5l31-2.5M100 54.5l31 .5M100 63l31 4M110.5 38v37M121 36v41.5" stroke="#a9bbd6" strokeWidth="1.3" fill="none" />
      {/* the person */}
      <path d="M14 108V80c0-15 8-24 21-24 13 0 20 8 21 21l1 31z" fill={full.body} />
      <path d="M29 28c0-10 6-15 14-15 6 0 9.5 4 10 10l.5 5 3.8 6.3c.6 1-.1 1.9-1.3 1.9h-2l.2 3.8c.2 4-2 6-5.7 6H45v11c-4 3.5-9 3.5-13 0V43c-2-4-3-9-3-15z" fill={full.skin} />
      <path d="M45 46v6c-3 0-6-2.5-7-5.5z" fill={full.neck} />
      <path d="M31 53l7 5 8-5 3 5-10 7-11-6z" fill="#fff" />
      <path d="M27.5 34C23 18 31 8 43 8c8 0 13 3.5 12.5 9-.3 3.600-3 5-6.5 5.3-4 .4-6 1.2-7 4.2l-1.5 5H38c-1.5-2.5-4.5-1.5-4 1.5.3 2 1.5 3.5 3 4v4.5c-5 0-8-3-9.5-7.5z" fill={full.hair} />
      <path d="M54 25.5h-6a2 2 0 0 0-2 2v2a3.5 3.5 0 0 0 3.5 3.5H51a3.5 3.5 0 0 0 3.5-3.5zM46 28l-8 .5" fill="none" stroke={full.phone} strokeWidth="1.5" strokeLinecap="round" />
      {/* desk, keyboard, typing arm */}
      <rect x="40" y="92" width="96" height="5" rx="2" fill={full.phone} />
      <rect x="70" y="88.5" width="24" height="3.5" rx="1.7" fill="#94a9cd" />
      <path d="M36 69l7 17.5 26-2" fill="none" stroke={full.sleeve} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M73 79.5l8 .8c3.5.5 6 3 6.5 7h-4l-2.5-2 .5 3H74z" fill={full.skin} />
    </svg>
  );
}

/** Step 2, behind the calls: someone still on the phone. */
export function CallerFaded({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true">
      <CallerFigure c={peach} />
      <path d="M74 38c3 4 3 9 1 13M80.5 34c4.5 6 5 14 1.5 20M87 30c6 8 7 19 2.5 28" fill="none" stroke={peach.sleeve} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** Step 5, behind the reminders: the buyer at a laptop under a clock that reads 11:30. */
export function BuyerFaded({ className = "" }: { className?: string }) {
  const [line, mid, soft, light] = ["#b4c3dd", "#c3cfe4", "#d0daea", "#eef2f9"];
  return (
    <svg viewBox="0 0 210 290" preserveAspectRatio="xMidYMax meet" className={className} aria-hidden="true">
      {/* clock */}
      <circle cx="70" cy="58" r="50" fill={light} stroke={mid} strokeWidth="8" />
      <path d="M70 18v7M70 91v7M30 58h7M103 58h7" stroke={mid} strokeWidth="4" strokeLinecap="round" />
      <path d="M70 58v29M70 58l-6.5-24" stroke={line} strokeWidth="6" strokeLinecap="round" />
      <circle cx="70" cy="58" r="5" fill={line} />
      {/* no answer yet */}
      <path d="M150 104h34a14 14 0 0 1 14 14v12a14 14 0 0 1-14 14h-24l-16 13 4-14a14 14 0 0 1-12-13v-12a14 14 0 0 1 14-14z" fill={light} />
      <g fill={line}><circle cx="153" cy="124" r="4.5" /><circle cx="167" cy="124" r="4.5" /><circle cx="181" cy="124" r="4.5" /></g>
      {/* buyer */}
      <path d="M32 290c0-42 26-62 70-62s70 20 70 62z" fill={mid} />
      <path d="M89 204h26v24c0 8-6 14-13 14s-13-6-13-14z" fill={soft} />
      <path d="M84 228l18 22 18-22 7 3-15 28-10-11-10 11-15-28z" fill={light} />
      <ellipse cx="102" cy="180" rx="27" ry="32" fill={light} />
      <path d="M74 184c-7-30 7-46 30-46 20 0 31 16 25 45-2-11-5-17-8-22-14 2-28-1-36-7-2 11-8 16-11 30z" fill={line} />
      {/* laptop */}
      <rect x="44" y="238" width="116" height="60" rx="8" fill={line} />
      <rect x="50" y="244" width="104" height="54" rx="4" fill={soft} />
      <circle cx="102" cy="268" r="7" fill={light} />
    </svg>
  );
}
