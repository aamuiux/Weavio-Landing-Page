"use client";

import { useState, type CSSProperties } from "react";
import { pricing, value } from "@/content/copyV2";
import type { L } from "@/content/copy";
import { T } from "../T";
import { Edge } from "../Edge";
import { formatNum, formatTaka, useLang, useT } from "@/lib/lang";
import { V2Icon } from "./ui";

/* ---------------- 11 business value: drag four answers, read two numbers ---------------- */
type Key = "employees" | "minutes" | "days" | "rate";
const ASK: { key: Key; label: L; unit: L; min: number; max: number; step: number }[] = [
  { key: "employees", label: value.inputs.employees, unit: value.units.people, min: 1, max: 100, step: 1 },
  { key: "minutes", label: value.inputs.minutes, unit: value.units.minutes, min: 5, max: 120, step: 5 },
  { key: "days", label: value.inputs.days, unit: value.units.days, min: 15, max: 31, step: 1 },
  { key: "rate", label: value.inputs.rate, unit: value.units.perHour, min: 50, max: 500, step: 10 },
];

export function ValueCalc() {
  const lang = useLang();
  const t = useT();
  const [v, setV] = useState<Record<Key, number>>({ employees: 10, minutes: 30, days: 26, rate: 150 });
  const [plan, setPlan] = useState("small");
  const hours = (v.employees * v.minutes * v.days) / 60;
  const worth = Math.round(hours * v.rate);
  const p = pricing.plans.find((x) => x.id === plan)!;
  const top = Math.max(worth, p.price);
  const n = (x: number) => formatNum(x, lang);

  return (
    <section id="value" aria-labelledby="value-title" className="section relative bg-card">
      <div className="wrap">
        <div className="mx-auto max-w-[900px] text-center">
          <h2 id="value-title" className="display text-[30px] sm:text-[42px] lg:text-[52px]"><T k={value.title} /></h2>
          <p className="mx-auto mt-5 max-w-[64ch] text-[17px] text-ink-2 sm:text-[18px]"><T k={value.p1} /></p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[36px] shadow-[0_50px_90px_-55px_rgb(5_29_84/0.75)] ring-1 ring-ink/10 lg:grid-cols-2">
          <div className="flex flex-col bg-white p-6 sm:p-10">
            <h3 className="font-display text-[22px] leading-snug sm:text-[26px]"><T k={value.p2} /></h3>
            <div className="mt-8 flex flex-1 flex-col justify-between gap-8">
              {ASK.map((a) => (
                <label key={a.key} className="block">
                  <span className="flex items-end justify-between gap-4">
                    <span className="text-[17px] leading-snug text-ink-2"><T k={a.label} /></span>
                    <span className="whitespace-nowrap text-[16px] text-ink-2"><span className="font-display text-[32px] leading-none text-ink">{a.key === "rate" ? "৳" : ""}{n(v[a.key])}</span> <T k={a.unit} /></span>
                  </span>
                  <input
                    type="range"
                    min={a.min}
                    max={a.max}
                    step={a.step}
                    value={v[a.key]}
                    aria-valuetext={`${n(v[a.key])} ${t(a.unit)}`}
                    onChange={(e) => setV((s) => ({ ...s, [a.key]: Number(e.target.value) }))}
                    className="slider mt-4 block w-full"
                    style={{ "--fill": `${((v[a.key] - a.min) / (a.max - a.min)) * 100}%` } as CSSProperties}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-col bg-navy p-6 text-white sm:p-10" role="group" aria-label={t(value.formTitle)}>
            <div aria-live="polite">
              <p className="text-[18px] text-white/85"><T k={value.hours} /></p>
              <p className="mt-2 font-display text-[60px] leading-none sm:text-[76px]">{formatNum(hours, lang, hours < 100 ? 1 : 0)} <span className="text-[0.42em]"><T k={value.hoursUnit} /></span></p>
              <p className="mt-3 text-[16px] text-white/75">{n(v.employees)} <T k={value.units.people} /> × {n(v.minutes)} <T k={value.units.minutes} /> × {n(v.days)} <T k={value.units.days} /></p>
            </div>

            <div className="mt-9 border-t border-white/15 pt-8">
              <p className="text-[18px] text-white/85"><T k={value.compare} /></p>
              <dl className="mt-5 flex flex-col gap-6">
                {[
                  { l: value.worth, amount: worth, tone: "bg-yellow", text: "text-yellow" },
                  { l: value.barSub, amount: p.price, tone: "bg-white", text: "text-white" },
                ].map((b) => (
                  <div key={b.l.en}>
                    <div className="flex items-end justify-between gap-4">
                      <dt className="text-[17px] leading-snug"><T k={b.l} /></dt>
                      <dd className={`whitespace-nowrap font-display text-[30px] leading-none sm:text-[36px] ${b.text}`}>{formatTaka(b.amount, lang)}</dd>
                    </div>
                    <div className="mt-3 h-4 rounded-full bg-white/12"><div className={`h-full rounded-full transition-[width] duration-300 ease-out ${b.tone}`} style={{ width: `${Math.max(2, (b.amount / top) * 100)}%` }} /></div>
                  </div>
                ))}
              </dl>
              <div role="group" aria-label={t(value.inputs.plan)} className="mt-6 grid grid-cols-3 rounded-full bg-white/10 p-1">
                {pricing.plans.map((x) => (
                  <button key={x.id} type="button" aria-pressed={plan === x.id} onClick={() => setPlan(x.id)} className={`h-11 rounded-full text-[16px] font-semibold transition-colors ${plan === x.id ? "bg-white text-ink" : "text-white hover:bg-white/10"}`}>{x.name}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-x-12 gap-y-4 lg:grid-cols-12">
          <p className="font-display text-[22px] leading-snug sm:text-[26px] lg:col-span-7"><T k={value.close} /></p>
          <p className="text-[14px] leading-relaxed text-ink-3 lg:col-span-5"><T k={value.note} /></p>
        </div>
      </div>
      <Edge shape="slope" fill="var(--color-navy)" />
    </section>
  );
}

/* ---------------- 12 pricing: three prices, readable from across the room ---------------- */
const planTone = ["bg-yellow text-ink", "bg-blue text-ink", "bg-navy-3 text-white"];
export function PricingV2() {
  return (
    <section id="pricing" aria-labelledby="price-title" className="relative bg-navy pb-28 pt-16 text-white md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="mx-auto max-w-[1080px] text-center">
          <p className="text-[17px] font-semibold text-yellow"><T k={pricing.kicker} /></p>
          <h2 id="price-title" className="display mt-3 text-[34px] sm:text-[46px] lg:text-[54px]"><T k={pricing.title} /></h2>
          <p className="mx-auto mt-4 max-w-[72ch] text-[18px] text-white/80"><T k={pricing.body} /></p>
        </div>

        <div className="mt-12 text-center">
          <h3 className="font-display text-[26px]"><T k={pricing.complete} /></h3>
          <p className="mt-1 text-[16px] text-white/75">{pricing.completeSub}</p>
        </div>

        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {pricing.plans.map((p, i) => (
              <li key={p.id} className="flex flex-col overflow-hidden rounded-[32px] bg-white text-ink shadow-[0_40px_70px_-34px_rgb(0_0_0/0.8)]">
                <div className={`px-7 py-7 sm:px-8 ${planTone[i]}`}>
                  <h4 className="font-display text-[32px] leading-none">{p.name}</h4>
                  <p className="mt-2 text-[17px] font-medium"><T k={p.band} /></p>
                </div>
                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <p className="flex items-baseline gap-2">
                    <span className="font-display text-[56px] leading-none tracking-[-0.02em] lg:text-[52px] xl:text-[62px]">
                      <span data-l="bn">{p.priceL.bn}</span>
                      <span data-l="en">{formatTaka(p.price, "en").replace("BDT ", "৳")}</span>
                    </span>
                    <span className="whitespace-nowrap text-[17px] text-ink-2"><T k={pricing.perMonth} /></span>
                  </p>
                  <p className="mt-4 min-h-[3em] text-[16px] text-ink-2"><T k={p.fit} /></p>
                  <ul className="mt-5 flex flex-col gap-3.5 border-t border-[var(--hair)] pt-6 text-[17px]">
                    {pricing.includes.map((inc) => (
                      <li key={inc.en} className="flex items-center gap-3">
                        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e6f2fe]"><V2Icon name="check" className="size-4" stroke={2.2} /></span>
                        <T k={inc} />
                      </li>
                    ))}
                  </ul>
                  <a href="#demo" className="btn btn--demo mt-9 h-14 w-full rounded-full text-[17px]"><T k={pricing.planCta} /><V2Icon name="arrow" className="size-4" /></a>
                </div>
              </li>
          ))}
        </ul>

        {/* HR and payroll on its own */}
        <div className="mt-20 grid gap-8 rounded-[32px] bg-[#e6f2fe] p-6 text-ink sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[28px] leading-tight"><T k={pricing.hrTitle} /></h3>
            <p className="mt-2 text-[17px] text-ink-2"><T k={pricing.hrBody} /></p>
          </div>
          <div className="overflow-hidden rounded-[22px] bg-white lg:col-span-8">
            <table className="w-full border-collapse text-left text-[16px] sm:text-[17px]">
              <thead>
                <tr className="bg-navy text-[15px] text-white">
                  {pricing.hrHead.map((h, i) => <th key={h.en} className={`px-4 py-3.5 font-semibold sm:px-6 ${i === 2 ? "text-right" : ""}`}><T k={h} /></th>)}
                </tr>
              </thead>
              <tbody>
                {pricing.hr.map((r) => (
                  <tr key={r.name} className="border-t border-[var(--hair)]">
                    <td className="px-4 py-4 font-semibold sm:px-6">{r.name}</td>
                    <td className="px-4 py-4 text-ink-2 sm:px-6"><T k={r.band} /></td>
                    <td className="whitespace-nowrap px-4 py-4 text-right font-display text-[22px] leading-none sm:px-6 sm:text-[26px]"><T k={r.priceL} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[58ch] text-[18px]">
            <span className="block font-semibold"><T k={pricing.unsure} /></span>
            <span className="text-white/80"><T k={pricing.help} /></span>
          </p>
          <a href="#demo" className="btn btn--demo shrink-0 rounded-full px-6"><T k={pricing.helpCta} /><V2Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
      <Edge shape="belly" fill="var(--color-card)" />
    </section>
  );
}
