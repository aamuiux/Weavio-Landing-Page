"use client";

import { useSyncExternalStore } from "react";
import type { L } from "@/content/copy";

export type Lang = "bn" | "en";

const listeners = new Set<() => void>();

function read(): Lang {
  return document.documentElement.dataset.lang === "en" ? "en" : "bn";
}

export function setLang(l: Lang) {
  const html = document.documentElement;
  html.dataset.lang = l;
  html.lang = l;
  try {
    localStorage.setItem("weavio-lang", l);
  } catch {}
  document.title =
    l === "bn"
      ? "Weavio | গার্মেন্টস ও টেক্সটাইল শিল্পের জন্য ERP"
      : "Weavio | ERP for Bangladesh’s garments and textile industry";
  listeners.forEach((fn) => fn());
  // Section heights change with the language; let the scroll engine re-measure.
  requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    read,
    () => "bn",
  );
}

/** Pick a string for attributes (placeholder, aria-label, alt) that cannot be dual-rendered. */
export function useT() {
  const lang = useLang();
  return (l: L) => l[lang];
}

const bnDigits = "০১২৩৪৫৬৭৮৯";
export function toBn(s: string) {
  return s.replace(/[0-9]/g, (d) => bnDigits[Number(d)]);
}

export function formatNum(n: number, lang: Lang, frac = 0) {
  const s = n.toLocaleString("en-IN", { maximumFractionDigits: frac, minimumFractionDigits: 0 });
  return lang === "bn" ? toBn(s) : s;
}

export function formatTaka(n: number, lang: Lang) {
  return lang === "bn" ? `৳${formatNum(n, lang)}` : `BDT ${formatNum(n, lang)}`;
}
