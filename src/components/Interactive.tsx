"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";

const noop = () => () => {};
import { calculator, finale, phone, phoneHref, plans, showcase } from "@/content/copy";
import { formatNum, formatTaka, useLang, useT } from "@/lib/lang";
import { T } from "./T";
import { Screen, type ScreenId } from "./app/AppScreens";
import { Stamp } from "./Stamp";
import { Edge } from "./Edge";

/* ---------------- scroll engine (scroll-craft), mounted once ---------------- */
type SCApi = { destroy: () => void; layout: () => void };
declare global {
  interface Window {
    ScrollCraft?: { mount: (root: Element, opts?: object) => SCApi };
  }
}

export function ScrollEngine() {
  useEffect(() => {
    let api: SCApi | null = null;
    const boot = () => {
      if (window.ScrollCraft && !api) api = window.ScrollCraft.mount(document.body);
    };
    if (window.ScrollCraft) boot();
    else {
      const s = document.createElement("script");
      s.src = "/scrollcraft/scrollcraft.js";
      s.async = true;
      s.onload = boot;
      document.body.appendChild(s);
    }
    return () => api?.destroy();
  }, []);
  return null;
}

/* ---------------- 9. see Weavio in action: the app's own sidebar is the switch ---------------- */
export function Showcase() {
  const [tab, setTab] = useState<ScreenId>("dashboard");
  const cur = showcase.tabs.find((s) => s.id === tab)!;
  return (
    <section id="showcase" aria-labelledby="show-title" className="relative bg-[#e6f2fe] pb-28 pt-16 md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="show-title" className="display text-[32px] sm:text-[44px] lg:col-span-7 lg:text-[50px]">
            <T k={showcase.title} />
          </h2>
          <p className="prose-w text-[17px] text-ink-2 lg:col-span-5"><T k={showcase.body} /></p>
        </div>

        {/* phones: the sidebar is hidden, so the modules sit above the window */}
        <div role="group" aria-label="Weavio modules" className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:hidden">
          {showcase.tabs.map((s) => (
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

        <div className="relative mt-4 md:mt-14">
          {/* a hint that the window is live */}
          <div aria-hidden="true" className="absolute -top-7 left-[150px] z-10 hidden -rotate-2 items-center gap-2 rounded-full bg-yellow px-4 py-2 text-[14px] font-semibold text-ink shadow-[0_14px_24px_-14px_rgb(5_29_84/0.6)] md:flex">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            <T k={{ bn: "বাঁ পাশের মডিউলে ক্লিক করে দেখুন", en: "Click a module on the left" }} />
          </div>
          <div className="overflow-hidden rounded-[28px] bg-white p-2 shadow-[0_40px_80px_-44px_rgb(5_29_84/0.6)] ring-1 ring-ink/5 sm:p-3">
            <div className="flex h-10 items-center gap-3 px-3">
              <span className="flex gap-1.5" aria-hidden="true">
                {["#ffd532", "#0393fb", "#051d54"].map((c) => <i key={c} className="size-3 rounded-full" style={{ background: c }} />)}
              </span>
              <span className="mx-auto rounded-full bg-[#f3f6fa] px-4 py-1 font-mono text-[11px] text-ink-3">app.weavio.tech / {tab}</span>
            </div>
            <div id="show-panel">
              <Screen id={tab} onNav={setTab} />
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-1 px-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-[16px] text-ink"><span className="font-semibold">{cur.name}</span> <span className="text-ink-2"><T k={cur.cap} /></span></p>
            <p className="text-[12px] text-ink-3"><T k={showcase.sample} /></p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 rounded-[28px] bg-navy px-6 py-7 text-white sm:px-9 md:flex-row md:items-center md:justify-between">
          <p className="text-[18px]">
            <span className="font-semibold"><T k={showcase.more} /></span>{" "}
            <span className="text-white/75"><T k={showcase.cta} /></span>
          </p>
          <a href="#demo" className="btn btn--demo shrink-0 rounded-full px-6"><T k={{ bn: "ফ্রি লাইভ ডেমো বুক করুন", en: "Book a free live demo" }} /></a>
        </div>
      </div>
      <Edge shape="wave" fill="var(--color-board)" />
    </section>
  );
}

/* ---------------- 10. the economics ---------------- */
export function Calculator() {
  const lang = useLang();
  const t = useT();
  const [v, setV] = useState({ employees: "10", minutes: "30", days: "26", rate: "150" });
  const [plan, setPlan] = useState("small");

  const num = (s: string) => {
    const n = Number(String(s).replace(/[^\d.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };
  const hours = (num(v.employees) * num(v.minutes) * num(v.days)) / 60;
  const value = hours * num(v.rate);
  const sub = plans.erp.find((p) => p.id === plan)?.price ?? 12000;
  const max = Math.max(value, sub, 1);

  const fields = useMemo(
    () =>
      [
        ["employees", calculator.inputs.employees, 1],
        ["minutes", calculator.inputs.minutes, 5],
        ["days", calculator.inputs.days, 1],
        ["rate", calculator.inputs.rate, 10],
      ] as const,
    [],
  );

  return (
    <section id="calculator" aria-labelledby="calc-title" className="section relative">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="calc-title" className="display text-[32px] sm:text-[40px] lg:text-[46px]">
            <T k={calculator.title} />
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-[17px] text-ink-2">
            <p><T k={calculator.p1} /></p>
            <p><T k={calculator.p2} /></p>
            <p className="text-ink"><T k={calculator.p3} /></p>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_30px_60px_-40px_rgb(5_29_84/0.55)] lg:col-span-7">
          <div className="border-b border-[var(--hair)] px-6 py-5">
            <h3 className="text-[18px] font-semibold"><T k={calculator.formTitle} /></h3>
          </div>
          <div className="grid gap-4 px-6 py-6 sm:grid-cols-2">
            {fields.map(([key, label, step]) => (
              <label key={key} className="flex flex-col gap-2">
                <span className="text-[15px] text-ink-2"><T k={label} /></span>
                <span className="flex h-12 items-stretch overflow-hidden rounded-full border border-[var(--hair-2)] bg-white transition-colors focus-within:border-blue">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={step}
                    value={v[key]}
                    onChange={(e) => setV((s) => ({ ...s, [key]: e.target.value }))}
                    className="num min-w-0 flex-1 bg-transparent px-5 text-[18px] tnum outline-none"
                  />
                  {([-1, 1] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-label={t(d < 0 ? { bn: "কমান", en: "Decrease" } : { bn: "বাড়ান", en: "Increase" })}
                      onClick={() => setV((s) => ({ ...s, [key]: String(Math.max(0, num(s[key]) + d * step)) }))}
                      className="grid w-11 place-items-center border-l border-[var(--hair)] text-ink-2 transition-colors hover:bg-raised hover:text-ink"
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden="true">
                        {d < 0 ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}
                      </svg>
                    </button>
                  ))}
                </span>
              </label>
            ))}
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="text-[15px] text-ink-2"><T k={calculator.inputs.plan} /></span>
              <select
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                className="select h-12 rounded-full border border-[var(--hair-2)] bg-white pl-4 pr-11 text-[17px] outline-none focus:border-blue"
              >
                {plans.erp.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {t(p.priceL)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mx-3 grid gap-6 rounded-[24px] bg-navy px-6 py-6 text-white sm:grid-cols-2" aria-live="polite">
            <div>
              <div className="font-display text-[44px] leading-none text-yellow tnum">
                {formatNum(Math.round(hours), lang)} <span className="text-[22px]"><T k={calculator.hoursUnit} /></span>
              </div>
              <div className="mt-2 text-[15px] text-white/75"><T k={calculator.hours} /></div>
            </div>
            <div>
              <div className="font-display text-[44px] leading-none text-yellow tnum">{formatTaka(Math.round(value), lang)}</div>
              <div className="mt-2 text-[15px] text-white/75"><T k={calculator.value} /></div>
            </div>
          </div>

          <div className="flex flex-col gap-4 px-6 py-6">
            <Bar label={calculator.value} amount={formatTaka(Math.round(value), lang)} pct={(value / max) * 100} tone="bg-blue" />
            <Bar
              label={{ bn: `${calculator.sub.bn} (${plans.erp.find((p) => p.id === plan)?.name})`, en: `${calculator.sub.en} (${plans.erp.find((p) => p.id === plan)?.name})` }}
              amount={formatTaka(sub, lang)}
              pct={(sub / max) * 100}
              tone="bg-navy"
            />
            <p className="text-[13px] leading-relaxed text-ink-3"><T k={calculator.note} /></p>
          </div>
        </div>
      </div>
      <Edge shape="slope" fill="var(--color-card)" />
    </section>
  );
}

function Bar({ label, amount, pct, tone }: { label: { bn: string; en: string }; amount: string; pct: number; tone: string }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4 text-[15px]">
        <span className="text-ink-2"><T k={label} /></span>
        <span className="font-semibold tnum">{amount}</span>
      </div>
      <div className="h-3 rounded-full bg-[var(--hair)]">
        <div className={`h-full rounded-full ${tone} transition-[width] duration-300 ease-out`} style={{ width: `${Math.max(pct, 1)}%` }} />
      </div>
    </div>
  );
}

/* ---------------- 15. final call and demo form ---------------- */
type Status = "idle" | "sending" | "done" | "error";

export function Finale() {
  const t = useT();
  const f = finale.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [who, setWho] = useState({ name: "", company: "" });
  const [sent, setSent] = useState<Record<string, string> | null>(null);
  const lang = useLang();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const today = mounted ? new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    for (const k of ["name", "company", "mobile", "title", "size", "interest"]) if (!data[k]?.trim()) errs[k] = t(finale.required);
    if (data.mobile && !/^01\d{9}$/.test(data.mobile.replace(/[\s-]/g, ""))) errs.mobile = t(finale.badMobile);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) setSent(data);
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const input = "h-12 w-full rounded-[14px] border bg-white px-4 text-[17px] text-ink outline-none transition-colors focus:border-blue";
  const factory = who.company.trim();
  const border = (k: string) => (errors[k] ? "border-bad" : "border-[var(--hair-2)]");

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative isolate overflow-hidden text-ink">
      {/* the page ends under the same sky it opened with */}
      <div aria-hidden="true" className="hero-sky absolute inset-0 -z-10" />
      <div className="wrap grid gap-12 pb-32 pt-16 md:pb-40 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="demo-title" className="display text-[34px] sm:text-[46px] lg:text-[54px]">
            <T k={finale.title} />
          </h2>
          <p className="mt-6 text-[18px] text-ink/85"><T k={finale.p1} /></p>
          <p className="mt-3 text-[18px] text-ink/85"><T k={finale.p2} /></p>
          <p className="mt-8 inline-block rounded-[20px] bg-white px-5 py-3 font-display text-[24px] leading-snug sm:text-[28px]"><T k={finale.price} /></p>
          <p className="mt-6 text-[16px] text-ink/85">
            <T k={finale.call} />:{" "}
            <a href={phoneHref} className="font-semibold text-ink underline tnum">{phone}</a>
          </p>
        </div>

        <div className="relative lg:col-span-7">
          <div className="card relative overflow-hidden !rounded-[32px] text-ink shadow-[0_40px_80px_-44px_rgb(5_29_84/0.7)]">
            {/* the approval card's typed strip, filled in as the visitor types */}
            <dl className="grid grid-cols-2 border-b border-[var(--hair)] sm:grid-cols-3">
              <div className="col-span-2 flex flex-col gap-1 border-b border-[var(--hair)] px-6 py-3 sm:col-span-1 sm:border-b-0 sm:border-r">
                <dt className="code">Buyer</dt>
                <dd className="truncate text-[15px] font-medium" aria-live="polite">
                  {factory || <T k={{ bn: "আপনার কারখানা", en: "Your factory" }} />}
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-r border-[var(--hair)] px-6 py-3">
                <dt className="code">Stage</dt>
                <dd className="text-[14px] leading-5"><T k={finale.kicker} /></dd>
              </div>
              <div className="flex flex-col gap-1 px-6 py-3">
                <dt className="code">Ref</dt>
                <dd className="text-[14px] leading-5 text-ink-2 tnum"><span className="font-mono text-[12px]">WV-DEMO</span>{today ? ` · ${today}` : ""}</dd>
              </div>
            </dl>
            {status === "done" && sent ? (
              <div className="px-6 py-10" role="status">
                <p className="max-w-[36ch] text-[20px] font-medium"><T k={finale.done} /></p>
                <dl className="mt-6 grid gap-x-6 gap-y-3 text-[15px] sm:grid-cols-2">
                  <div><dt className="text-ink-3"><T k={f.name.label} /></dt><dd className="font-medium">{sent.name}</dd></div>
                  <div><dt className="text-ink-3"><T k={f.company.label} /></dt><dd className="font-medium">{sent.company}</dd></div>
                  <div><dt className="text-ink-3"><T k={f.interest.label} /></dt><dd className="font-medium">{t(f.interest.opts.find((o) => o.en === sent.interest) ?? { bn: sent.interest, en: sent.interest })}</dd></div>
                  <div><dt className="text-ink-3"><T k={f.mobile.label} /></dt><dd className="font-medium tnum">{sent.mobile}</dd></div>
                </dl>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="grid gap-5 px-6 py-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <h3 className="text-[20px] font-semibold"><T k={finale.formTitle} /></h3>
                  <p className="mt-1 text-[15px] text-ink-2"><T k={finale.formSub} /></p>
                </div>
                {(["name", "company", "mobile", "title"] as const).map((k) => (
                  <label key={k} className="flex flex-col gap-2">
                    <span className="text-[15px] font-medium"><T k={f[k].label} /></span>
                    <input
                      name={k}
                      type={k === "mobile" ? "tel" : "text"}
                      inputMode={k === "mobile" ? "numeric" : undefined}
                      autoComplete={k === "name" ? "name" : k === "company" ? "organization" : k === "mobile" ? "tel" : "organization-title"}
                      placeholder={t(f[k].ph)}
                      aria-invalid={!!errors[k]}
                      aria-describedby={errors[k] ? `${k}-err` : undefined}
                      className={`${input} ${border(k)} placeholder:text-ink-3`}
                      onInput={k === "name" || k === "company" ? (e) => { const v = (e.target as HTMLInputElement).value; setWho((w) => ({ ...w, [k]: v })); } : undefined}
                    />
                    {errors[k] && <span id={`${k}-err`} className="text-[14px] text-bad">{errors[k]}</span>}
                  </label>
                ))}
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium"><T k={f.size.label} /></span>
                  <select name="size" defaultValue="" aria-invalid={!!errors.size} className={`select ${input} ${border("size")} pr-11`}>
                    <option value="" disabled>{t({ bn: "বেছে নিন", en: "Choose" })}</option>
                    {f.size.opts.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
                  </select>
                  {errors.size && <span className="text-[14px] text-bad">{errors.size}</span>}
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium"><T k={f.interest.label} /></span>
                  <select name="interest" defaultValue="" aria-invalid={!!errors.interest} className={`select ${input} ${border("interest")} pr-11`}>
                    <option value="" disabled>{t({ bn: "বেছে নিন", en: "Choose" })}</option>
                    {f.interest.opts.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
                  </select>
                  {errors.interest && <span className="text-[14px] text-bad">{errors.interest}</span>}
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className="text-[15px] font-medium"><T k={f.notes.label} /></span>
                  <textarea name="notes" rows={3} placeholder={t(f.notes.ph)} className="w-full rounded-[14px] border border-[var(--hair-2)] bg-white px-4 py-3 text-[17px] outline-none placeholder:text-ink-3 focus:border-blue" />
                </label>
                <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
                  <button type="submit" disabled={status === "sending"} className="btn rounded-full bg-ink px-7 text-[17px] text-white hover:bg-navy-2 disabled:opacity-60">
                    {status === "sending" ? <T k={finale.sending} /> : <T k={finale.submit} />}
                  </button>
                  {status === "error" && <span role="alert" className="text-[15px] text-bad"><T k={finale.error} /></span>}
                </div>
              </form>
            )}
            {/* sign-off row: the factory signs, Weavio approves */}
            <div className="grid grid-cols-2 gap-6 border-t border-[var(--hair)] px-6 pb-6 pt-5">
              <div>
                <div className="h-7 truncate border-b border-ink/40 font-display text-[18px] leading-7">{(sent?.name ?? who.name) || ""}</div>
                <p className="mt-1 text-[13px] text-ink-3"><T k={{ bn: "কারখানার পক্ষে", en: "For the factory" }} /></p>
              </div>
              <div className="relative">
                <div className="h-7 border-b border-ink/40" />
                <p className="mt-1 text-[13px] text-ink-3"><T k={{ bn: "Weavio অনুমোদন", en: "Weavio approval" }} /></p>
                <div aria-hidden="true" className={`stamp-land pointer-events-none absolute -top-16 right-0 sm:-top-20 ${status === "done" ? "is-on" : ""}`}>
                  <Stamp size={124} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Edge shape="belly" fill="var(--color-navy)" />
    </section>
  );
}
