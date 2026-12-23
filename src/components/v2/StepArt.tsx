/* One small line drawing per implementation step, in the quiet space under its sentence.
   Thin pale strokes and a single tinted shape each: a hint of the step, never a second picture. */
import type { ReactNode } from "react";

const tint = "#eef6fe";
const mark = "#8fbfec"; // the one part of each drawing that carries the meaning

const art: ReactNode[] = [
  // 1. your factory, and a conversation about it
  <>
    <path d="M14 142V84l30-20v20l30-20v20l30-20v78" />
    <path d="M24 71V38h12v27" />
    <path d="M32 104h12M62 104h12M32 122h12M62 122h12" />
    <path d="M144 22h62a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-42l-16 14v-14h-4a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" fill={tint} />
    <path d="M154 48h.01M175 48h.01M196 48h.01" stroke={mark} strokeWidth="6" />
  </>,
  // 2. Weavio on a screen
  <>
    <rect x="42" y="22" width="156" height="98" rx="10" fill={tint} />
    <path d="M120 120v22M94 142h52" />
    <path d="M68 98V78M90 98V62M112 98V72" />
    <path d="m136 88 16-18 12 9 16-23" stroke={mark} />
  </>,
  // 3. dates agreed
  <>
    <rect x="56" y="30" width="128" height="112" rx="10" fill={tint} />
    <path d="M56 58h128M88 20v20M152 20v20" />
    <path d="M80 80h.01M107 80h.01M134 80h.01M161 80h.01M80 101h.01M107 101h.01M80 122h.01M107 122h.01" strokeWidth="5" />
    <path d="m134 112 9 9 18-20" stroke={mark} strokeWidth="3.5" />
  </>,
  // 4. the team, ready
  <>
    <circle cx="66" cy="78" r="14" />
    <path d="M38 142v-8c0-15 11-26 28-26 7 0 12 2 17 5" />
    <circle cx="174" cy="78" r="14" />
    <path d="M202 142v-8c0-15-11-26-28-26-7 0-12 2-17 5" />
    <circle cx="120" cy="62" r="18" fill={tint} />
    <path d="M84 142v-6c0-21 14-36 36-36s36 15 36 36v6" fill={tint} />
    <path d="m109 122 8 8 15-17" stroke={mark} strokeWidth="3.5" />
  </>,
  // 5. support that stays within reach
  <>
    <path d="M44 100V84a42 42 0 0 1 84 0v16" />
    <rect x="36" y="90" width="18" height="32" rx="8" fill={tint} />
    <rect x="118" y="90" width="18" height="32" rx="8" fill={tint} />
    <path d="M127 122c0 13-9 20-23 20H92" />
    <path d="M160 26h40a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12h-22l-15 13V72h-3a12 12 0 0 1-12-12V38a12 12 0 0 1 12-12z" fill={tint} />
    <path d="m170 49 7 7 13-15" stroke={mark} strokeWidth="3.5" />
  </>,
];

export function StepArt({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg viewBox="0 12 240 142" preserveAspectRatio="xMinYMax meet" className={className} fill="none" stroke="#c3daf2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {art[i]}
      <path d="M2 142h236" stroke="#dbe9f8" />
    </svg>
  );
}
