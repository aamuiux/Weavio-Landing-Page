"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bangladesh, custom, ecosystem, modules, nav, ux } from "@/content/copyV2";
import type { L } from "@/content/copy";
import { T } from "../T";
import { Edge } from "../Edge";
import { Icon } from "../Nav";
import type { ScreenId } from "../app/AppScreens";
import { BD_PATH, BD_PINS } from "../bdMap";
import { formatNum, useLang } from "@/lib/lang";
import { PillarArt } from "./PillarArt";
import { RoleArt } from "./RoleArt";
import { TallScreen } from "./Screens";
import { ActIcon, type ActIconName } from "./ActIcons";
import { DeptIcon, type DeptIconName } from "./DeptIcons";
import { Kicker, Logo, V2Icon, type V2IconName } from "./ui";

type NavIcon = Parameters<typeof Icon>[0]["name"];

/* ---------------- 06 the Weavio ecosystem ---------------- */
const depts: { l: L; icon: DeptIconName; x: number; y: number }[] = [
  { l: { bn: "মার্চেন্ডাইজিং", en: "Merchandising" }, icon: "merchandising", x: 20, y: 14 },
  { l: { bn: "প্রোডাকশন", en: "Production" }, icon: "production", x: 80, y: 14 },
  { l: { bn: "কমার্শিয়াল", en: "Commercial" }, icon: "commercial", x: 20, y: 86 },
  { l: { bn: "HR ও পে-⁠রোল", en: "HR & Payroll" }, icon: "hr", x: 80, y: 86 },
];
// orders come in from the top two, shipments and wages go out through the bottom two
const lines = ["M20 14C20 36 23 43 34 43.5", "M80 14C80 36 77 43 66 43.5", "M34 56.5C23 57 20 64 20 86", "M66 56.5C77 57 80 64 80 86"];

export function Ecosystem() {
  return (
    <section id="ecosystem" aria-labelledby="eco-title" className="relative bg-navy pb-28 pt-20 text-white md:pb-36 md:pt-24">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 id="eco-title" className="display text-[32px] sm:text-[44px] lg:text-[50px]">
              <T k={ecosystem.title} />
            </h2>
            <p className="prose-w mt-6 text-[18px] text-white/80"><T k={ecosystem.p1} /></p>
            <p className="prose-w mt-4 text-[18px] text-white"><T k={ecosystem.p2} /></p>
            <p className="mt-8 border-l-2 border-yellow pl-4 font-display text-[20px] leading-snug text-yellow sm:text-[24px]">
              <T k={ecosystem.line} />
            </p>
          </div>

          <figure className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[520px]" role="img" aria-label="Merchandising, Production, Commercial and HR & Payroll all connected to Weavio">
              <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
                {/* blue, white and yellow travelling along the lines, the way the work moves */}
                <defs>
                  {[[14, 43.5], [56.5, 86]].map(([y1, y2], i) => (
                    <linearGradient key={y1} id={`hub-line-${i}`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={y1} y2={y2}>
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <stop key={n} className="hub-stop" offset={n / 8} stopColor={["#0393fb", "#a6dbff", "#ffd532"][Math.min(2, Math.floor((i ? 8 - n : n) / 3))]} style={{ animationDelay: `${(n / 8 - 1) * 2.4}s` }} />
                      ))}
                    </linearGradient>
                  ))}
                </defs>
                {lines.map((d, i) => (
                  <path key={d} className="flow [animation-duration:0.55s]" d={d} fill="none" stroke={`url(#hub-line-${i < 2 ? 0 : 1})`} strokeWidth="3" vectorEffect="non-scaling-stroke" strokeDasharray="5 7" strokeLinecap="round" />
                ))}
              </svg>
              {depts.map((d) => (
                <div key={d.l.en} className={`absolute flex w-[45%] -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-[20px] p-2 sm:w-[42%] sm:gap-3 sm:p-3.5 ${d.y > 50 ? "bg-blue text-ink" : "bg-navy-2 ring-1 ring-white/12"}`} style={{ left: `${d.x}%`, top: `${d.y}%` }}>
                  <DeptIcon name={d.icon} />
                  <span className="min-w-0 text-[clamp(11px,3.5vw,14px)] font-semibold leading-tight sm:text-[16px]"><T k={d.l} /></span>
                </div>
              ))}
              <div className="absolute left-1/2 top-1/2 flex size-[42%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-[0_30px_60px_-24px_rgb(1_8_30/0.9)]">
                <span aria-hidden="true" className="hub-ring absolute inset-0 rounded-full" />
                <span aria-hidden="true" className="absolute inset-1 rounded-full bg-white" />
                <Logo className="relative h-auto !w-[76%]" />
              </div>
            </div>
            <figcaption className="mx-auto mt-4 max-w-[34ch] text-center text-[17px] font-medium text-white/85"><T k={ecosystem.hub} /></figcaption>
          </figure>
        </div>

        <ul className="mt-20 grid gap-5 lg:grid-cols-3">
          {ecosystem.roles.map((r, i) => (
            <li key={r.head.en} className={`flex flex-col overflow-hidden rounded-[32px] p-7 sm:p-8 ${roleTone[i]}`}>
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <RoleArt i={i} className="h-[56px] w-auto shrink-0 sm:h-[68px] lg:h-[76px]" />
                <h3 className="font-display text-[26px] leading-tight sm:text-[30px]"><T k={r.head} /></h3>
              </div>
              <p className="mt-5 text-[18px] leading-snug"><T k={r.body} /></p>
              <div className="mt-auto pt-7"><RoleView i={i} /></div>
            </li>
          ))}
        </ul>
      </div>
      <Edge shape="hump" fill="#e6f2fe" />
    </section>
  );
}

const roleTone = ["bg-white text-ink", "bg-[#cfe8ff] text-ink", "bg-blue-ink text-white"];

/** What each of the three would actually look at first. Sample data. */
function RoleView({ i }: { i: number }) {
  const row = "flex items-center justify-between gap-3 px-4 py-3 text-[15px]";
  if (i === 0)
    return (
      <ul className="divide-y divide-[var(--hair)] rounded-[20px] bg-[#eef1f5]">
        {([
          [{ bn: "চলমান অর্ডার", en: "Active orders" }, { bn: "২৪", en: "24" }],
          [{ bn: "আজকের প্রোডাকশন", en: "Today’s production" }, { bn: "৮,২৪০", en: "8,240" }],
          [{ bn: "আজ উপস্থিত কর্মী", en: "Employees present" }, { bn: "১,২৪৮", en: "1,248" }],
        ] as [L, L][]).map(([l, v]) => (
          <li key={l.en} className={row}><T k={l} /><span className="font-display text-[20px] leading-none"><T k={v} /></span></li>
        ))}
      </ul>
    );
  if (i === 1)
    return (
      <ul className="divide-y divide-[var(--hair)] rounded-[20px] bg-white">
        {([
          [{ bn: "মার্চেন্ডাইজিং", en: "Merchandising" }, { bn: "নিশ্চিত", en: "Confirmed" }, "text-good"],
          [{ bn: "প্রোডাকশন", en: "Production" }, { bn: "Line D পিছিয়ে", en: "Line D behind" }, "text-bad"],
          [{ bn: "কমার্শিয়াল", en: "Commercial" }, { bn: "নথি তৈরি", en: "Papers ready" }, "text-good"],
        ] as [L, L, string][]).map(([l, v, tone]) => (
          <li key={l.en} className={row}><T k={l} /><span className={`flex items-center gap-2 font-semibold ${tone}`}><i className="size-2 rounded-full bg-current" /><T k={v} /></span></li>
        ))}
      </ul>
    );
  return (
    <ul className="divide-y divide-[var(--hair)] rounded-[20px] bg-white text-ink">
      {([
        [{ bn: "আজকের হাজিরা এন্ট্রি", en: "Enter today’s attendance" }, true],
        [{ bn: "কাটিং বুক আপডেট", en: "Update the cutting book" }, true],
        [{ bn: "লাইন রিপোর্ট জমা", en: "Submit the line report" }, false],
      ] as [L, boolean][]).map(([l, ok]) => (
        <li key={l.en} className={row}>
          <span className={ok ? "text-ink-3 line-through decoration-ink/30" : "font-semibold"}><T k={l} /></span>
          <span className={`grid size-6 place-items-center rounded-full ${ok ? "bg-good text-white" : "border-2 border-ink/25"}`}>{ok && <V2Icon name="check" className="size-3.5" stroke={2.6} />}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- 07 the Weavio difference: show it being customized ---------------- */
const askIcons: ActIconName[] = ["report", "screen", "route", "module"];

/** One request, told as a story: what was asked, what the report said before, what it says now. */
function ReportCompare() {
  const lang = useLang();
  const f = (n: number) => formatNum(n, lang);
  const row = "flex min-h-[118px] flex-col justify-center border-t border-[var(--hair)] px-5 sm:px-7";
  const note = "mt-auto flex items-center gap-3 px-5 py-5 text-[17px] font-semibold leading-snug sm:px-7 sm:text-[18px]";
  return (
    <div className="rounded-[36px] bg-navy p-4 text-white sm:p-8 lg:p-10">
      <div className="grid gap-x-12 gap-y-3 px-2 pt-2 lg:grid-cols-12 lg:items-center sm:px-0 sm:pt-0">
        <h3 className="font-display text-[26px] leading-tight sm:text-[34px] lg:col-span-5"><T k={custom.example} /></h3>
        <div className="lg:col-span-7">
          <p className="text-[15px] text-white/75"><T k={custom.asker} /></p>
          <p className="mt-1 font-display text-[20px] leading-snug text-yellow sm:text-[24px]">“<T k={custom.request} />”</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 text-ink lg:grid-cols-[5fr_7fr] lg:gap-6">
        <div className="flex flex-col overflow-hidden rounded-[28px] bg-[#dde4ee]">
          <h4 className="px-5 py-5 text-[20px] font-semibold sm:px-7"><T k={custom.standard} /></h4>
          <ul>
            {custom.rows.map((r) => (
              <li key={r.line} className={`${row} !border-ink/10 max-lg:min-h-[72px]`}>
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-[18px] font-semibold"><T k={{ bn: `লাইন ${r.line}`, en: `Line ${r.line}` }} /></span>
                  <span className="text-[17px]"><span className="font-display text-[24px]">{f(r.out)}</span> <T k={custom.made} /></span>
                </span>
              </li>
            ))}
          </ul>
          <p className={`${note} text-ink-2`}><span className="grid size-9 shrink-0 place-items-center rounded-full bg-white font-display text-[20px] text-bad">?</span><T k={custom.beforeNote} /></p>
        </div>

        <div className="flex flex-col overflow-hidden rounded-[28px] bg-white">
          <h4 className="px-5 py-5 text-[20px] font-semibold sm:px-7"><T k={custom.customized} /></h4>
          <ul>
            {custom.rows.map((r) => (
              <li key={r.line} className={row}>
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-[18px] font-semibold"><T k={{ bn: `লাইন ${r.line}`, en: `Line ${r.line}` }} /></span>
                  <span className="rounded-full bg-yellow px-3 py-1 text-[16px] font-semibold sm:text-[17px]">{f(r.target - r.out)} <T k={custom.toGo} /></span>
                </span>
                <span className="mt-2.5 block h-3.5 rounded-full bg-[#dde4ee]"><span className="block h-full rounded-full bg-blue" style={{ width: `${(r.out / r.target) * 100}%` }} /></span>
                <span className="mt-1.5 flex justify-between text-[15px] text-ink-2">
                  <span>{f(r.out)} <T k={custom.made} /></span>
                  <span><T k={custom.target} /> {f(r.target)}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className={`${note} bg-[#eafaf3]`}><span className="grid size-9 shrink-0 place-items-center rounded-full bg-good text-white"><V2Icon name="check" stroke={2.6} /></span><T k={custom.afterNote} /></p>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 px-2 pb-2 sm:px-0 sm:pb-0">
        <p className="font-display text-[22px] leading-snug sm:text-[28px]"><T k={custom.yours} /></p>
      </div>
    </div>
  );
}

export function Customize() {
  return (
    <section id="custom" aria-labelledby="custom-title" className="section relative bg-[#e6f2fe]">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Kicker className="text-blue-ink"><T k={custom.kicker} /></Kicker>
            <h2 id="custom-title" className="display mt-3 text-[30px] sm:text-[42px] lg:text-[48px]">
              <T k={custom.title} />
            </h2>
          </div>
          <div className="flex flex-col gap-4 text-[17px] text-ink-2 lg:col-span-5 lg:col-start-8 lg:pt-9">
            <p className="text-ink"><T k={custom.p1} /></p>
            <p><T k={custom.p2} /></p>
            <p><T k={custom.p3} /></p>
            <p className="font-semibold text-ink"><T k={custom.built} /></p>
          </div>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {custom.asks.map((a, i) => (
            <li key={a.head.en} className="flex flex-col rounded-[24px] bg-white p-6">
              <ActIcon name={askIcons[i]} />
              <h3 className="mt-5 text-[19px] font-semibold leading-snug"><T k={a.head} /></h3>
              <p className="mt-2 text-[15px] text-ink-2"><T k={a.body} /></p>
            </li>
          ))}
        </ul>

        <div className="mt-20"><ReportCompare /></div>

        <div className="mt-16 grid gap-x-12 gap-y-4 lg:grid-cols-12">
          <h3 className="text-[24px] font-semibold leading-snug sm:text-[28px] lg:col-span-4"><T k={custom.techHead} /></h3>
          <p className="text-[17px] text-ink-2 lg:col-span-4"><T k={custom.tech1} /></p>
          <p className="text-[17px] text-ink lg:col-span-4"><T k={custom.tech2} /></p>
        </div>

        <div className="mt-16 flex flex-col gap-6 rounded-[32px] bg-navy p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="display max-w-[30ch] text-[24px] sm:text-[30px]"><T k={custom.statement} /></p>
          <a href="#demo" className="btn btn--demo shrink-0 rounded-full px-6"><T k={custom.cta} /><V2Icon name="arrow" className="size-4" /></a>
        </div>
        <p className="mt-4 px-2 text-[13px] text-ink-3"><T k={custom.fine} /></p>
      </div>
      <Edge shape="wave" fill="var(--color-card)" />
    </section>
  );
}

/* ---------------- 08 core ERP modules ---------------- */
type Mod = { id: ScreenId; icon: NavIcon; tone: string; span: string; muted: string; check: string };
const moduleCards: Record<string, Mod> = {
  merchandising: { id: "merchandising", icon: "tag", tone: "bg-[#e6f2fe] text-ink", span: "lg:col-span-7", muted: "text-ink-2", check: "bg-white text-ink" },
  production: { id: "production", icon: "layers", tone: "bg-blue-ink text-white", span: "lg:col-span-5", muted: "text-white/90", check: "bg-white text-ink" },
  commercial: { id: "commercial", icon: "file", tone: "bg-navy text-white", span: "lg:col-span-5", muted: "text-white/75", check: "bg-yellow text-ink" },
  hr: { id: "hr", icon: "users", tone: "bg-[#e6f2fe] text-ink", span: "lg:col-span-7", muted: "text-ink-2", check: "bg-white text-ink" },
};

const showScreen = (id: ScreenId) => window.dispatchEvent(new CustomEvent("weavio:screen", { detail: id }));

export function ModulesV2() {
  return (
    <section id="modules" aria-labelledby="mod-title" className="section relative bg-card">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="mod-title" className="display text-[32px] sm:text-[44px] lg:col-span-7 lg:text-[52px]">
            <T k={modules.title} />
          </h2>
          <p className="prose-w text-[17px] text-ink-2 lg:col-span-5"><T k={modules.body} /></p>
        </div>

        <div className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-12">
          {modules.items.map((m) => {
            const c = moduleCards[m.id];
            return (
              <article key={m.id} id={`m-${m.id}`} className={`relative flex scroll-mt-28 flex-col overflow-hidden rounded-[32px] px-6 pt-7 sm:px-9 sm:pt-9 ${c.tone} ${c.span}`}>
                <span className="flex items-center gap-2.5 text-[14px] font-semibold">
                  <span className="grid size-9 place-items-center rounded-full bg-white/90 text-ink"><Icon name={c.icon} /></span>
                  {m.name}
                </span>
                <h3 className="mt-6 max-w-[26ch] text-[23px] font-semibold leading-snug sm:text-[27px]"><T k={m.head} /></h3>
                <p className={`prose-w mt-3 max-w-[50ch] text-[16px] ${c.muted}`}><T k={m.body} /></p>
                <ul className="mt-5 flex flex-col gap-2.5 text-[15px]">
                  {m.points.map((p) => (
                    <li key={p.en} className="flex items-start gap-3">
                      <span aria-hidden="true" className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${c.check}`}><V2Icon name="check" className="size-3.5" stroke={2.4} /></span>
                      <T k={p} />
                    </li>
                  ))}
                </ul>
                <a href="#interface" onClick={() => showScreen(c.id)} className="group mt-6 flex w-fit items-center gap-2 text-[15px] font-semibold underline-offset-4 hover:underline">
                  <T k={m.link} />
                  <span className="transition-transform group-hover:translate-x-1"><V2Icon name="arrow" className="size-4" /></span>
                </a>
                {/* the module's own screen rises from the bottom of the panel */}
                <div className="-mx-3 mt-auto h-[430px] pt-8 sm:mx-0 sm:h-[540px]" aria-hidden="true">
                  <TallScreen id={c.id} compact actions={false} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-[22px] sm:text-[26px]"><T k={modules.line} /></p>
          <a href="#demo" className="btn btn--demo w-full rounded-full px-6 text-center md:w-auto"><T k={modules.cta} /><V2Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
      <Edge shape="hump" fill="var(--color-board)" />
    </section>
  );
}

/* ---------------- 09 user experience: the interface itself ---------------- */
const uxIcons: V2IconName[] = ["layout", "form", "cloud", "support"];

export function Interface() {
  const [tab, setTab] = useState<ScreenId>("dashboard");
  const cur = ux.tabs.find((s) => s.id === tab)!;
  // a pointer taps the next module until the visitor clicks one themself
  const stage = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const pick = (id: ScreenId) => {
    setTab(id);
    setTouched(true);
  };

  useEffect(() => {
    if (touched) return;
    const place = () => {
      const box = stage.current?.getBoundingClientRect();
      const btns = [...(stage.current?.querySelectorAll<HTMLElement>("aside button") ?? [])];
      const b = btns[(btns.findIndex((x) => x.getAttribute("aria-pressed") === "true") + 1) % btns.length]?.getBoundingClientRect();
      setSpot(box && b?.width ? { x: b.right - box.left - 26, y: b.top - box.top + b.height / 2 } : null);
    };
    place();
    const ro = new ResizeObserver(place);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [touched, tab]);

  useEffect(() => {
    const on = (e: Event) => setTab((e as CustomEvent<ScreenId>).detail);
    window.addEventListener("weavio:screen", on);
    return () => window.removeEventListener("weavio:screen", on);
  }, []);

  return (
    <section id="interface" aria-labelledby="ux-title" className="relative scroll-mt-24 bg-board pb-28 pt-16 md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="ux-title" className="display text-[32px] sm:text-[44px] lg:col-span-7 lg:text-[50px]">
            <T k={ux.title} />
          </h2>
          <p className="prose-w text-[17px] text-ink-2 lg:col-span-5"><T k={ux.body} /></p>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ux.features.map((f, i) => (
            <li key={f.head.en} className="flex gap-4 rounded-[22px] bg-white p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e6f2fe] text-blue-ink"><V2Icon name={uxIcons[i]} /></span>
              <span>
                <span className="block text-[17px] font-semibold leading-snug"><T k={f.head} /></span>
                <span className="mt-1 block text-[14px] text-ink-2"><T k={f.body} /></span>
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-16 md:mt-20">
          <h3 className="display max-w-[30ch] text-[26px] sm:text-[34px] lg:text-[38px]"><T k={ux.see.title} /></h3>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-2">
            <span className="block"><T k={ux.see.p1} /></span>
            <span className="block"><T k={ux.see.p2} /></span>
          </p>
        </div>

        <h4 className="mt-10 flex items-center gap-2 text-[18px] font-semibold"><V2Icon name="layout" /><T k={ux.explore} /></h4>

        <div role="group" aria-label="Weavio modules" className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:hidden">
          {ux.tabs.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={tab === s.id}
              onClick={() => setTab(s.id as ScreenId)}
              className={`h-10 shrink-0 rounded-full px-4 text-[14px] font-medium transition-colors ${tab === s.id ? "bg-ink text-white" : "bg-white text-ink"}`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div ref={stage} className="relative mt-4 md:mt-10">
          <div aria-hidden="true" className="absolute -top-7 left-[150px] z-10 hidden -rotate-2 items-center gap-2 rounded-full bg-yellow px-4 py-2 text-[14px] font-semibold text-ink shadow-[0_14px_24px_-14px_rgb(5_29_84/0.6)] md:flex">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            <T k={ux.hint} />
          </div>
          <div className="overflow-hidden rounded-[28px] bg-white p-2 shadow-[0_40px_80px_-44px_rgb(5_29_84/0.6)] ring-1 ring-ink/5 sm:p-3">
            <div className="flex h-10 items-center gap-3 px-3">
              <span className="flex gap-1.5" aria-hidden="true">
                {["#ffd532", "#0393fb", "#051d54"].map((c) => <i key={c} className="size-3 rounded-full" style={{ background: c }} />)}
              </span>
              <span className="mx-auto rounded-full bg-[#f3f6fa] px-4 py-1 font-mono text-[11px] text-ink-3">app.weavio.tech / {tab}</span>
            </div>
            <div className="lg:[zoom:1.12]"><TallScreen id={tab} onNav={pick} /></div>
          </div>
          {spot && !touched && (
            <span aria-hidden="true" className="tap pointer-events-none absolute z-10" style={{ left: spot.x, top: spot.y }}>
              <i className="tap-ring" />
              <svg viewBox="0 0 24 24" className="tap-hand" fill="#fff" stroke="#051d54" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 11.200V4.500a1.750 1.750 0 0 1 3.500 0V10l.2-.6a1.600 1.600 0 0 1 3.100.6l.1.500a1.550 1.550 0 0 1 2.900.7l.1.600a1.450 1.450 0 0 1 2.600.9v2.800a6.500 6.500 0 0 1-6.500 6.500h-1.300a6.500 6.500 0 0 1-5.200-2.600L4.900 14.900a1.700 1.700 0 0 1 2.600-2.100z" />
              </svg>
            </span>
          )}
          <div className="mt-4 flex flex-col gap-1 px-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-[16px] text-ink"><span className="font-semibold">{cur.name}</span> <span className="text-ink-2"><T k={cur.cap} /></span></p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 rounded-[28px] bg-navy px-6 py-7 text-white sm:px-9 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[52ch] text-[18px] font-medium"><T k={ux.team} /></p>
          <a href="#demo" className="btn btn--demo shrink-0 rounded-full px-6"><T k={nav.demo} /><V2Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
      <Edge shape="belly" fill="var(--color-navy)" />
    </section>
  );
}

/* ---------------- 10 built for Bangladesh ---------------- */
const pinLabels = [
  { key: "gazipur", lx: 412, ly: 150, coord: "23.99° N, 90.42° E" },
  { key: "narayanganj", lx: 412, ly: 350, coord: "23.62° N, 90.50° E" },
  { key: "savar", lx: -150, ly: 196, coord: "23.86° N, 90.26° E" },
] as const;
const VB = { x: -160, w: 730, h: 548 };
const pct = (x: number, y: number) => ({ left: `${((x - VB.x) / VB.w) * 100}%`, top: `${(y / VB.h) * 100}%` });

export function BangladeshV2() {
  return (
    <section id="bangladesh" aria-labelledby="bd-title" className="relative bg-navy pb-28 pt-16 text-white md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="bd-title" className="display text-[32px] sm:text-[44px] lg:text-[50px]">
              <T k={bangladesh.title} />
            </h2>
            <p className="prose-w mt-6 text-[17px] text-white/75"><T k={bangladesh.p1} /></p>
            <p className="mt-4 text-[18px] font-semibold text-white"><T k={bangladesh.p2} /></p>
          </div>

          <div className="relative mx-auto w-full max-w-[680px] lg:col-span-7" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
            <svg viewBox={`${VB.x} 0 ${VB.w} ${VB.h}`} className="absolute inset-0 size-full" aria-hidden="true">
              <path d={BD_PATH} fill="#0b2b6e" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1.5" strokeLinejoin="round" />
              {pinLabels.map((l) => {
                const [x, y] = BD_PINS[l.key];
                const ex = l.lx < 0 ? l.lx + 150 : l.lx - 10;
                return <path key={l.key} className="flow max-sm:hidden" d={`M${x} ${y}C${(x + ex) / 2} ${y} ${(x + ex) / 2} ${l.ly + 22} ${ex} ${l.ly + 22}`} fill="none" stroke="#ffd532" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="5 7" strokeLinecap="round" />;
              })}
              {pinLabels.map((l, i) => {
                const [x, y] = BD_PINS[l.key];
                return (
                  <g key={l.key}>
                    {[0, 1].map((n) => <circle key={n} className="ripple" cx={x} cy={y} r="30" fill="rgb(255 213 50 / 0.16)" stroke="#ffd532" strokeWidth="1.5" style={{ "--d": `${n * 3 + i * 0.8}s` } as CSSProperties} />)}
                    <circle cx={x} cy={y} r="5" fill="#ffd532" stroke="#051d54" strokeWidth="1.5" />
                  </g>
                );
              })}
            </svg>
            {pinLabels.map((l) => {
              const place = bangladesh.places.find((p) => p.key === l.key)!;
              return (
                <div key={l.key} className="absolute hidden w-[21%] min-w-[118px] sm:block" style={pct(l.lx, l.ly)}>
                  <span className="block font-display text-[20px] leading-tight sm:text-[22px] md:text-[28px] lg:text-[22px] xl:text-[28px]"><T k={place} /></span>
                  <span className="mt-0.5 block text-[13px] text-white/75 sm:text-[14px]"><T k={place.note} /></span>
                  <span className="mt-1 hidden font-mono text-[11px] text-white/55 sm:block">{l.coord}</span>
                </div>
              );
            })}
          </div>
        </div>

        <ul className="mt-6 grid grid-cols-3 gap-3 sm:hidden">
          {bangladesh.places.map((p) => (
            <li key={p.key}>
              <span className="flex items-center gap-1.5 font-display text-[17px] leading-tight"><i className="size-2 shrink-0 rounded-full bg-yellow" /><T k={p} /></span>
              <span className="mt-1 block text-[13px] leading-snug text-white/75"><T k={p.note} /></span>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {bangladesh.pillars.map((p, i) => (
            <div key={p.head.en} className="rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10">
              <PillarArt i={i} />
              <h3 className="mt-5 text-[20px] font-semibold leading-snug"><T k={p.head} /></h3>
              <p className="mt-2 text-[16px] text-white/70"><T k={p.body} /></p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-[19px] text-white/85 sm:text-[22px]"><T k={bangladesh.line1} /></p>
          <p className="display mt-3 text-[27px] text-yellow sm:text-[34px] lg:text-[42px]"><T k={bangladesh.line2} /></p>
        </div>
      </div>
      <Edge shape="wave" fill="var(--color-card)" />
    </section>
  );
}
