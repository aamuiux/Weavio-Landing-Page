"use client";

import { useEffect, useRef, useState } from "react";
import { nav, phone, phoneHref, type L } from "@/content/copy";
import { T } from "./T";
import { setLang, useLang, useT } from "@/lib/lang";

export function Wordmark({ className = "", invert = false }: { className?: string; invert?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/weavio.png"
      alt="Weavio"
      width={122}
      height={24}
      className={`h-6 w-auto ${invert ? "brightness-0 invert" : ""} ${className}`}
    />
  );
}

/* ---------------- menu model ---------------- */

export type Item = { href: string; l: L; d: L; tone: string; icon: keyof typeof icons };
export type Menu = { id: string; l: L; items?: Item[]; href?: string };

const menus: Menu[] = [
  {
    id: "features",
    l: nav.links[0],
    items: [
      { href: "#m-merchandising", l: { bn: "মার্চেন্ডাইজিং", en: "Merchandising" }, d: { bn: "বায়ারের অর্ডার, স্টাইল ও শিপমেন্ট", en: "Buyer orders, styles and shipments" }, tone: "bg-[#f59e0b]", icon: "tag" },
      { href: "#m-production", l: { bn: "প্রোডাকশন", en: "Production" }, d: { bn: "লাইন আউটপুট, বুক ও পিস রেট", en: "Line output, books and piece rates" }, tone: "bg-[#10b981]", icon: "layers" },
      { href: "#m-commercial", l: { bn: "কমার্শিয়াল", en: "Commercial" }, d: { bn: "LC, BTB ও রপ্তানি নথি", en: "LC, BTB and export documents" }, tone: "bg-[#f43f5e]", icon: "file" },
      { href: "#m-hr", l: { bn: "HR ও পে-রোল", en: "HR & Payroll" }, d: { bn: "হাজিরা, ওভারটাইম ও বেতন", en: "Attendance, overtime and salary" }, tone: "bg-[#6366f1]", icon: "users" },
      { href: "#showcase", l: { bn: "সব স্ক্রিন দেখুন", en: "See every screen" }, d: { bn: "ড্যাশবোর্ড থেকে পে-রোল পর্যন্ত", en: "From dashboard to payroll" }, tone: "bg-[#0393fb]", icon: "grid" },
    ],
  },
  {
    id: "why",
    l: nav.links[1],
    items: [
      { href: "#adapt", l: { bn: "আপনার নিয়মে ERP", en: "An ERP that adapts" }, d: { bn: "রিপোর্ট, ফর্ম ও কাজের পদ্ধতি বদলান", en: "Change reports, forms and workflows" }, tone: "bg-[#0393fb]", icon: "sliders" },
      { href: "#why", l: { bn: "বাংলাদেশের জন্য তৈরি", en: "Built for Bangladesh" }, d: { bn: "গাজীপুর থেকে সাভার", en: "From Gazipur to Savar" }, tone: "bg-[#10b981]", icon: "pin" },
      { href: "#calculator", l: { bn: "সময় ও খরচের হিসাব", en: "Time and cost calculator" }, d: { bn: "নিজের সংখ্যা দিয়ে হিসাব করুন", en: "Run your own numbers" }, tone: "bg-[#f59e0b]", icon: "calc" },
      { href: "#steps", l: { bn: "শুরু করার ধাপ", en: "Getting started" }, d: { bn: "চার ধাপে বাস্তবায়ন", en: "Implementation in four steps" }, tone: "bg-[#6366f1]", icon: "steps" },
    ],
  },
  { id: "stories", l: nav.links[2], href: "#stories" },
  { id: "pricing", l: nav.links[3], href: "#pricing" },
  { id: "contact", l: nav.links[4], href: "#contact" },
];

const tagline: L = { bn: "গার্মেন্টস ও টেক্সটাইল ERP", en: "Garments & textile ERP" };

/* ---------------- pieces ---------------- */

export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useLang();
  const next = lang === "bn" ? "en" : "bn";
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      lang={next}
      aria-label={lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
      className={`flex h-11 items-center gap-2 rounded-full border border-[var(--hair-2)] bg-white/70 px-4 text-[15px] font-medium text-ink transition-colors hover:border-[rgb(5_29_84/0.35)] hover:bg-white ${className}`}
    >
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
      {next === "bn" ? "বাংলা" : "EN"}
    </button>
  );
}

export function DemoPill({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a
      href="#demo"
      onClick={onClick}
      className={`group flex h-12 items-center gap-3 rounded-full bg-yellow pl-1.5 pr-5 text-[15px] font-semibold text-ink transition-colors hover:bg-yellow-2 ${className}`}
    >
      <span className="grid size-9 place-items-center rounded-full bg-navy text-yellow">
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18M9 15l2 2 4-4" />
        </svg>
      </span>
      <T k={nav.demo} />
    </a>
  );
}

export function Dropdown({ m, open, setOpen }: { m: Menu; open: boolean; setOpen: (id: string | null) => void }) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enter = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(m.id);
  };
  const leave = () => {
    timer.current = setTimeout(() => setOpen(null), 140);
  };
  return (
    <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`menu-${m.id}`}
        onClick={() => setOpen(open ? null : m.id)}
        className={`flex h-10 items-center gap-1.5 rounded-full px-3 text-[15px] font-medium transition-colors ${open ? "bg-white text-ink" : "text-ink hover:bg-white/70"}`}
      >
        <T k={m.l} />
        <svg viewBox="0 0 24 24" className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div
        id={`menu-${m.id}`}
        className={`absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
      >
        <ul className="rounded-[20px] border border-white/80 bg-white p-2 shadow-[0_24px_48px_-24px_rgb(5_29_84/0.45)]">
          {m.items!.map((it) => (
            <li key={it.href}>
              <a href={it.href} onClick={() => setOpen(null)} className="flex items-start gap-3 rounded-[14px] p-3 transition-colors hover:bg-raised">
                <span className={`grid size-9 shrink-0 place-items-center rounded-[10px] text-white ${it.tone}`}>
                  <Icon name={it.icon} />
                </span>
                <span className="flex flex-col">
                  <span className="text-[15px] font-semibold leading-6 text-ink"><T k={it.l} /></span>
                  <span className="text-[14px] leading-5 text-ink-3"><T k={it.d} /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- the bar ---------------- */

export function Nav() {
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <div
        className={`mx-auto flex h-[68px] max-w-[1280px] items-center gap-4 rounded-[28px] border pl-4 pr-2 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 sm:pl-6 ${
          scrolled
            ? "border-white/80 bg-white/88 shadow-[0_16px_40px_-24px_rgb(5_29_84/0.45)]"
            : "border-white/70 bg-white/60 shadow-[0_10px_30px_-24px_rgb(5_29_84/0.35)]"
        }`}
      >
        <a href="#top" className="flex shrink-0 flex-col gap-1" aria-label="Weavio home">
          <Wordmark className="h-[22px]" />
          <span className="hidden text-[12px] leading-none text-ink-3 sm:block"><T k={tagline} /></span>
        </a>

        <nav aria-label={t({ bn: "প্রধান মেনু", en: "Main" })} className="mx-auto hidden items-center gap-1 lg:flex">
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
          <LangSwitch className="hidden sm:flex" />
          <DemoPill className="hidden md:flex" />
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
              <LangSwitch />
              <a href={phoneHref} className="text-[15px] text-ink-2 tnum">{phone}</a>
            </div>
            <DemoPill className="mt-3 w-full justify-center" onClick={() => setSheet(false)} />
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------------- icons (lucide paths, 1.5 stroke) ---------------- */

export const icons = {
  tag: <><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" /><circle cx="7.5" cy="7.5" r="1" /></>,
  layers: <><path d="m12 2 9 5-9 5-9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  sliders: <><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
  calc: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></>,
  steps: <><path d="M3 21h4v-5h4v-5h4V6h4V3" /></>,
};

export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}
