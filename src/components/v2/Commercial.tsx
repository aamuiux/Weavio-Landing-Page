"use client";

import { useState } from "react";
import { email, finale, footer, modules, nav, phone, phoneHref, phoneL, stories } from "@/content/copyV2";
import { T } from "../T";
import { Edge } from "../Edge";
import { Stamp } from "../Stamp";
import { useT } from "@/lib/lang";
import { Logo, V2Icon } from "./ui";

/* ---------------- 13 customer stories ---------------- */
function QuoteMark() {
  return (
    <svg viewBox="0 0 44 32" className="absolute -top-4 left-4 h-8 w-11" fill="#0393fb" aria-hidden="true">
      <path d="M17 1C7 4 1 11 1 21c0 6 4 10 9 10s9-4 9-9-4-8-8-8h-2c1-4 4-7 9-9zM41 1c-10 3-16 10-16 20 0 6 4 10 9 10s9-4 9-9-4-8-8-8h-2c1-4 4-7 9-9z" />
    </svg>
  );
}

/** The client's logo where we have one, their initial until then. */
function CompanyMark({ name, logo }: { name: string; logo?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center overflow-hidden rounded-full font-display text-[13px] ${logo ? "bg-white ring-1 ring-ink/10" : "bg-[#d9ebfd] text-blue-ink"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logo ? <img src={logo} alt="" width={30} height={24} className="h-auto w-[18px]" /> : name[0]}
    </span>
  );
}

export function StoriesV2() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="relative bg-card pb-28 pt-16 md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="stories-title" className="display text-[30px] sm:text-[42px] lg:col-span-7 lg:text-[48px]">
            <T k={stories.title} />
          </h2>
          <p className="text-[17px] text-ink-2 lg:col-span-4 lg:col-start-9 lg:pt-3"><T k={stories.body} /></p>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {stories.items.map((s) => (
            <li key={s.company} className="flex flex-col overflow-hidden rounded-[28px] bg-raised ring-1 ring-ink/[0.07]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" width={641} height={365} className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <p className="flex items-center gap-2 text-[16px] font-semibold text-blue-ink">
                  <CompanyMark name={s.company} logo={s.logo} />
                  {s.company}
                </p>
                <h3 className="mt-4 font-display text-[22px] leading-snug"><T k={s.head} /></h3>
                <p className="mt-2 text-[16px] text-ink-2"><T k={s.body} /></p>
                <figure className="relative mt-9 flex flex-1 flex-col justify-center rounded-[20px] bg-white px-5 pb-6 pt-7">
                  <QuoteMark />
                  <blockquote lang="en" className="text-[15px] leading-relaxed text-ink">{s.quote}</blockquote>
                </figure>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Edge shape="wave" fill="#d3e9fe" />
    </section>
  );
}

/* ---------------- 16 final conversion: a demo booked around the visitor's factory ---------------- */
type Status = "idle" | "sending" | "done" | "error";

export function FinaleV2() {
  const t = useT();
  const f = finale.fields;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<Record<string, string> | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    for (const k of ["name", "company", "mobile", "title", "size", "interest"]) if (!data[k]?.trim()) errs[k] = t(finale.required);
    if (data.mobile && !/^01\d{9}$/.test(data.mobile.replace(/[\s-]/g, ""))) errs.mobile = t(finale.badMobile);
    setErrors(errs);
    if (Object.keys(errs).length) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data, source: "v2" }) });
      if (res.ok) setSent(data);
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  const input = "h-12 w-full rounded-[14px] border bg-white px-4 text-[17px] text-ink outline-none transition-colors focus:border-blue";
  const border = (k: string) => (errors[k] ? "border-bad" : "border-[var(--hair-2)]");
  const err = (k: string) => errors[k] && <span id={`${k}-err`} className="text-[14px] text-bad">{errors[k]}</span>;

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative isolate overflow-hidden text-ink">
      <div aria-hidden="true" className="hero-sky absolute inset-0 -z-10" />
      <div className="wrap grid gap-12 pb-32 pt-16 md:pb-40 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[15px] font-semibold text-blue-ink"><T k={finale.kicker} /></p>
          <h2 id="demo-title" className="display mt-3 text-[32px] sm:text-[44px] lg:text-[50px]">
            <T k={finale.title} />
          </h2>
          <p className="mt-6 text-[18px] text-ink/85"><T k={finale.p1} /></p>
          <p className="mt-1 text-[18px] text-ink/85"><T k={finale.p2} /></p>
          <p className="mt-8 inline-block whitespace-nowrap rounded-[20px] bg-white px-4 py-3 font-display text-[min(15px,3.8vw)] leading-snug tnum sm:px-5 sm:text-[22px] lg:text-[15px] xl:text-[20px]"><T k={finale.price} /></p>
          <a href={phoneHref} className="mt-4 flex w-full max-w-[440px] items-center gap-4 rounded-[24px] bg-navy p-4 text-white transition-colors hover:bg-navy-3 sm:gap-5 sm:p-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-yellow text-ink sm:size-16 lg:size-12 xl:size-16"><V2Icon name="phone" className="size-6 sm:size-7" stroke={2} /></span>
            <span className="min-w-0">
              <span className="block text-[16px] text-white/85 sm:text-[17px]"><T k={finale.call} /></span>
              <span className="mt-1 block whitespace-nowrap font-display text-[28px] leading-tight tnum sm:text-[36px] lg:text-[25px] xl:text-[36px]"><T k={phoneL} /></span>
            </span>
          </a>
          <div className="mt-12 hidden border-t border-ink/10 pt-6 lg:block">
            <Logo className="h-[38px]" />
            <p className="mt-3 font-display text-[20px] text-ink-2"><T k={finale.motto} /></p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="card relative overflow-hidden !rounded-[32px] text-ink shadow-[0_40px_80px_-44px_rgb(5_29_84/0.7)]">
            {status === "done" && sent ? (
              <div className="relative px-6 py-10 sm:px-9" role="status">
                <div aria-hidden="true" className="stamp-press pointer-events-none absolute right-6 top-6"><Stamp size={112} /></div>
                <p className="max-w-[26ch] font-display text-[26px] leading-snug"><T k={finale.thanks} /></p>
                <p className="mt-3 max-w-[48ch] text-[17px] text-ink-2"><T k={finale.thanksBody} /></p>
                <dl className="mt-8 grid gap-x-6 gap-y-3 border-t border-[var(--hair)] pt-6 text-[15px] sm:grid-cols-2">
                  <div><dt className="text-ink-3"><T k={f.name.label} /></dt><dd className="font-medium">{sent.name}</dd></div>
                  <div><dt className="text-ink-3"><T k={f.company.label} /></dt><dd className="font-medium">{sent.company}</dd></div>
                  <div><dt className="text-ink-3"><T k={f.interest.label} /></dt><dd className="font-medium">{t(f.interest.opts.find((o) => o.en === sent.interest) ?? { bn: sent.interest, en: sent.interest })}</dd></div>
                  <div><dt className="text-ink-3"><T k={f.mobile.label} /></dt><dd className="font-medium tnum">{sent.mobile}</dd></div>
                </dl>
              </div>
            ) : (
              <form noValidate onSubmit={submit} className="grid gap-5 px-6 py-7 sm:grid-cols-2 sm:px-9 sm:py-9">
                <div className="sm:col-span-2">
                  <Logo className="h-[30px]" />
                  <h3 className="mt-5 font-display text-[26px] leading-snug"><T k={finale.formTitle} /></h3>
                  <p className="mt-1 text-[16px] text-ink-2"><T k={finale.formSub} /></p>
                </div>
                {(["name", "company"] as const).map((k) => (
                  <label key={k} className="flex flex-col gap-2">
                    <span className="text-[15px] font-medium"><T k={f[k].label} /></span>
                    <input name={k} type="text" autoComplete={k === "name" ? "name" : "organization"} placeholder={t(f[k].ph)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} className={`${input} ${border(k)} placeholder:text-ink-3`} />
                    {err(k)}
                  </label>
                ))}
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium"><T k={f.mobile.label} /></span>
                  <input name="mobile" type="tel" inputMode="numeric" autoComplete="tel" placeholder={t(f.mobile.ph)} aria-invalid={!!errors.mobile} aria-describedby={errors.mobile ? "mobile-err" : undefined} className={`${input} ${border("mobile")} placeholder:text-ink-3`} />
                  {err("mobile")}
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium"><T k={f.title.label} /></span>
                  <input name="title" type="text" autoComplete="organization-title" placeholder={t(f.title.ph)} aria-invalid={!!errors.title} aria-describedby={errors.title ? "title-err" : undefined} className={`${input} ${border("title")} placeholder:text-ink-3`} />
                  {err("title")}
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium"><T k={f.size.label} /></span>
                  <select name="size" defaultValue="" aria-invalid={!!errors.size} aria-describedby={errors.size ? "size-err" : undefined} className={`select ${input} ${border("size")} pr-11`}>
                    <option value="" disabled>{t(f.size.ph)}</option>
                    {f.size.opts.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
                  </select>
                  {err("size")}
                </label>
                <label className="flex flex-col gap-2">
                  <span className="text-[15px] font-medium"><T k={f.interest.label} /></span>
                  <select name="interest" defaultValue="" aria-invalid={!!errors.interest} aria-describedby={errors.interest ? "interest-err" : undefined} className={`select ${input} ${border("interest")} pr-11`}>
                    <option value="" disabled>{t(f.interest.ph)}</option>
                    {f.interest.opts.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
                  </select>
                  {err("interest")}
                </label>
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className="text-[15px] font-medium"><T k={f.notes.label} /></span>
                  <textarea name="notes" rows={3} placeholder={t(f.notes.ph)} className="w-full rounded-[14px] border border-[var(--hair-2)] bg-white px-4 py-3 text-[17px] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-blue" />
                </label>
                <div className="flex flex-col gap-3 pt-1 sm:col-span-2">
                  <button type="submit" disabled={status === "sending"} className="btn btn--demo w-full rounded-full px-8 text-[18px] disabled:opacity-60 sm:min-h-14 sm:w-fit">
                    {status === "sending" ? <T k={finale.sending} /> : <><T k={finale.submit} /><V2Icon name="arrow" className="size-4" /></>}
                  </button>
                  {status === "error" ? (
                    <span role="alert" className="text-[15px] text-bad"><T k={finale.error} /></span>
                  ) : (
                    <span className="text-[14px] text-ink-3"><T k={finale.after} /></span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
      <Edge shape="belly" fill="var(--color-navy)" />
    </section>
  );
}

/* ---------------- 17 footer ---------------- */
export function FooterV2() {
  return (
    <footer id="contact" className="relative z-[1] -mt-0.5 bg-navy text-white">
      <div className="wrap grid gap-12 pb-20 pt-24 md:grid-cols-12 md:pb-28 md:pt-32">
        <div className="md:col-span-5">
          <Logo invert className="h-[44px]" />
          <p className="mt-5 max-w-[42ch] text-[16px] text-white/80"><T k={footer.about} /></p>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-[15px] font-semibold"><T k={footer.software} /></h2>
          <ul className="mt-4 flex flex-col gap-2 text-[15px] text-white/80">
            {modules.items.map((m) => <li key={m.id}><a href={`#m-${m.id}`} className="hover:text-white">{m.name}</a></li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-[15px] font-semibold"><T k={footer.aboutTitle} /></h2>
          <ul className="mt-4 flex flex-col gap-2 text-[15px] text-white/80">
            {footer.aboutLinks.map((l) => <li key={l.href}><a href={l.href} className="hover:text-white"><T k={l} /></a></li>)}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-[15px] font-semibold"><T k={footer.contact} /></h2>
          <address className="mt-4 flex flex-col gap-2 text-[15px] not-italic text-white/80">
            <a href={phoneHref} className="tnum hover:text-white" aria-label={phone}><T k={phoneL} /></a>
            <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
            <span>{footer.address}</span>
          </address>
          <a href="#demo" className="btn btn--demo btn--sm mt-6 rounded-full"><T k={nav.demo} /></a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap pb-28 pt-8 text-center text-[14px] text-white/60 md:pb-12 md:pt-10"><T k={footer.rights} /></div>
      </div>
    </footer>
  );
}
