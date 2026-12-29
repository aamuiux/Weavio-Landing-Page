"use client";

import { useEffect, useRef, useState } from "react";
import { hero, nav, phone, phoneHref } from "@/content/copyV2";
import type { L } from "@/content/copy";
import { T } from "../T";
import type { ScreenId } from "../app/AppScreens";
import { DemoPill, Dropdown, Icon, type Menu } from "../Nav";
import { Edge } from "../Edge";
import { Stamp } from "../Stamp";
import { setLang, useLang, useT } from "@/lib/lang";
import { TallScreen } from "./Screens";
import { Logo, V2Icon } from "./ui";

/* ---------------- 01 navigation ---------------- */
const menus: Menu[] = [
  {
    id: "features",
    l: nav.features,
    items: [
      { href: "#m-merchandising", l: { bn: "মার্চেন্ডাইজিং", en: "Merchandising" }, d: { bn: "বায়ারের অর্ডার ও দৈনন্দিন কাজ", en: "Buyer orders and daily work" }, tone: "bg-[#f59e0b]", icon: "tag" },
      { href: "#m-production", l: { bn: "প্রোডাকশন", en: "Production" }, d: { bn: "অগ্রগতি ও প্রোডাকশন রিপোর্ট", en: "Progress and production reports" }, tone: "bg-[#10b981]", icon: "layers" },
      { href: "#m-commercial", l: { bn: "কমার্শিয়াল", en: "Commercial" }, d: { bn: "নথিপত্র, অর্ডার ও শিপমেন্ট", en: "Records, orders and shipments" }, tone: "bg-[#f43f5e]", icon: "file" },
      { href: "#m-hr", l: { bn: "HR ও পে-⁠রোল", en: "HR & Payroll" }, d: { bn: "হাজিরা, ওভারটাইম ও বেতন", en: "Attendance, overtime and payroll" }, tone: "bg-[#6366f1]", icon: "users" },
      { href: "#interface", l: { bn: "ইন্টারফেস দেখুন", en: "See the interface" }, d: { bn: "প্রতিটি মডিউলের স্ক্রিন", en: "A screen from every module" }, tone: "bg-[#0393fb]", icon: "grid" },
    ],
  },
  {
    id: "why",
    l: nav.why,
    items: [
      { href: "#custom", l: { bn: "আপনার নিয়মে ERP", en: "An ERP that adapts" }, d: { bn: "রিপোর্ট, ফর্ম ও মডিউল বদলান", en: "Change reports, forms and modules" }, tone: "bg-[#0393fb]", icon: "sliders" },
      { href: "#bangladesh", l: { bn: "বাংলাদেশের জন্য তৈরি", en: "Built for Bangladesh" }, d: { bn: "গাজীপুর থেকে সাভার", en: "From Gazipur to Savar" }, tone: "bg-[#10b981]", icon: "pin" },
      { href: "#value", l: { bn: "সময় সাশ্রয়ের হিসাব", en: "Time savings calculator" }, d: { bn: "নিজের সংখ্যা দিয়ে হিসাব করুন", en: "Run your own numbers" }, tone: "bg-[#f59e0b]", icon: "calc" },
      { href: "#start", l: { bn: "শুরু করার ধাপ", en: "Getting started" }, d: { bn: "পাঁচ ধাপে বাস্তবায়ন", en: "Implementation in five steps" }, tone: "bg-[#6366f1]", icon: "steps" },
    ],
  },
  { id: "stories", l: nav.stories, href: "#stories" },
  { id: "pricing", l: nav.pricing, href: "#pricing" },
  { id: "contact", l: nav.contact, href: "#contact" },
];

/** বাংলা | EN: both languages in view, the current one in full ink. */
function LangPair({ className = "" }: { className?: string }) {
  const lang = useLang();
  return (
    <div role="group" aria-label={lang === "bn" ? "ভাষা" : "Language"} className={`flex h-11 shrink-0 items-center rounded-full border border-[var(--hair-2)] bg-white/70 px-1.5 text-[15px] lg:max-xl:px-1 ${className}`}>
      {(["bn", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-full px-2.5 transition-colors lg:max-xl:px-2 ${l === "en" ? "relative before:absolute before:left-0 before:top-1/2 before:h-4 before:w-px before:-translate-y-1/2 before:bg-[var(--hair-2)]" : ""} ${lang === l ? "font-semibold text-ink" : "font-medium text-ink-3 hover:text-ink"}`}
        >
          {l === "bn" ? "বাংলা" : "EN"}
        </button>
      ))}
    </div>
  );
}

export function NavV2() {
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useT();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setSheet(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("keydown", esc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2 pt-1.5 sm:px-3 sm:pt-2">
      <div
        className={`mx-auto flex h-[68px] max-w-[1280px] items-center gap-3 rounded-[28px] border pl-4 pr-2 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 sm:pl-6 ${
          scrolled ? "border-white/80 bg-white/88 shadow-[0_16px_40px_-24px_rgb(5_29_84/0.45)]" : "border-white/70 bg-white/60 shadow-[0_10px_30px_-24px_rgb(5_29_84/0.35)]"
        }`}
      >
        <a href="#top" className="flex min-h-11 shrink-0 flex-col justify-center gap-1" aria-label="Weavio home">
          <Logo className="h-[21px] sm:h-[28px]" />
          <span className="hidden text-[12px] leading-none text-ink-3 sm:block"><T k={{ bn: "গার্মেন্টস ও টেক্সটাইল ERP", en: "Apparel & textile ERP" }} /></span>
        </a>

        <nav aria-label={t({ bn: "প্রধান মেনু", en: "Main" })} className="mx-auto hidden items-center gap-0.5 lg:flex [&>a]:whitespace-nowrap [&>div>button]:whitespace-nowrap lg:max-xl:gap-0 lg:max-xl:[&>a]:px-1.5 lg:max-xl:[&>a]:text-[14px] lg:max-xl:[&>div>button]:px-1.5 lg:max-xl:[&>div>button]:text-[14px]">
          {menus.map((m) =>
            m.items ? (
              <Dropdown key={m.id} m={m} open={open === m.id} setOpen={setOpen} />
            ) : (
              <a key={m.id} href={m.href} className="flex h-10 items-center rounded-full px-3 text-[15px] font-medium text-ink transition-colors hover:bg-white/70">
                <T k={m.l} />
              </a>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={phoneHref}
            aria-label={`${t(nav.talk)}: ${phone}`}
            className="hidden h-11 min-w-11 items-center justify-center gap-2 rounded-full px-2 text-[14px] font-medium text-ink transition-colors hover:bg-white/70 lg:flex"
          >
            <V2Icon name="phone" className="size-[17px] shrink-0" />
            <span className="hidden whitespace-nowrap xl:inline"><T k={nav.talk} />: <span className="tnum font-semibold">{phone}</span></span>
          </a>
          <LangPair className="hidden sm:flex" />
          <DemoPill className="hidden whitespace-nowrap md:flex" />
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-navy text-white lg:hidden"
            aria-expanded={sheet}
            aria-controls="mobile-menu"
            aria-label={t({ bn: "মেনু", en: "Menu" })}
            onClick={() => setSheet((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
              {sheet ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {sheet && (
        <div id="mobile-menu" className="mx-auto mt-2 max-h-[calc(100svh-104px)] max-w-[1280px] overflow-y-auto rounded-[24px] border border-white/80 bg-white p-3 shadow-[0_24px_48px_-24px_rgb(5_29_84/0.45)] lg:hidden">
          <nav aria-label={t({ bn: "মোবাইল মেনু", en: "Mobile" })} className="flex flex-col">
            {menus.map((m) =>
              m.items ? (
                <div key={m.id} className="border-b border-[var(--hair)] pb-2 pt-3">
                  <p className="px-3 pb-1 text-[13px] text-ink-3"><T k={m.l} /></p>
                  {m.items.map((it) => (
                    <a key={it.href} href={it.href} onClick={() => setSheet(false)} className="flex min-h-12 items-center gap-3 rounded-[12px] px-3 text-[16px] font-medium hover:bg-raised">
                      <span className={`grid size-8 shrink-0 place-items-center rounded-[9px] text-white ${it.tone}`}>
                        <Icon name={it.icon} />
                      </span>
                      <T k={it.l} />
                    </a>
                  ))}
                </div>
              ) : (
                <a key={m.id} href={m.href} onClick={() => setSheet(false)} className="flex min-h-14 items-center border-b border-[var(--hair)] px-3 text-[17px] font-medium">
                  <T k={m.l} />
                </a>
              ),
            )}
            <div className="mt-4 flex items-center justify-between px-1">
              <LangPair />
              <a href={phoneHref} className="flex min-h-11 items-center gap-2.5 text-ink">
                <V2Icon name="phone" className="size-[18px]" />
                <span className="leading-tight"><span className="block text-[13px] text-ink-2"><T k={nav.talk} /></span><span className="tnum text-[16px] font-semibold">{phone}</span></span>
              </a>
            </div>
            <DemoPill className="mt-3 w-full justify-center" onClick={() => setSheet(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------------- 02 hero ---------------- */
type HeroTab = "overview" | "production" | "hr";
const heroTabs: { id: HeroTab; name: L; tone: string; icon: Parameters<typeof Icon>[0]["name"] }[] = [
  { id: "overview", name: { bn: "কারখানার সারসংক্ষেপ", en: "Factory overview" }, tone: "bg-[#0393fb]", icon: "grid" },
  { id: "production", name: { bn: "প্রোডাকশন", en: "Production" }, tone: "bg-[#10b981]", icon: "layers" },
  { id: "hr", name: { bn: "HR ও পে-⁠রোল", en: "HR & Payroll" }, tone: "bg-[#6366f1]", icon: "users" },
];

/** "কারখানা চলবে আপনার [নিয়মে / পকেটে / নির্দেশে]": the last word turns over. Screen readers get the first one. */
function HeroTitle() {
  const [n, setN] = useState(0);
  const t = hero.title;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setN((x) => x + 1), 2600);
    return () => clearInterval(id);
  }, []);
  const at = n % t.flips.length;
  const last = n ? (n - 1) % t.flips.length : -1;
  // the slot is as wide as the longest phrase; the line slides so the phrase on show sits centred
  const line = useRef<HTMLSpanElement>(null);
  const flips = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const slot = flips.current;
    if (!slot) return;
    const centre = () => {
      const word = slot.children[at] as HTMLElement;
      line.current?.style.setProperty("--shift", `${(slot.offsetWidth - word.offsetWidth) / 2}px`);
    };
    centre();
    const ro = new ResizeObserver(centre);
    ro.observe(slot);
    return () => ro.disconnect();
  }, [at]);
  return (
    <h1 className="display mt-6 text-[33px] text-navy sm:text-[46px] lg:text-[56px]">
      <span className="sr-only"><T k={t.lead} /> <T k={t.mine} /><T k={t.flips[0]} /> <T k={t.end} /></span>
      <span aria-hidden="true">
        <span ref={line} className="hero-line block">
          <span className="hero-lead"><T k={t.lead} /></span>
          <span className="whitespace-nowrap">
            <T k={t.mine} />
            <span ref={flips} className="flips text-blue-ink">
              {t.flips.map((f, i) => <span key={f.en} className={i === at ? "is-on" : i === last ? "is-out" : ""}><T k={f} /></span>)}
            </span>
          </span>
        </span>
        <span className="block"><T k={t.end} /></span>
      </span>
    </h1>
  );
}

export function HeroV2() {
  const [tab, setTab] = useState<HeroTab>("overview");
  const screen: ScreenId = tab === "overview" ? "dashboard" : tab;

  return (
    <section id="top" data-sc-act="flow" className="hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-sky absolute inset-0 -z-10" />

      <div className="wrap relative flex flex-col items-center pt-[96px] text-center sm:pt-[104px]">
        <p className="flex items-center gap-2 rounded-full border border-white bg-white/70 px-4 py-1.5 text-[13px] font-medium text-ink shadow-[0_8px_24px_-16px_rgb(5_29_84/0.45)] backdrop-blur sm:text-[14px]">
          <span aria-hidden="true" className="relative grid size-4 place-items-center rounded-full bg-[#006a4e]"><i className="size-2 rounded-full bg-[#f42a41]" /></span>
          <T k={hero.kicker} />
        </p>

        <HeroTitle />
        <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-2 sm:text-[18px]">
          <T k={hero.body} />
        </p>

        <p className="mt-5 whitespace-nowrap text-ink">
          <span className="block text-[min(15px,4vw)] font-medium sm:text-[18px]"><T k={hero.fit} /></span>
          <span className="tnum mt-1 block font-display text-[min(18px,4.7vw)] sm:text-[24px]"><T k={hero.price} /></span>
        </p>

        <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="#demo" className="btn btn--demo h-12 w-full rounded-full px-6 text-[16px] shadow-[0_12px_28px_-14px_rgb(176_134_0/0.7)] sm:w-auto">
            <T k={hero.primary} />
            <V2Icon name="arrow" className="size-4" />
          </a>
          <a href="#how" className="btn h-12 w-full rounded-full border-2 border-[#ccd4e1] bg-white px-6 text-[16px] text-ink [transition:box-shadow_200ms_var(--ease-out),transform_120ms_var(--ease-out)] hover:shadow-[0_12px_28px_-14px_rgb(5_29_84/0.55)] sm:w-auto">
            <T k={hero.secondary} />
            <V2Icon name="down" className="size-4" />
          </a>
        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-ink-2">
          {hero.facts.map((f) => (
            <li key={f.en} className="flex items-center gap-2">
              <V2Icon name="check" className="size-4 text-ink" stroke={2} />
              <T k={f} />
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-cloth relative mt-8 sm:mt-10">
        <div className="relative z-[1] flex h-[80px]">
          <div aria-hidden="true" className="-mr-px min-w-0 flex-1 bg-[var(--cloth-top)]" />
          <svg aria-hidden="true" viewBox="0 0 96 80" preserveAspectRatio="none" className="h-[80px] w-[40px] shrink-0 sm:w-[96px]">
            <path d="M0 0C48 0 48 80 96 80H0Z" fill="var(--cloth-top)" />
          </svg>
          <div role="tablist" aria-label="Weavio modules" className="flex min-w-0 items-center gap-2 self-stretch overflow-x-auto px-2 [scrollbar-width:none] sm:px-4">
            {heroTabs.map((s) => {
              const on = tab === s.id;
              return (
                <button
                  key={s.id}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="hero-panel"
                  aria-label={s.name.en}
                  onClick={() => setTab(s.id)}
                  className={`flex h-11 shrink-0 items-center gap-2 rounded-[14px] border pl-1.5 text-[15px] ${on ? "pr-4" : "pr-1.5 sm:pr-4"} font-medium text-ink transition-[background-color,border-color,box-shadow] duration-200 ${
                    on ? "border-white bg-white shadow-[0_10px_24px_-14px_rgb(5_29_84/0.55)]" : "border-white/80 bg-white/55 hover:bg-white/85"
                  }`}
                >
                  <span className={`grid size-8 place-items-center rounded-[10px] text-white ${s.tone}`}>
                    <Icon name={s.icon} />
                  </span>
                  <span className={`whitespace-nowrap ${on ? "" : "hidden sm:inline"}`}><T k={s.name} /></span>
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
              <div className="lg:[zoom:1.12]"><TallScreen id={screen} /></div>
            </div>
            <div className="mt-4 flex flex-col items-start gap-1 px-2 text-[12px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono">app.weavio.tech · {screen}</span>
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

/* ---------------- sticky call + demo on phones ---------------- */
export function StickyBar() {
  const t = useT();
  const [show, setShow] = useState(false);
  const [deep, setDeep] = useState(false);
  useEffect(() => {
    // hidden over the demo form (it is the form's job there) and over the pinned problem scene
    const quiet = ["demo", "problem"].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const inView = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
      on();
    });
    function on() {
      setDeep(window.scrollY > window.innerHeight * 1.2);
      setShow(window.scrollY > window.innerHeight * 0.9 && inView.size === 0);
    }
    quiet.forEach((el) => io.observe(el));
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      io.disconnect();
    };
  }, []);
  return (
    <>
    {/* on phones it keeps the bar company, and leaves with it over the form and the pinned scene */}
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      aria-label={t({ bn: "উপরে ফিরে যান", en: "Back to top" })}
      className={`fixed bottom-[84px] right-3 z-40 grid size-11 place-items-center rounded-full border border-[#dfe7f1] bg-white text-navy shadow-[0_14px_30px_-12px_rgb(5_29_84/0.45)] transition-[opacity,transform,visibility,background-color,color] duration-300 hover:bg-navy hover:text-white md:bottom-6 md:right-6 md:size-12 ${
        deep ? "" : "invisible translate-y-3 opacity-0"
      } ${show ? "" : "max-md:invisible max-md:translate-y-3 max-md:opacity-0"}`}
    >
      <V2Icon name="up" className="size-5" />
    </button>
    <div
      className={`fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full border border-white/80 bg-white/90 p-1.5 shadow-[0_18px_40px_-18px_rgb(5_29_84/0.6)] backdrop-blur-xl transition-[opacity,transform] duration-300 md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-hidden={!show}
    >
      <a href={phoneHref} tabIndex={show ? 0 : -1} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-navy text-[15px] font-semibold text-white">
        <V2Icon name="phone" className="size-4" />
        <T k={nav.call} />
      </a>
      <a href="#demo" tabIndex={show ? 0 : -1} className="flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-yellow text-[15px] font-semibold text-ink">
        <T k={nav.demo} />
      </a>
    </div>
    </>
  );
}
