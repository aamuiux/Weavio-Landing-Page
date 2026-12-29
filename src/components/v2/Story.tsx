"use client";

import { useEffect, useRef, useState } from "react";
import { credibility as cred1 } from "@/content/copy";
import { credibility, order, problem } from "@/content/copyV2";
import { T } from "../T";
import { Edge } from "../Edge";
import { Problems } from "../Problems";
import { formatNum, useLang } from "@/lib/lang";
import { Kicker, V2Icon } from "./ui";
import { OrderDepts } from "./OrderDepts";
import { ActIcon, type ActIconName } from "./ActIcons";

/* ---------------- 03 customer credibility ---------------- */
export function CredibilityV2() {
  return (
    <section aria-labelledby="cred-title" className="relative bg-card pb-24 pt-14 md:pb-32 md:pt-16">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="cred-title" className="display text-[26px] sm:text-[34px]">
            <T k={credibility.title} />
          </h2>
          <p className="mt-4 max-w-[46ch] text-[16px] text-ink-2"><T k={credibility.body} /></p>
        </div>
        <ul className="grid grid-cols-2 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_48px_-36px_rgb(5_29_84/0.45)] ring-1 ring-ink/[0.08] sm:grid-cols-3 lg:col-span-7">
          {cred1.logos.map((l, i) => (
            <li
              key={l.name}
              className={`grid h-32 place-items-center border-[var(--hair)] px-6 sm:h-36 ${i % 2 === 0 ? "border-r" : ""} ${i < 4 ? "border-b" : ""} sm:border-r sm:[&:nth-child(3n)]:border-r-0 ${i < 3 ? "sm:border-b" : "sm:border-b-0"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.name} width={150} height={64} className={`h-auto w-auto ${"square" in l && l.square ? "max-h-[58px] max-w-[76px]" : "max-h-11 max-w-[124px]"}`} />
            </li>
          ))}
          <li>
            <a href="#demo" className="group flex h-32 flex-col justify-between bg-navy p-5 text-white transition-colors hover:bg-navy-2 sm:h-36">
              <span className="text-[15px] font-semibold leading-snug"><T k={credibility.next} /></span>
              <span className="flex items-center gap-2 text-[14px] text-yellow">
                <T k={{ bn: "ফ্রি ডেমো বুক করুন", en: "Book a free demo" }} />
                <span className="transition-transform group-hover:translate-x-1"><V2Icon name="arrow" className="size-4" /></span>
              </span>
            </a>
          </li>
        </ul>
      </div>
      <Edge shape="wave" fill="#e6f2fe" />
    </section>
  );
}

/* ---------------- 04 the problem: version 1's factory day on version 2's pale blue ---------------- */
export function Day() {
  return (
    <div id="problem" className="bg-[#e6f2fe]">
      <Problems more="#how" />
    </div>
  );
}

const painIcon: ActIconName[] = ["clock", "rows", "stuck", "outside"];

export function Pains() {
  return (
    <section aria-labelledby="pains-title" className="relative bg-[#e6f2fe] pb-28 pt-12 md:pb-36 md:pt-16">
      <div className="wrap">
        <h2 id="pains-title" className="display mb-10 text-[28px] sm:text-[40px]"><T k={problem.everyday} /></h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problem.pains.map((p, i) => (
            <li key={p.head.en} className="flex flex-col rounded-[24px] bg-white p-6 shadow-[0_1px_0_rgb(5_29_84/0.06)]">
              <ActIcon name={painIcon[i]} />
              <h3 className="mt-5 text-[19px] font-semibold leading-snug"><T k={p.head} /></h3>
              <p className="mt-2 text-[15px] text-ink-2"><T k={p.body} /></p>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <p className="text-[18px] text-ink-2 lg:col-span-5"><T k={problem.close1} /></p>
          <p className="display text-[26px] sm:text-[34px] lg:col-span-7"><T k={problem.close2} /></p>
        </div>
      </div>
      <Edge shape="belly" fill="var(--color-card)" />
    </section>
  );
}

/* ---------------- 05 see Weavio in action: the same question, one screen ---------------- */
const QTY = 8000;
const DONE = 6200;

function useInView<T extends Element>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on] as const;
}

function useTween(on: boolean, ms = 1400) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setT(1));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      setT(1 - Math.pow(1 - k, 3));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, ms]);
  return t;
}

export function OrderStory() {
  const lang = useLang();
  const [ref, on] = useInView<HTMLDivElement>();
  const t = useTween(on);
  const done = Math.round(DONE * t);
  const pct = (DONE / QTY) * 100 * t;

  return (
    <section id="how" aria-labelledby="how-title" className="section relative bg-card">
      <div className="wrap">
        <div className="grid gap-10 lg:gap-12">
          <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <div className="lg:col-span-7">
            <Kicker className="text-blue-ink"><T k={order.kicker} /></Kicker>
            <h2 id="how-title" className="display mt-3 text-[30px] sm:text-[42px] lg:text-[48px]">
              <T k={order.title} />
            </h2>
            </div>
            <div className="lg:col-span-5">
            <p className="prose-w mt-5 text-[18px] text-ink-2"><T k={order.body} /></p>
            <p className="mt-5 flex items-center gap-3 text-[15px] text-ink-2">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e6f2fe] text-blue-ink"><V2Icon name="clock" className="size-4" /></span>
              <T k={order.asked} />
            </p>
            </div>
          </div>

          {/* the order card: what everyone was calling each other about */}
          <div ref={ref}>
            <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_40px_80px_-44px_rgb(5_29_84/0.6)] ring-1 ring-ink/[0.07]" role="group" aria-label="Order PO-2417, sample data">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 bg-navy px-5 py-4 text-white sm:px-6">
                <span className="text-[15px] font-semibold"><T k={order.head} /></span>
                <span className="text-white/40">/</span>
                <span className="font-mono text-[13px]">PO-2417</span>
                <span className="ml-auto flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[13px]">
                  <i className="size-2 rounded-full bg-yellow" />
                  <T k={order.status} />
                </span>
              </div>

              <div className="p-5 sm:p-6 lg:grid lg:grid-cols-2 lg:gap-x-8">
                <div className="flex h-11 items-center gap-3 rounded-full border border-[var(--hair-2)] px-4 text-[15px]">
                  <V2Icon name="search" className="size-4 text-ink-3" />
                  <span className="font-mono text-[14px]">PO-2417</span>
                  <span className={`h-5 w-px bg-blue ${on ? "opacity-0" : ""}`} aria-hidden="true" />
                  <span className="ml-auto text-[13px] text-ink-3"><T k={{ bn: "১টি অর্ডার পাওয়া গেছে", en: "1 order found" }} /></span>
                </div>

                <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
                  {[
                    { l: order.qty, v: QTY, tone: "bg-[#f5f7fa]" },
                    { l: order.done, v: done, tone: "bg-[#eafaf3]" },
                    { l: order.left, v: QTY - done, tone: "bg-[#fff6d1]" },
                  ].map((s) => (
                    <div key={s.l.en} className={`flex flex-col justify-between rounded-[18px] px-3 py-3 sm:px-4 sm:py-4 ${s.tone}`}>
                      <dt className="text-[13px] text-ink-2"><T k={s.l} /></dt>
                      <dd className="mt-1 font-display text-[24px] leading-none tnum sm:text-[36px]">{formatNum(s.v, lang)}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 lg:self-end">
                  <div className="mb-2 flex items-baseline justify-between text-[14px]">
                    <span className="font-semibold tnum">{formatNum(Math.round(pct * 10) / 10, lang, 1)}% <T k={order.pct} /></span>
                    <span className="text-ink-3 tnum">{formatNum(done, lang)} / {formatNum(QTY, lang)}</span>
                  </div>
                  <div className="h-3 rounded-full bg-[#eef1f5]">
                    <div className="h-full rounded-full bg-blue" style={{ width: `${pct}%` }} />
                  </div>
                </div>

                <OrderDepts on={on} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-[18px] text-ink-2"><T k={order.why} /></p>
            <p className="display mt-3 text-[24px] sm:text-[30px]"><T k={order.first} /></p>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-[28px] bg-[#e6f2fe] p-6 sm:p-7 lg:col-span-5">
            <p className="text-[18px] font-semibold leading-snug"><T k={order.bring} /></p>
            <a href="#demo" className="btn btn--demo rounded-full px-6"><T k={order.cta} /><V2Icon name="arrow" className="size-4" /></a>
          </div>
        </div>
      </div>
      <Edge shape="slope" fill="var(--color-navy)" />
    </section>
  );
}
