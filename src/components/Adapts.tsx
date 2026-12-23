"use client";

import { useState } from "react";
import { adapts, type L } from "@/content/copy";
import { T } from "./T";
import { AppFrame } from "./app/AppScreens";
import { Stamp } from "./Stamp";
import { Edge } from "./Edge";

type Group = "line" | "buyer" | "floor";

const groupOpts: { id: Group; l: L }[] = [
  { id: "line", l: { bn: "লাইন অনুযায়ী", en: "By line" } },
  { id: "buyer", l: { bn: "বায়ার অনুযায়ী", en: "By buyer" } },
  { id: "floor", l: { bn: "ফ্লোর অনুযায়ী", en: "By floor" } },
];
const approvalOpts: { n: 1 | 2 | 3; l: L }[] = [
  { n: 1, l: { bn: "১ জন", en: "1 person" } },
  { n: 2, l: { bn: "২ জন", en: "2 people" } },
  { n: 3, l: { bn: "৩ জন", en: "3 people" } },
];
const chain = ["GM", "Merchandiser → GM", "Merchandiser → GM → MD"];

const rowsBy: Record<Group, [string, string, string, string][]> = {
  line: [
    ["Line 01", "1,240", "1,180", "Enzyme"],
    ["Line 02", "1,240", "1,262", "Garment dye"],
    ["Line 03", "1,100", "905", "Enzyme"],
    ["Line 04", "1,100", "1,094", "Rinse"],
  ],
  buyer: [
    ["MK-466", "12,000", "9,840", "Enzyme"],
    ["NR-210", "8,500", "7,010", "Rinse"],
    ["UK-088", "6,200", "3,960", "Garment dye"],
  ],
  floor: [
    ["Floor 1 · Knitting", "3,880", "3,702", "Enzyme"],
    ["Floor 2 · Linking", "2,960", "2,955", "Rinse"],
    ["Floor 3 · Finishing", "4,105", "3,610", "Garment dye"],
  ],
};

export function Adapts() {
  const [approvals, setApprovals] = useState<1 | 2 | 3>(2);
  const [group, setGroup] = useState<Group>("line");
  const [wash, setWash] = useState(false);
  const [stampKey, setStampKey] = useState(0);

  const bump = () => setStampKey((k) => k + 1);

  return (
    <section id="adapt" aria-labelledby="adapt-title" className="relative bg-[#e6f2fe] pb-28 pt-20 md:pb-36 md:pt-28">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="adapt-title" className="display text-[32px] sm:text-[46px] lg:col-span-7 lg:text-[56px]">
            <T k={adapts.title} />
          </h2>
          <div className="flex flex-col gap-4 text-[17px] text-ink lg:col-span-5 lg:pt-3">
            <p className="font-semibold"><T k={adapts.p1} /></p>
            <p className="text-ink-2"><T k={adapts.p2} /></p>
            <p className="text-ink-2"><T k={adapts.p3} /></p>
          </div>
        </div>

        {/* traditional ERP against the Weavio approach, as two panels side by side */}
        <div className="mt-14 grid overflow-hidden rounded-[32px] shadow-[0_24px_48px_-36px_rgb(5_29_84/0.5)] md:grid-cols-2">
          {[0, 1].map((side) => (
            <div key={side} className={side === 0 ? "bg-white px-6 py-8 sm:px-9" : "bg-navy px-6 py-8 text-white sm:px-9"}>
              <h3 className={`text-[18px] font-semibold ${side === 0 ? "text-ink/70" : "text-yellow"}`}><T k={adapts.tableHead[side]} /></h3>
              <ul className="mt-5 flex flex-col">
                {adapts.rows.map((r, i) => (
                  <li key={i} className={`flex items-start gap-3 py-3.5 text-[16px] ${i ? (side === 0 ? "border-t border-ink/10" : "border-t border-white/12") : ""}`}>
                    <span aria-hidden="true" className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full ${side === 0 ? "bg-ink/10 text-ink/60" : "bg-yellow text-ink"}`}>
                      <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                        <path d={side === 0 ? "M18 6 6 18M6 6l12 12" : "M20 6 9 17l-5-5"} />
                      </svg>
                    </span>
                    <span className={side === 0 ? "text-ink/75" : "font-medium"}><T k={r[side]} /></span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="font-display text-[30px] leading-tight sm:text-[38px]"><T k={adapts.diff} /></p>
            <p className="prose-w mt-4 text-[17px] text-ink-2"><T k={adapts.p4} /></p>
            <ul className="mt-8 flex flex-col gap-2.5">
              {adapts.asks.map((a) => (
                <li key={a.en} className="flex w-fit items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-[15px] font-medium">
                  <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-[13px] text-yellow">?</span>
                  <T k={a} />
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[16px] text-ink-2"><T k={adapts.talk} /></p>
          </div>

          {/* the dip bench: pick the rules, the report follows */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_30px_60px_-36px_rgb(5_29_84/0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hair)] px-6 py-4">
                <span className="text-[16px] font-semibold">
                  <T k={{ bn: "নিজে চেষ্টা করে দেখুন: আপনার কারখানার নিয়ম বেছে নিন", en: "Try it: set your factory’s rules" }} />
                </span>
                <span className="rounded-full bg-[#e6f2fe] px-3 py-1 text-[13px] text-ink-2">
                  <T k={{ bn: "নিচের রিপোর্ট সাথে সাথে বদলাবে", en: "The report below updates as you choose" }} />
                </span>
              </div>
              <div className="grid gap-5 px-6 py-5 sm:grid-cols-3">
                <Control label={{ bn: "অর্ডার অনুমোদন দেন", en: "Order approval by" }}>
                  {approvalOpts.map((o) => (
                    <Opt key={o.n} on={approvals === o.n} onClick={() => { setApprovals(o.n); bump(); }}>
                      <T k={o.l} />
                    </Opt>
                  ))}
                </Control>
                <Control label={{ bn: "প্রোডাকশন রিপোর্ট", en: "Production report" }}>
                  {groupOpts.map((o) => (
                    <Opt key={o.id} on={group === o.id} onClick={() => { setGroup(o.id); bump(); }}>
                      <T k={o.l} />
                    </Opt>
                  ))}
                </Control>
                <Control label={{ bn: "অর্ডার ফর্মে নতুন তথ্য", en: "New field on the order form" }}>
                  <Opt on={!wash} onClick={() => { setWash(false); bump(); }}><T k={{ bn: "দরকার নেই", en: "None" }} /></Opt>
                  <Opt on={wash} onClick={() => { setWash(true); bump(); }}><T k={{ bn: "ওয়াশ টাইপ", en: "Wash type" }} /></Opt>
                </Control>
              </div>

              <div className="relative px-3 pb-3 sm:px-4 sm:pb-4">
                <div className="swatch px-3 pb-6 pt-6 sm:px-5">
                  <AppFrame active="production" title={`Production report · ${group === "line" ? "by line" : group === "buyer" ? "by buyer" : "by floor"}`} compact>
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="text-ink-3">Approval</span>
                      {chain[approvals - 1].split(" → ").map((c, i, a) => (
                        <span key={c} className="flex items-center gap-2">
                          <span className="rounded-md border border-[var(--hair)] bg-[#f3f6fa] px-2 py-[3px]">{c}</span>
                          {i < a.length - 1 && <svg viewBox="0 0 24 24" className="size-3 text-ink-3" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>}
                        </span>
                      ))}
                    </div>
                    <div className="overflow-hidden rounded-lg border border-[var(--hair)]">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="bg-[#f3f6fa] text-[11px] text-ink-3">
                            <th className="px-3 py-2 font-medium">{group === "line" ? "Line" : group === "buyer" ? "Buyer" : "Floor"}</th>
                            <th className="px-3 py-2 text-right font-medium">Target</th>
                            <th className="px-3 py-2 text-right font-medium">Done</th>
                            {wash && <th className="px-3 py-2 font-medium text-blue-ink">Wash type</th>}
                          </tr>
                        </thead>
                        <tbody>
                          {rowsBy[group].map((r) => (
                            <tr key={r[0]} className="border-t border-[var(--hair)]">
                              <td className="px-3 py-[7px]">{r[0]}</td>
                              <td className="px-3 py-[7px] text-right tnum">{r[1]}</td>
                              <td className="px-3 py-[7px] text-right tnum">{r[2]}</td>
                              {wash && <td className="px-3 py-[7px] text-blue-ink">{r[3]}</td>}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </AppFrame>
                </div>
                <div key={stampKey} className="stamp-press absolute -bottom-1 right-6 sm:right-10">
                  <Stamp size={104} className="!text-[#a6dbff]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="display text-[26px] sm:text-[34px]"><T k={adapts.line} /></p>
          <a href="#demo" className="btn w-full rounded-full bg-ink px-6 text-center text-white hover:bg-navy-2 md:w-auto"><T k={{ bn: "প্রয়োজন নিয়ে কথা বলুন", en: "Talk to us about it" }} /></a>
        </div>
      </div>
      <Edge shape="wave" fill="var(--color-navy)" />
    </section>
  );
}

function Control({ label, children }: { label: L; children: React.ReactNode }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-2 text-[14px] text-ink-3"><T k={label} /></legend>
      <div className="flex flex-col gap-2">{children}</div>
    </fieldset>
  );
}

function Opt({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3 text-left text-[15px] transition-colors ${
        on ? "border-ink bg-yellow text-ink" : "border-[var(--hair-2)] bg-white text-ink-2 hover:border-[rgb(5_29_84/0.4)]"
      }`}
    >
      {children}
      {on && (
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      )}
    </button>
  );
}
