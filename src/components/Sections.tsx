import { bangladesh, credibility, email, faq, footer, modules, nav, phone, phoneHref, plans, solution, steps, stories } from "@/content/copy";
import { T } from "./T";
import { AppFrame, CommercialBody, OrdersBody, PayrollBody, ProductionBody, type ScreenId } from "./app/AppScreens";
import { Icon, Wordmark } from "./Nav";
import { Edge } from "./Edge";
import { BD_PATH, BD_PINS } from "./bdMap";

/* ---------------- 2. customer logos: one wall, with a place left for the next factory ---------------- */
export function Credibility() {
  return (
    <section aria-labelledby="cred-title" className="relative bg-card pb-24 pt-14 md:pb-32 md:pt-16">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="cred-title" className="display text-[26px] sm:text-[34px]">
            <T k={credibility.title} />
          </h2>
          <p className="mt-4 max-w-[46ch] text-[16px] text-ink-2">
            <T k={credibility.body} />
          </p>
        </div>

        <ul className="grid grid-cols-2 overflow-hidden rounded-[28px] bg-white shadow-[0_24px_48px_-36px_rgb(5_29_84/0.45)] ring-1 ring-ink/[0.08] sm:grid-cols-3 lg:col-span-7">
          {credibility.logos.map((l, i) => (
            <li
              key={l.name}
              className={`group grid h-32 place-items-center border-[var(--hair)] px-6 sm:h-36 ${i % 2 === 0 ? "border-r" : ""} ${i < 4 ? "border-b" : ""} sm:border-r sm:[&:nth-child(3n)]:border-r-0 ${i < 3 ? "sm:border-b" : "sm:border-b-0"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={l.src} alt={l.name} width={150} height={64} className={`h-auto w-auto ${"square" in l && l.square ? "max-h-[58px] max-w-[76px]" : "max-h-11 max-w-[124px]"}`} />
            </li>
          ))}
          <li>
            <a href="#demo" className="group flex h-32 flex-col justify-between bg-navy p-5 text-white transition-colors hover:bg-navy-2 sm:h-36">
              <span className="text-[15px] font-semibold leading-snug">
                <T k={{ bn: "পরের নামটা হোক আপনার কারখানার", en: "Your factory could be next" }} />
              </span>
              <span className="flex items-center gap-2 text-[14px] text-yellow">
                <T k={{ bn: "ফ্রি ডেমো বুক করুন", en: "Book a free demo" }} />
                <span className="transition-transform group-hover:translate-x-1"><Arrow /></span>
              </span>
            </a>
          </li>
        </ul>
      </div>
      <Edge shape="wave" fill="var(--color-board)" />
    </section>
  );
}

/* ---------------- 4. the solution: four departments, one core ---------------- */
const depts: { l: { bn: string; en: string }; icon: Parameters<typeof Icon>[0]["name"]; x: number; y: number }[] = [
  { l: { bn: "মার্চেন্ডাইজিং", en: "Merchandising" }, icon: "tag", x: 20, y: 14 },
  { l: { bn: "প্রোডাকশন", en: "Production" }, icon: "layers", x: 80, y: 14 },
  { l: { bn: "কমার্শিয়াল", en: "Commercial" }, icon: "file", x: 20, y: 86 },
  { l: { bn: "HR ও পে-রোল", en: "HR & Payroll" }, icon: "users", x: 80, y: 86 },
];
const roleIcons: Parameters<typeof Icon>[0]["name"][] = ["grid", "sliders", "users"];

export function Solution() {
  return (
    <section aria-labelledby="sol-title" className="relative rounded-t-[40px] bg-navy pb-28 pt-20 text-white md:rounded-t-[64px] md:pb-36 md:pt-28">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 id="sol-title" className="display text-[32px] sm:text-[44px] lg:text-[50px]">
              <T k={solution.title} />
            </h2>
            <p className="prose-w mt-6 text-[18px] text-white/85"><T k={solution.body1} /></p>
            <p className="prose-w mt-4 text-[17px] text-white/70"><T k={solution.body2} /></p>
            <p className="mt-8 border-l-2 border-yellow pl-4 font-display text-[20px] leading-snug text-yellow sm:text-[24px]">
              <T k={solution.line} />
            </p>
          </div>

          {/* every department feeds the same core, so everyone reads the same numbers */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-6" aria-label="Merchandising, Production, Commercial and HR & Payroll all connected to Weavio" role="img">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
              <circle cx="50" cy="50" r="30" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="0.4" />
              {depts.map((d) => (
                <path key={d.l.en} className="flow" d={`M${d.x} ${d.y}C${d.x} 50 ${d.x < 50 ? 34 : 66} 50 50 50`} fill="none" stroke="#ffd532" strokeOpacity="0.7" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="4 8" strokeLinecap="round" />
              ))}
            </svg>
            {depts.map((d) => (
              <div key={d.l.en} className="absolute flex w-[42%] -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-[20px] bg-navy-2 p-3 ring-1 ring-white/12 sm:p-4" style={{ left: `${d.x}%`, top: `${d.y}%` }}>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-ink sm:size-10"><Icon name={d.icon} /></span>
                <span className="min-w-0 text-[14px] font-semibold leading-tight sm:text-[16px]"><T k={d.l} /></span>
              </div>
            ))}
            <div className="absolute left-1/2 top-1/2 grid size-[34%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-yellow text-ink shadow-[0_0_0_10px_rgb(255_213_50/0.14)]">
              <span className="text-center">
                <span className="block font-display text-[22px] leading-none sm:text-[30px]">Weavio</span>
                <span className="mt-1 block text-[12px] font-medium sm:text-[13px]"><T k={{ bn: "এক ERP, এক তথ্য", en: "One ERP, one source" }} /></span>
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          {solution.roles.map((r, i) => (
            <li key={r.head.en} className="flex gap-4 rounded-[24px] bg-white/[0.06] p-6 ring-1 ring-white/10">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-yellow text-ink"><Icon name={roleIcons[i]} /></span>
              <span>
                <span className="block text-[18px] font-semibold leading-snug"><T k={r.head} /></span>
                <span className="mt-1 block text-[15px] text-white/70"><T k={r.body} /></span>
              </span>
            </li>
          ))}
        </ul>
        <a href="#showcase" className="btn btn--demo mt-10 rounded-full px-6">
          <T k={solution.cta} />
          <Arrow />
        </a>
      </div>
      <Edge shape="slope" fill="var(--color-card)" />
    </section>
  );
}

/* ---------------- 5. complete modules: four dyed panels, one route ---------------- */
type Mod = { id: ScreenId; title: string; body: React.ReactNode; icon: Parameters<typeof Icon>[0]["name"]; step: { bn: string; en: string }; tone: string; span: string; muted: string };
const moduleCards: Record<string, Mod> = {
  merchandising: { id: "merchandising", title: "Orders", body: <OrdersBody />, icon: "tag", step: { bn: "অর্ডার পাওয়া", en: "Order in" }, tone: "bg-[#fff6d1] text-ink", span: "lg:col-span-7", muted: "text-ink-2" },
  production: { id: "production", title: "Production · Books", body: <ProductionBody />, icon: "layers", step: { bn: "প্রোডাকশন", en: "Production" }, tone: "bg-blue text-ink", span: "lg:col-span-5", muted: "text-ink" },
  commercial: { id: "commercial", title: "Commercial · LC & documents", body: <CommercialBody />, icon: "file", step: { bn: "শিপমেন্ট", en: "Shipment" }, tone: "bg-navy text-white", span: "lg:col-span-5", muted: "text-white/75" },
  hr: { id: "hr", title: "Payroll · November", body: <PayrollBody />, icon: "users", step: { bn: "হাজিরা থেকে বেতন", en: "Attendance to salary" }, tone: "bg-[#e6f2fe] text-ink", span: "lg:col-span-7", muted: "text-ink-2" },
};

export function Modules() {
  return (
    <section id="features" aria-labelledby="mod-title" className="section relative bg-card">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 id="mod-title" className="display text-[32px] sm:text-[44px] lg:col-span-7 lg:text-[50px]">
            <T k={modules.title} />
          </h2>
          <p className="prose-w text-[17px] text-ink-2 lg:col-span-5"><T k={modules.body} /></p>
        </div>

        <div className="mt-14 grid gap-5 md:mt-16 lg:grid-cols-12">
          {modules.items.map((m, i) => {
            const c = moduleCards[m.id];
            return (
              <article key={m.id} id={`m-${m.id}`} className={`relative flex min-h-[500px] scroll-mt-28 flex-col overflow-hidden rounded-[32px] px-6 pt-7 sm:px-9 sm:pt-9 ${c.tone} ${c.span}`}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-2.5 text-[14px] font-semibold">
                    <span className="grid size-9 place-items-center rounded-full bg-white/90 text-ink"><Icon name={c.icon} /></span>
                    <T k={c.step} />
                  </span>
                  <span className={`font-mono text-[11px] ${c.muted}`}>{String(i + 1).padStart(2, "0")} · {m.name}</span>
                </div>
                <h3 className="mt-6 max-w-[26ch] text-[23px] font-semibold leading-snug sm:text-[27px]">
                  <T k={m.head} />
                </h3>
                <p className={`prose-w mt-3 max-w-[48ch] text-[16px] ${c.muted}`}><T k={m.body} /></p>
                {/* the module's own screen rises from the bottom of the panel */}
                <div className="mt-auto translate-y-10 pt-8">
                  <AppFrame active={c.id} title={c.title} compact actions={false}>{c.body}</AppFrame>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-[22px] sm:text-[26px]"><T k={modules.line} /></p>
          <a href="#demo" className="btn btn--demo w-full rounded-full px-6 text-center md:w-auto"><T k={{ bn: "সম্পূর্ণ Weavio ERP দেখুন", en: "Explore the complete ERP" }} /></a>
        </div>
      </div>
      <Edge shape="hump" fill="#e6f2fe" />
    </section>
  );
}

/* ---------------- 7. built for Bangladesh: the map, and three real places on it ---------------- */
// label anchors in the map's 400 x 548 box, widened by 160 on each side for labels
const pinLabels = [
  { key: "gazipur", lx: 300, ly: 150, coord: "23.99° N, 90.42° E" },
  { key: "narayanganj", lx: 300, ly: 380, coord: "23.62° N, 90.50° E" },
  { key: "savar", lx: -150, ly: 196, coord: "23.86° N, 90.26° E" },
] as const;
const VB = { x: -160, w: 720, h: 548 };
const pct = (x: number, y: number) => ({ left: `${((x - VB.x) / VB.w) * 100}%`, top: `${(y / VB.h) * 100}%` });
const pillarIcons: Parameters<typeof Icon>[0]["name"][] = ["layers", "pin", "calc"];

export function Bangladesh() {
  return (
    <section id="why" aria-labelledby="bd-title" className="relative bg-navy pb-28 pt-16 text-white md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="bd-title" className="display text-[32px] sm:text-[46px] lg:text-[54px]">
              <T k={bangladesh.title} />
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-[17px] text-white/75">
              <p><T k={bangladesh.p1} /></p>
              <p><T k={bangladesh.p2} /></p>
              <p className="text-white"><T k={bangladesh.p3} /></p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[680px] lg:col-span-7" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
            <svg viewBox={`${VB.x} 0 ${VB.w} ${VB.h}`} className="absolute inset-0 size-full" aria-hidden="true">
              <path d={BD_PATH} fill="#0b2b6e" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1.5" strokeLinejoin="round" />
              {pinLabels.map((l) => {
                const [x, y] = BD_PINS[l.key];
                const ex = l.lx < 0 ? l.lx + 150 : l.lx;
                return <path key={l.key} d={`M${x} ${y}C${(x + ex) / 2} ${y} ${(x + ex) / 2} ${l.ly + 22} ${ex} ${l.ly + 22}`} fill="none" stroke="rgb(255 213 50 / 0.7)" strokeWidth="1.5" strokeDasharray="3 4" />;
              })}
              {pinLabels.map((l) => {
                const [x, y] = BD_PINS[l.key];
                return (
                  <g key={l.key}>
                    <circle cx={x} cy={y} r="11" fill="rgb(255 213 50 / 0.25)" />
                    <circle cx={x} cy={y} r="5" fill="#ffd532" stroke="#051d54" strokeWidth="1.5" />
                  </g>
                );
              })}
            </svg>
            {pinLabels.map((l) => {
              const place = bangladesh.places.find((p) => p.en.toLowerCase() === l.key)!;
              return (
                <div key={l.key} className="absolute w-[21%] min-w-[118px]" style={pct(l.lx, l.ly)}>
                  <span className="block font-display text-[20px] leading-tight sm:text-[28px]"><T k={place} /></span>
                  <span className="mt-0.5 block text-[13px] text-white/75 sm:text-[14px]"><T k={place.note} /></span>
                  <span className="mt-1 hidden font-mono text-[11px] text-white/55 sm:block">{l.coord}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {bangladesh.pillars.map((p, i) => (
            <div key={p.head.en} className="rounded-[28px] bg-white/[0.06] p-7 ring-1 ring-white/10">
              <span className="grid size-11 place-items-center rounded-full bg-yellow text-ink"><Icon name={pillarIcons[i]} /></span>
              <h3 className="mt-5 text-[20px] font-semibold leading-snug"><T k={p.head} /></h3>
              <p className="mt-2 text-[16px] text-white/70"><T k={p.body} /></p>
            </div>
          ))}
        </div>

        <p className="display mx-auto mt-20 max-w-[24ch] text-center text-[28px] text-yellow sm:text-[38px] lg:text-[44px]">
          <T k={bangladesh.line} />
        </p>
      </div>
      <Edge shape="belly" fill="#e6f2fe" />
    </section>
  );
}

/* ---------------- 11. pricing ---------------- */
const planTone = ["bg-yellow text-ink", "bg-blue text-ink", "bg-navy text-white"];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="price-title" className="section relative bg-card">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="price-title" className="display text-[32px] sm:text-[44px] lg:col-span-6 lg:text-[52px]">
            <T k={plans.title} />
          </h2>
          <div className="flex flex-col gap-4 text-[17px] text-ink-2 lg:col-span-5 lg:col-start-8 lg:pt-3">
            <p><T k={plans.p1} /></p>
            <p className="text-ink"><T k={plans.p2} /></p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-[22px] font-semibold"><T k={plans.complete} /></h3>
          <span className="font-mono text-[12px] text-ink-3">{plans.completeSub}</span>
        </div>

        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {plans.erp.map((p, i) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-[24px] bg-white shadow-[0_1px_0_rgb(5_29_84/0.06),0_24px_48px_-36px_rgb(5_29_84/0.5)] ring-1 ring-ink/[0.06]">
              <div className={`flex items-center justify-between gap-3 px-6 py-5 ${planTone[i]}`}>
                <span className="text-[20px] font-semibold">{p.name}</span>
                <span className="rounded-full bg-white/20 px-3 py-1 text-[13px] font-medium ring-1 ring-current/20"><T k={p.range} /></span>
              </div>
              <div className="flex flex-1 flex-col px-6 pb-6 pt-7">
                <span className="text-[14px] text-ink-3"><T k={plans.monthly} /></span>
                <span className="mt-2 font-display text-[44px] leading-none tnum"><T k={p.priceL} /></span>
                <ul className="mt-7 flex flex-col gap-3 border-t border-[var(--hair)] pt-6 text-[15px] text-ink-2">
                  {plans.includeItems.map((x) => (
                    <li key={x.en} className="flex items-center gap-3">
                      <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[#e6f2fe]"><Check /></span>
                      <T k={x} />
                    </li>
                  ))}
                </ul>
                <a href="#demo" data-plan={p.id} className="btn mt-8 w-full rounded-full bg-ink text-white hover:bg-navy-2"><T k={plans.ctaPlan} /></a>
              </div>
            </li>
          ))}
        </ul>

        {/* HR and payroll on its own, a quieter strip */}
        <div className="mt-12 grid gap-6 rounded-[28px] bg-[#e6f2fe] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-3">
            <span className="grid size-11 place-items-center rounded-full bg-white text-ink"><Icon name="users" /></span>
            <h3 className="mt-4 text-[22px] font-semibold leading-snug"><T k={plans.hrOnly} /></h3>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-6">
            {plans.hr.map((p) => (
              <li key={p.id} className="flex items-baseline justify-between gap-3 rounded-[20px] bg-white px-5 py-4 sm:flex-col sm:justify-start sm:gap-1">
                <span className="text-[15px] font-semibold">{p.name}</span>
                <span className="font-display text-[28px] leading-none tnum"><T k={p.priceL} /></span>
                <span className="text-[14px] text-ink-3"><T k={p.range} /></span>
              </li>
            ))}
          </ul>
          <a href="#demo" className="btn btn--demo w-full whitespace-nowrap rounded-full px-6 lg:col-span-3 lg:w-auto lg:justify-self-end"><T k={plans.ctaHr} /></a>
        </div>
      </div>
      <Edge shape="belly" fill="var(--color-navy)" />
    </section>
  );
}

/* ---------------- 12. customer stories ---------------- */
export function Stories() {
  const [lead, ...rest] = stories.quotes;
  return (
    <section id="stories" aria-labelledby="stories-title" className="relative bg-navy pb-28 pt-16 text-white md:pb-36 md:pt-20">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="stories-title" className="display text-[32px] sm:text-[44px] lg:col-span-6 lg:text-[50px]">
            <T k={stories.title} />
          </h2>
          <div className="flex flex-col gap-4 text-[17px] text-white/75 lg:col-span-5 lg:col-start-8 lg:pt-3">
            <p><T k={stories.p1} /></p>
            <p><T k={stories.p2} /></p>
          </div>
        </div>

        <figure className="mt-14 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lead.img} alt="" width={641} height={365} className="aspect-[4/3] w-full rounded-[32px] object-cover lg:col-span-5" />
          <div className="lg:col-span-7">
            <span aria-hidden="true" className="block font-display text-[96px] leading-[0.6] text-yellow">“</span>
            <blockquote lang="en" className="mt-4 font-display text-[22px] leading-[1.45] sm:text-[28px]">
              {lead.quote}
            </blockquote>
            <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <span className="flex items-center gap-3 text-[18px] font-semibold">
                <span aria-hidden="true" className="h-[2px] w-10 rounded-full bg-yellow" />
                {lead.company}
              </span>
              <span className="text-[13px] text-white/60"><T k={stories.quoteNote} /></span>
            </figcaption>
          </div>
        </figure>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {rest.map((q) => (
            <figure key={q.company} className="flex gap-5 rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/10 sm:p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={q.img} alt="" width={120} height={120} className="hidden size-20 shrink-0 rounded-full object-cover sm:block" />
              <div className="flex flex-col gap-4">
                <blockquote lang="en" className="text-[17px] leading-relaxed text-white/90">“{q.quote}”</blockquote>
                <figcaption className="text-[16px] font-semibold text-yellow">{q.company}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <Edge shape="wave" fill="#e6f2fe" />
    </section>
  );
}

/* ---------------- 13. getting started: four stops along one thread ---------------- */
export function Steps() {
  return (
    <section id="steps" aria-labelledby="steps-title" className="section relative bg-[#e6f2fe]">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12">
          <h2 id="steps-title" className="display text-[32px] sm:text-[44px] lg:col-span-7 lg:text-[50px]">
            <T k={steps.title} />
          </h2>
          <div className="flex flex-col gap-4 text-[17px] text-ink-2 lg:col-span-5 lg:pt-3">
            <p className="text-ink"><T k={steps.p1} /></p>
            <p><T k={steps.p2} /></p>
          </div>
        </div>

        <div className="relative mt-16">
          {/* the thread that runs through the four stops */}
          <svg aria-hidden="true" viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[120px] w-full md:block">
            <path d="M0 30C150 30 150 90 300 90S450 30 600 30 750 90 900 90 1050 30 1200 30" fill="none" stroke="#051d54" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
          </svg>
          <ol className="relative grid gap-5 md:grid-cols-4">
            {steps.items.map((s, i) => (
              <li key={s.head.en} className={`flex flex-col ${i % 2 ? "md:pt-[60px]" : ""}`}>
                <span className={`relative z-10 grid size-14 place-items-center rounded-full font-display text-[24px] tnum shadow-[0_10px_20px_-10px_rgb(5_29_84/0.6)] ${["bg-yellow text-ink", "bg-white text-ink", "bg-blue text-ink", "bg-navy text-white"][i]}`}>
                  <span data-l="bn">{["১", "২", "৩", "৪"][i]}</span>
                  <span data-l="en">{i + 1}</span>
                </span>
                <div className="mt-4 rounded-[24px] bg-white p-6">
                  <h3 className="text-[19px] font-semibold leading-snug"><T k={s.head} /></h3>
                  <p className="mt-2 text-[15px] text-ink-2"><T k={s.body} /></p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-[24px] sm:text-[30px]"><T k={steps.line} /></p>
          <a href="#demo" className="btn btn--demo rounded-full px-6"><T k={steps.cta} /></a>
        </div>
      </div>
      <Edge shape="slope" fill="var(--color-board)" />
    </section>
  );
}

/* ---------------- 14. FAQ ---------------- */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section relative">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="faq-title" className="display text-[30px] sm:text-[40px]">
              <T k={faq.title} />
            </h2>
            <div className="mt-8 rounded-[28px] bg-navy p-6 text-white">
              <p className="text-[18px] font-semibold"><T k={faq.more} /></p>
              <p className="mt-1 text-[16px] text-white/75"><T k={faq.moreBody} /></p>
              <p className="mt-5 flex flex-col gap-2 text-[16px]">
                <a href={phoneHref} className="flex items-center gap-3 tnum hover:text-yellow">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-yellow text-ink">
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
                  </span>
                  {phone}
                </a>
                <a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-yellow">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-white/10">
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>
                  </span>
                  {email}
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-8">
          {faq.items.map((f, i) => (
            <details key={i} className="group rounded-[22px] bg-white px-6 shadow-[0_1px_0_rgb(5_29_84/0.06)] transition-shadow open:shadow-[0_18px_36px_-24px_rgb(5_29_84/0.5)]" open={i === 0}>
              <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-[17px] font-medium sm:text-[18px]">
                <T k={f.q} />
                <span aria-hidden="true" className="chev grid size-9 shrink-0 place-items-center rounded-full bg-[#e6f2fe] text-ink group-open:bg-yellow">
                  <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                </span>
              </summary>
              <p className="prose-w pb-6 text-[16px] text-ink-2"><T k={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
      <Edge shape="hump" fill="#f6fbff" />
    </section>
  );
}

/* ---------------- footer ---------------- */
export function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark invert />
          <p className="mt-5 max-w-[42ch] text-[16px] text-white/80"><T k={footer.about} /></p>
          <p className="display mt-6 max-w-[18ch] text-[26px]"><T k={footer.motto} /></p>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-[15px] font-semibold"><T k={footer.softwareTitle} /></h2>
          <ul className="mt-4 flex flex-col gap-2 text-[15px] text-white/80">
            {footer.software.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-[15px] font-semibold"><T k={footer.aboutTitle} /></h2>
          <ul className="mt-4 flex flex-col gap-2 text-[15px] text-white/80">
            {footer.aboutLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-white"><T k={l} /></a></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="text-[15px] font-semibold"><T k={footer.talkTitle} /></h2>
          <address className="mt-4 flex flex-col gap-2 text-[15px] not-italic text-white/80">
            <span>{footer.address}</span>
            <a href={phoneHref} className="tnum hover:text-white">{phone}</a>
            <a href={`mailto:${email}`} className="hover:text-white">{email}</a>
          </address>
          <a href="#demo" className="btn btn--demo btn--sm mt-6"><T k={nav.demo} /></a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap py-6 text-[14px] text-white/60"><T k={footer.rights} /></div>
      </div>
    </footer>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
function Check() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 text-ink" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
