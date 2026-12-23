"use client";

import { useState } from "react";
import type { L } from "@/content/copy";
import { order } from "@/content/copyV2";
import { formatNum, useLang } from "@/lib/lang";
import { T } from "../T";
import { DeptLight } from "./DeptLight";
import { V2Icon, type V2IconName } from "./ui";

const deptTone: Record<string, string> = {
  done: "bg-[#eafaf3] text-good",
  live: "bg-[#e6f2fe] text-blue-ink",
  next: "bg-[#eef1f5] text-ink-2",
};
const deptIcon: V2IconName[] = ["form", "factory", "ship"];
const { buyer, lines, papers } = order.details;

function Fields({ items, wide = "" }: { items: { l: L; v: L }[]; wide?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 ${wide}`}>
      {items.map((f) => (
        <div key={f.l.en} className="min-w-0">
          <dt className="text-[13px] text-ink-3"><T k={f.l} /></dt>
          <dd className="text-[15px] font-semibold leading-snug"><T k={f.v} /></dd>
        </div>
      ))}
    </dl>
  );
}

/** Merchandising: who the buyer is and what they ordered. */
function BuyerCard() {
  return (
    <>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#7b3fa0] text-[15px] font-semibold text-white">SB</span>
        <p className="min-w-0 leading-tight">
          <span className="block text-[16px] font-semibold">{buyer.name}</span>
          <span className="block truncate text-[13px] text-ink-3">{buyer.mail}</span>
        </p>
      </div>
      <div className="mt-3.5"><Fields items={buyer.fields} wide="lg:grid-cols-2 lg:gap-y-5" /></div>
    </>
  );
}

/** Production: the four lines behind the 6,200, adding up to the numbers above. */
function LinesCard() {
  const lang = useLang();
  return (
    <ul className="grid gap-x-7 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-y-2.5">
      {lines.map((l) => (
        <li key={l.name}>
          <p className="flex items-baseline justify-between text-[14px]">
            <span className="font-semibold">{l.name}</span>
            <span className="tnum text-ink-2"><b className="font-semibold text-ink">{formatNum(l.done, lang)}</b> / {formatNum(l.plan, lang)}</span>
          </p>
          <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#dde5ef]"><i className={`block h-full rounded-full ${l.done / l.plan < 0.7 ? "bg-[#f59e0b]" : "bg-good"}`} style={{ width: `${(l.done / l.plan) * 100}%` }} /></span>
          <p className="mt-1 text-[13px] tnum text-ink-3"><T k={order.left} />: {formatNum(l.plan - l.done, lang)}</p>
        </li>
      ))}
    </ul>
  );
}

/** Commercial: the shipment and where each of its papers stands. */
function ShipmentCard() {
  return (
    <>
      <Fields items={papers.fields} wide="lg:grid-cols-[auto_auto_auto] lg:justify-between lg:gap-x-2 lg:max-xl:[&_dd]:text-[14px]" />
      <ul className="mt-3.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {papers.docs.map((p) => (
          <li key={p.name} className="flex items-center gap-2.5 rounded-[12px] bg-white px-3 py-2 text-[14px] lg:py-3">
            <span className={`grid size-5 shrink-0 place-items-center rounded-full ${p.ok ? "bg-good text-white" : "border-2 border-ink/20"}`}>{p.ok && <V2Icon name="check" className="size-3" stroke={3} />}</span>
            <span className="font-medium">{p.name}</span>
            <span className={`ml-auto text-right text-[13px] ${p.ok ? "text-good" : "text-ink-2"}`}><T k={p.state} /></span>
          </li>
        ))}
      </ul>
    </>
  );
}

type Dept = (typeof order.depts)[number];
function DeptHead({ dept, icon, active }: { dept: Dept; icon: V2IconName; active: boolean }) {
  return (
    <>
      <span className={`grid size-9 shrink-0 place-items-center rounded-full transition-colors ${active ? "bg-navy text-yellow" : "bg-[#e6f2fe] text-blue-ink"}`}><V2Icon name={icon} className="size-[17px]" /></span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="text-[15px] font-semibold">{dept.name}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-medium ${deptTone[dept.tone]}`}><T k={dept.state} /></span>
        </span>
        <span className="mt-0.5 block text-[14px] leading-snug text-ink-2"><T k={dept.text} /></span>
      </span>
    </>
  );
}

/** The order's three departments: side by side with their details on wide screens, opening one at a time below that. */
export function OrderDepts({ on }: { on: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <DeptLight>
    <ul className="grid gap-2 lg:grid-cols-3 lg:gap-4">
      {order.depts.map((dept, i) => {
        const isOpen = open === i;
        return (
          <li
            key={dept.name}
            className={`overflow-hidden rounded-[18px] border transition-[opacity,transform,background-color,border-color] duration-500 lg:border-[#dfe7f1] lg:bg-[#f7fafe] ${on ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"} ${isOpen ? "border-[#b9dcfb] bg-[#f3f8fe]" : "border-[var(--hair)] bg-white"}`}
            style={{ transitionDelay: on ? "0ms" : `${i * 120}ms` }}
          >
            <h3>
              <span className="hidden items-start gap-3 p-4 lg:flex"><DeptHead dept={dept} icon={deptIcon[i]} active /></span>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`dept-view-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-3 px-3.5 py-3 text-left sm:px-4 lg:hidden"
              >
                <DeptHead dept={dept} icon={deptIcon[i]} active={isOpen} />
                <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-blue-ink">
                  <span className="max-sm:hidden"><T k={order.details.view} /></span>
                  <svg viewBox="0 0 24 24" className={`size-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </span>
              </button>
            </h3>
            <div id={`dept-view-${i}`} className={`fold lg:!visible lg:!grid-rows-[1fr] ${isOpen ? "is-open" : ""}`}>
              <div>
                <div className="border-t border-[#dbe8f5] px-3.5 pb-4 pt-3.5 sm:px-4">
                  {i === 0 ? <BuyerCard /> : i === 1 ? <LinesCard /> : <ShipmentCard />}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
    </DeptLight>
  );
}
