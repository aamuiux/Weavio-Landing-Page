"use client";

import { useState, type CSSProperties } from "react";
import { email, faq, phoneHref, phoneL, start } from "@/content/copyV2";
import type { L } from "@/content/copy";
import { T } from "../T";
import { Edge } from "../Edge";
import { TallScreen } from "./Screens";
import { Bubble } from "../Problems";
import { toBn } from "@/lib/lang";
import { StepArt } from "./StepArt";
import { V2Icon } from "./ui";

/* ---------------- 14 implementation: the worries, then five steps that pile up as you scroll ---------------- */
const two = (i: number): L => ({ bn: toBn(`0${i + 1}`), en: `0${i + 1}` });

/** What happens at each step, drawn from the step's own sentence. */
function StepView({ i }: { i: number }) {
  if (i === 0)
    return (
      <ul className="flex flex-col gap-3">
        {([
          [{ bn: "বর্তমান সফটওয়্যার", en: "Existing software" }, "layout"],
          [{ bn: "কাজের পদ্ধতি", en: "How you work" }, "flow"],
          [{ bn: "সমস্যাগুলো", en: "Challenges" }, "clock"],
        ] as const).map(([l, icon]) => (
          <li key={l.en} className="flex items-center gap-4 rounded-[20px] bg-white px-5 py-4 text-[18px] font-semibold text-ink lg:py-3">
            <span className="grid size-11 place-items-center rounded-full bg-[#e6f2fe]"><V2Icon name={icon} className="size-5" /></span>
            <T k={l} />
            <V2Icon name="check" className="ml-auto size-5 text-good" stroke={2.4} />
          </li>
        ))}
      </ul>
    );
  if (i === 1)
    return (
      <div className="h-[300px] overflow-hidden rounded-t-[14px] text-ink lg:h-full" aria-hidden="true">
        <TallScreen id="merchandising" compact actions={false} />
      </div>
    );
  if (i === 2)
    return (
      <ul className="flex flex-col gap-3 rounded-[24px] bg-white p-5 text-[16px] font-medium text-ink">
        {([
          [{ bn: "কাস্টমাইজেশন", en: "Customization" }, "0%", "46%", "bg-blue"],
          [{ bn: "পুরোনো তথ্য স্থানান্তর", en: "Data migration" }, "26%", "42%", "bg-yellow"],
          [{ bn: "প্রশিক্ষণ", en: "Training" }, "56%", "32%", "bg-[#10b981]"],
          [{ bn: "Weavio চালু", en: "Go live" }, "88%", "12%", "bg-navy"],
        ] as [L, string, string, string][]).map(([l, left, width, tone]) => (
          <li key={l.en} className="grid gap-1.5 sm:grid-cols-[170px_1fr] sm:items-center sm:gap-4">
            <T k={l} />
            <span className="relative h-5 rounded-full bg-[#eef1f5]"><i className={`absolute inset-y-0 rounded-full ${tone}`} style={{ left, width }} /></span>
          </li>
        ))}
      </ul>
    );
  if (i === 3)
    return (
      <ul className="grid grid-cols-2 gap-3">
        {([
          { bn: "মার্চেন্ডাইজিং", en: "Merchandising" },
          { bn: "প্রোডাকশন", en: "Production" },
          { bn: "কমার্শিয়াল", en: "Commercial" },
          { bn: "HR ও পে-⁠রোল", en: "HR & Payroll" },
        ] as L[]).map((l) => (
          <li key={l.en} className="rounded-[20px] bg-white p-4 text-ink lg:flex lg:items-center lg:gap-3 lg:px-4 lg:py-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-good text-white"><V2Icon name="check" stroke={2.6} /></span>
            <span className="max-lg:mt-3 max-lg:block">
              <span className="block text-[16px] font-semibold leading-tight sm:text-[17px]"><T k={l} /></span>
              <span className="text-[15px] text-ink-2"><T k={{ bn: "প্রস্তুত", en: "Ready" }} /></span>
            </span>
          </li>
        ))}
      </ul>
    );
  return (
    <div className="flex flex-col gap-3 rounded-[20px] bg-[#e6f2fe] p-4 [zoom:1.25]">
      <Bubble me l={{ bn: "নতুন একটা রিপোর্ট লাগবে।", en: "We need a new report." }} t="3:12" />
      <Bubble l={{ bn: "কোন কোন তথ্য থাকবে, বলুন। আমরা দেখছি।", en: "Tell us what it should show. We’re on it." }} t="3:14" />
      <Bubble me l={{ bn: "লাইনভিত্তিক টার্গেট আর আউটপুট।", en: "Target and output, line by line." }} t="3:15" />
    </div>
  );
}

export function StartV2() {
  return (
    <section id="start" aria-labelledby="start-title" className="section relative bg-[#d3e9fe]">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 id="start-title" className="display text-[34px] sm:text-[48px] lg:text-[54px]"><T k={start.title} /></h2>
            <p className="mt-6 max-w-[46ch] text-[18px] text-ink-2"><T k={start.p1} /></p>
          </div>
          <div className="lg:col-span-5">
            <ul className="flex flex-col gap-2.5">
              {start.questions.map((q) => (
                <li key={q.en} className="flex items-start gap-4 rounded-[20px] bg-white px-5 py-4 text-[18px] font-medium leading-snug">
                  <span aria-hidden="true" className="font-display text-[20px] leading-[1.25] text-blue-ink">?</span>
                  <T k={q} />
                </li>
              ))}
            </ul>
            <p className="mt-6 font-display text-[24px] sm:text-[28px]"><T k={start.p2} /></p>
          </div>
        </div>

        <ol className="pile mt-14 flex flex-col gap-4 lg:gap-0">
          {start.steps.map((s, i) => (
            <li key={s.head.en} style={{ "--i": i } as CSSProperties}>
              <div className="pile-card rounded-[28px] border-[1.5px] border-[#b9dcfb] bg-white p-5 sm:p-7">
                <div className="pile-left lg:min-w-0">
                  <div className="pile-head flex items-center gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow font-display text-[20px] lg:size-11"><T k={two(i)} /></span>
                    <h3 className="font-display text-[22px] leading-tight sm:text-[28px] lg:whitespace-nowrap lg:text-[23px] xl:text-[27px]"><T k={s.head} /></h3>
                  </div>
                  <p className="pile-text mt-3 text-[17px] leading-relaxed text-ink-2 lg:max-w-[42ch] lg:text-[20px]"><T k={s.body} /></p>
                  <StepArt i={i} className="pile-art" />
                </div>
                <div className={`mt-5 flex min-h-0 flex-col justify-center overflow-hidden rounded-[18px] p-4 sm:p-6 lg:p-4 ${i % 2 ? "bg-blue" : "bg-navy"} ${i === 1 ? "!pb-0" : ""}`}>
                  {i === 1 ? <StepView i={i} /> : <div className="tall:[zoom:1.12]"><StepView i={i} /></div>}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <p>
            <span className="block font-display text-[24px] leading-snug sm:text-[30px]"><T k={start.noRush} /></span>
            <span className="mt-1 block text-[18px] text-ink-2"><T k={start.first} /></span>
          </p>
          <a href="#demo" className="btn shrink-0 rounded-full bg-navy px-6 text-white hover:bg-navy-3"><T k={start.cta} /><V2Icon name="arrow" className="size-4" /></a>
        </div>
      </div>
      <Edge shape="slope" fill="var(--color-card)" />
    </section>
  );
}

/* ---------------- 15 FAQ: one answer open at a time ---------------- */
export function FaqV2() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="section relative bg-card">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="display text-[30px] sm:text-[42px]"><T k={faq.title} /></h2>
            <div className="mt-8 rounded-[28px] bg-navy p-6 text-white">
              <p className="text-[19px] font-semibold"><T k={faq.more} /></p>
              <p className="mt-1 text-[16px] text-white/80"><T k={faq.moreBody} /></p>
              <p className="mt-5 flex flex-col gap-2 text-[17px]">
                <a href={phoneHref} className="flex items-center gap-3 hover:text-yellow">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-yellow text-ink"><V2Icon name="phone" /></span>
                  <T k={phoneL} />
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-yellow">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-white/10"><V2Icon name="mail" /></span>
                  {email}
                </a>
              </p>
            </div>
          </div>
        </div>
        <ul className="flex flex-col gap-3 lg:col-span-8">
          {faq.items.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.q.en} className={`rounded-[24px] transition-colors duration-300 ${on ? "bg-[#e6f2fe]" : "bg-raised hover:bg-[#eef1f5]"}`}>
                <h3>
                  <button type="button" id={`faq-q${i}`} aria-expanded={on} aria-controls={`faq-a${i}`} onClick={() => setOpen(on ? null : i)} className="flex min-h-16 w-full items-center justify-between gap-6 px-6 py-4 text-left text-[18px] font-semibold leading-snug">
                    <T k={f.q} />
                    <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-300 ${on ? "rotate-45 bg-yellow" : "bg-white"}`}><V2Icon name="plus" className="size-4" stroke={2.2} /></span>
                  </button>
                </h3>
                <div id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`} className={`fold ${on ? "is-open" : ""}`}>
                  <div><p className="max-w-[66ch] px-6 pb-6 text-[17px] text-ink-2"><T k={f.a} /></p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <Edge shape="hump" fill="#f6fbff" />
    </section>
  );
}
