"use client";

import { useState } from "react";
import { hero, nav, showcase } from "@/content/copy";
import { T } from "./T";
import { Screen, type ScreenId } from "./app/AppScreens";
import { Stamp } from "./Stamp";
import { Icon } from "./Nav";
import { Edge } from "./Edge";

// each module gets its own dyed chip, like swatches on a shade card
const tabTone: Record<ScreenId, { tone: string; icon: Parameters<typeof Icon>[0]["name"] }> = {
  dashboard: { tone: "bg-[#0393fb]", icon: "grid" },
  merchandising: { tone: "bg-[#f59e0b]", icon: "tag" },
  production: { tone: "bg-[#10b981]", icon: "layers" },
  commercial: { tone: "bg-[#f43f5e]", icon: "file" },
  hr: { tone: "bg-[#6366f1]", icon: "users" },
};

const chip = {
  lead: { bn: "সম্পূর্ণ ERP শুরু ৳১২,০০০ / মাস", en: "Complete ERP from BDT 12,000 / month" },
  link: { bn: "মূল্য দেখুন", en: "See pricing" },
};

// three modules in the hero; the full set lives in the showcase further down
const heroTabs = showcase.tabs.filter((t) => ["dashboard", "production", "hr"].includes(t.id));

export function Hero() {
  const [tab, setTab] = useState<ScreenId>("dashboard");

  return (
    <section id="top" data-sc-act="flow" className="hero relative isolate overflow-hidden">
      {/* sky: soft blue, a faint woven grid like thread on a loom */}
      <div aria-hidden="true" className="hero-sky absolute inset-0 -z-10" />

      <div className="wrap relative flex flex-col items-center pt-[104px] text-center sm:pt-[116px]">
        <a
          href="#pricing"
          className="group flex items-center gap-0 rounded-full border border-white bg-white/70 p-1 text-[13px] shadow-[0_8px_24px_-16px_rgb(5_29_84/0.45)] backdrop-blur transition-colors hover:bg-white sm:text-[14px]"
        >
          <span className="rounded-full bg-white px-3 py-1 font-display font-medium text-ink tnum sm:px-4"><T k={chip.lead} /></span>
          <span className="flex items-center gap-1 px-3 text-ink-2 group-hover:text-ink">
            <T k={chip.link} />
            <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        </a>

        <h1 className="display mt-6 max-w-[24ch] text-[32px] sm:text-[44px] lg:text-[52px]">
          <T k={hero.title} />
        </h1>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-ink-2 sm:text-[18px]">
          <T k={hero.body} />
        </p>

        <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="#demo" className="btn btn--demo h-12 w-full rounded-full px-6 text-[16px] shadow-[0_12px_28px_-14px_rgb(176_134_0/0.7)] sm:w-auto">
            <T k={nav.demo} />
          </a>
          <a href="#showcase" className="btn h-12 w-full rounded-full border border-white bg-white/80 px-6 text-[16px] text-ink backdrop-blur hover:bg-white sm:w-auto">
            <T k={hero.secondary} />
          </a>
        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-ink-2">
          {hero.facts.map((f) => (
            <li key={f.en} className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="size-4 text-ink" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <T k={f} />
            </li>
          ))}
        </ul>
      </div>

      {/* the cloth: the light sky waves down into it and cradles the module tabs */}
      <div className="hero-cloth relative mt-8 sm:mt-10">
        {/* the dip is three pieces around the tabs: blue, a curve, the tabs, a curve, blue.
            The tabs set its width, so it always fits them */}
        <div className="relative z-[1] flex h-[80px]">
          <div aria-hidden="true" className="-mr-px min-w-0 flex-1 bg-[var(--cloth-top)]" />
          <svg aria-hidden="true" viewBox="0 0 96 80" preserveAspectRatio="none" className="h-[80px] w-[40px] shrink-0 sm:w-[96px]">
            <path d="M0 0C48 0 48 80 96 80H0Z" fill="var(--cloth-top)" />
          </svg>
          <div role="tablist" aria-label="Weavio modules" className="flex min-w-0 items-center gap-2 self-stretch overflow-x-auto px-2 [scrollbar-width:none] sm:px-4">
            {heroTabs.map((s) => {
              const id = s.id as ScreenId;
              const on = tab === id;
              return (
                <button
                  key={s.id}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="hero-panel"
                  aria-label={s.name}
                  onClick={() => setTab(id)}
                  className={`flex h-11 shrink-0 items-center gap-2 rounded-[14px] border pl-1.5 text-[15px] ${on ? "pr-4" : "pr-1.5 sm:pr-4"} font-medium text-ink transition-[background-color,border-color,box-shadow] duration-200 ${
                    on
                      ? "border-white bg-white shadow-[0_10px_24px_-14px_rgb(5_29_84/0.55)]"
                      : "border-white/80 bg-white/55 hover:bg-white/85"
                  }`}
                >
                  <span className={`grid size-8 place-items-center rounded-[10px] text-white ${tabTone[id].tone}`}>
                    <Icon name={tabTone[id].icon} />
                  </span>
                  <span className={on ? "" : "hidden sm:inline"}>{s.name}</span>
                </button>
              );
            })}
          </div>
          <svg aria-hidden="true" viewBox="0 0 96 80" preserveAspectRatio="none" className="h-[80px] w-[40px] shrink-0 sm:w-[96px]">
            <path d="M0 80C48 80 48 0 96 0V80Z" fill="var(--cloth-top)" />
          </svg>
          <div aria-hidden="true" className="-ml-px min-w-0 flex-1 bg-[var(--cloth-top)]" />
        </div>

        <div className="wrap relative pb-20 pt-5 sm:pb-28 sm:pt-6">
          <div className="relative mx-auto max-w-[1120px]" data-sc-parallax="-0.05">
            <div id="hero-panel" role="tabpanel" className="rounded-[22px] border border-white/25 bg-white/10 p-2 shadow-[0_40px_80px_-40px_rgb(1_8_30/0.9)] backdrop-blur-sm sm:p-3">
              <Screen id={tab} />
            </div>
            <div className="mt-4 flex flex-col items-start gap-1 px-2 text-[12px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono">WV-SPEC · {tab.toUpperCase()}</span>
              <span className="sm:pr-36"><T k={showcase.sample} /></span>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 -right-4 z-10 hidden md:block">
              <Stamp size={132} className="!text-[#a6dbff]" />
            </div>
          </div>
        </div>
        <Edge shape="belly" fill="var(--color-card)" />
      </div>
    </section>
  );
}
