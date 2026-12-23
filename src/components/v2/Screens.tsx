// Full-height Weavio screens for v2. Same shell as the shared app frame, with the amount of
// information a real screen carries. Bodies size to their own container, not the window.
// All figures are sample data for a fictional factory.
import type { ReactNode } from "react";
import type { L } from "@/content/copy";
import { hero } from "@/content/copyV2";
import { toBn } from "@/lib/lang";
import { T } from "../T";
import { AppFrame, type ScreenId } from "../app/AppScreens";

const num = (v: number): L => ({ bn: toBn(v.toLocaleString("en-IN")), en: v.toLocaleString("en-IN") });

function Box({ title, note, children, className = "" }: { title: ReactNode; note?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`flex min-w-0 flex-col rounded-[10px] border border-[var(--hair)] p-3.5 ${className}`}>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-semibold">{title}</span>
        {note && <span className="text-[12px] text-ink-3">{note}</span>}
      </div>
      {children}
    </section>
  );
}

function Tiles({ items }: { items: { l: ReactNode; v: ReactNode; u?: ReactNode; bad?: ReactNode }[] }) {
  const tone = ["bg-[#e6f2fe]", "bg-[#eafaf3]", "bg-[#fff6d1]", "bg-[#eef1f5]"];
  return (
    <div className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-4">
      {items.map((s, i) => (
        <div key={i} className={`rounded-[10px] p-3.5 ${tone[i]}`}>
          <div className="text-[12px] text-ink-2">{s.l}</div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="text-[26px] font-semibold leading-none">{s.v}</span>
            {s.u && <span className="text-[12px] text-ink-3">{s.u}</span>}
          </div>
          {s.bad && <div className="mt-1.5 text-[12px] font-medium text-bad">{s.bad}</div>}
        </div>
      ))}
    </div>
  );
}

type Tone = "good" | "bad" | "wait";
function Pill({ s, tone }: { s: ReactNode; tone: Tone }) {
  const c = { good: "bg-[#eafaf3] text-good", bad: "bg-[#fdeee6] text-bad", wait: "bg-[#eef1f5] text-ink-2" }[tone];
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium leading-none ${c}`}>{s}</span>;
}

/** `wide` marks columns that only appear when the table itself has room. */
function Grid({ head, rows, right = [], wide = [] }: { head: ReactNode[]; rows: ReactNode[][]; right?: number[]; wide?: number[] }) {
  const cls = (i: number) => `${right.includes(i) ? "text-right" : ""} ${wide.includes(i) ? "hidden @xl:table-cell" : ""}`;
  return (
    <div className="overflow-hidden rounded-[10px] border border-[var(--hair)]">
      <table className="w-full border-collapse text-left text-[13px]">
        <thead>
          <tr className="bg-[#f3f6fa] text-[12px] text-ink-3">{head.map((h, i) => <th key={i} className={`px-2.5 py-2.5 font-medium @xl:px-3 ${cls(i)}`}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, y) => <tr key={y} className="border-t border-[var(--hair)]">{r.map((c, i) => <td key={i} className={`whitespace-nowrap px-2.5 py-2.5 @xl:px-3 ${i === 0 ? "font-medium" : ""} ${cls(i)}`}>{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

function Meter({ pct, low = 70 }: { pct: number; low?: number }) {
  return <span className="block h-2.5 min-w-14 rounded-full bg-[#e8edf4]"><span className={`block h-full rounded-full ${pct < low ? "bg-[#f59e0b]" : "bg-blue"}`} style={{ width: `${pct}%` }} /></span>;
}

const hours: [string, number][] = [["8", 1012], ["9", 1088], ["10", 1031], ["11", 974], ["12", 1102], ["2", 1069], ["3", 1040], ["4", 924]]; // adds up to today's 8,240

function Hourly() {
  return (
    <Box title={<T k={{ bn: "ঘণ্টাভিত্তিক উৎপাদন", en: "Hourly output" }} />} note={<T k={{ bn: "টার্গেট ১,০৫০", en: "Target 1,050" }} />}>
      <div className="relative flex h-[168px] shrink-0 @2xl:grow items-end gap-2">
        <span className="absolute inset-x-0 border-t border-dashed border-ink/60" style={{ bottom: `calc(20px + (100% - 20px) * ${1050 / 1200})` }} />
        {hours.map(([h, v]) => (
          <span key={h} className="flex h-full flex-1 flex-col justify-end">
            <span className="flex flex-1 items-end"><i className={`block w-full rounded-t-[4px] ${v >= 1050 ? "bg-blue" : "bg-[#9cc9f0]"}`} style={{ height: `${(v / 1200) * 100}%` }} /></span>
            <span className="h-5 pt-1 text-center text-[12px] leading-4 text-ink-3"><T k={{ bn: toBn(h), en: h }} /></span>
          </span>
        ))}
      </div>
    </Box>
  );
}

function Overview() {
  const ok = { bn: "ঠিক আছে", en: "On track" };
  return (
    <>
      <Tiles items={hero.stats.map((s) => ({ l: <T k={s.l} />, v: <T k={num(s.v)} />, u: s.unit && <T k={s.unit} />, bad: s.warn && <T k={{ bn: "আজ দেখা দরকার", en: "Needs a look today" }} /> }))} />
      <div className="grid gap-3 @2xl:grid-cols-2">
        <Box title={<T k={hero.linesTitle} />} note={<T k={{ bn: "লক্ষ্যমাত্রার তুলনায়", en: "Against target" }} />}>
          <ul className="flex flex-1 flex-col justify-around gap-3">
            {hero.lines.map((l) => (
              <li key={l.name} className="grid grid-cols-[48px_1fr_40px] items-center gap-3 text-[13px]">
                <span className="font-medium">{l.name}</span>
                <Meter pct={l.pct} />
                <span className="text-right"><T k={{ bn: `${toBn(String(l.pct))}%`, en: `${l.pct}%` }} /></span>
              </li>
            ))}
          </ul>
        </Box>
        <Hourly />
      </div>
      <div>
        <p className="mb-2 text-[13px] font-semibold"><T k={{ bn: "পর্যালোচনার জন্য অর্ডার", en: "Orders to review" }} /></p>
        <Grid
          head={[<T key="0" k={{ bn: "অর্ডার", en: "Order" }} />, <T key="1" k={{ bn: "স্টাইল", en: "Style" }} />, <T key="2" k={{ bn: "পরিমাণ", en: "Quantity" }} />, <T key="3" k={{ bn: "অগ্রগতি", en: "Progress" }} />, <T key="4" k={{ bn: "অবস্থা", en: "Status" }} />]}
          right={[2]}
          wide={[1, 3]}
          rows={[
            ["PO-2417", "Polo piqué", <T key="q" k={num(8000)} />, <Meter key="m" pct={77.5} />, <Pill key="p" tone="good" s={<T k={ok} />} />],
            ["PO-2431", "Hoodie fleece", <T key="q" k={num(6200)} />, <Meter key="m" pct={48} />, <Pill key="p" tone="bad" s={<T k={{ bn: "৬২০ পিস পিছিয়ে", en: "620 behind" }} />} />],
            ["PO-2440", "Crew neck 12GG", <T key="q" k={num(12000)} />, <Meter key="m" pct={82} />, <Pill key="p" tone="wait" s={<T k={{ bn: "অনুমোদন বাকি", en: "Needs approval" }} />} />],
          ]}
        />
      </div>
    </>
  );
}

function Merchandising() {
  const o: [string, string, string, string, number, string, Tone][] = [
    ["PO-2417", "Polo piqué", "8,000", "23 Dec", 78, "In production", "good"],
    ["PO-2431", "Hoodie fleece", "6,200", "24 Dec", 48, "Behind", "bad"],
    ["PO-2440", "Crew neck 12GG", "12,000", "28 Dec", 82, "In production", "good"],
    ["PO-2446", "Cardigan 7GG", "4,000", "09 Jan", 22, "Sampling", "wait"],
    ["PO-2452", "Basic tee", "20,000", "15 Jan", 14, "Fabric booked", "wait"],
    ["PO-2458", "Kids legging", "9,600", "22 Jan", 6, "Confirmed", "wait"],
  ];
  const steps: [string, string, Tone][] = [["Lab dip", "Approved", "good"], ["Fit sample", "Approved", "good"], ["PP sample", "Sent 18 Dec", "wait"], ["Bulk fabric", "In house", "good"]];
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        <span className="rounded-md border border-[var(--hair-2)] px-2.5 py-1.5">Status: All</span>
        <span className="rounded-md border border-[var(--hair-2)] px-2.5 py-1.5">Buyer: All</span>
        <span className="ml-auto rounded-md bg-blue-ink px-3 py-1.5 font-medium text-white">Add order</span>
      </div>
      <Grid head={["Order", "Style", "Qty", "Ship", "Progress", "Status"]} right={[2]} wide={[1, 3, 4]} rows={o.map(([a, b, c, d, p, s, t]) => [a, b, c, d, <Meter key="m" pct={p} low={50} />, <Pill key="p" s={s} tone={t} />])} />
      <Box title="PO-2417 · Samples and approvals" note="Polo piqué">
        <ul className="grid grid-cols-2 gap-2.5 @2xl:grid-cols-4">
          {steps.map(([a, b, t]) => <li key={a} className="rounded-[8px] bg-[#f5f7fa] p-3"><span className="block text-[13px] font-medium">{a}</span><span className="mt-2 block"><Pill s={b} tone={t} /></span></li>)}
        </ul>
      </Box>
    </>
  );
}

function Production() {
  const l: [string, string, string, string, number][] = [
    ["Line A", "Polo piqué", "2,400", "2,064", 86],
    ["Line B", "Hoodie fleece", "2,300", "1,656", 72],
    ["Line C", "Crew neck", "2,500", "2,350", 94],
    ["Line D", "Basic tee", "2,600", "1,690", 65],
  ];
  return (
    <>
      <div className="grid gap-3 @2xl:grid-cols-[1.35fr_1fr]">
        <Box title="Line output" note="Today">
          <ul className="flex flex-1 flex-col justify-around gap-3">
            {l.map(([a, b, t, d, p]) => (
              <li key={a}>
                <span className="mb-1.5 flex justify-between gap-3 text-[13px]"><span><b className="font-semibold">{a}</b> <span className="text-ink-3">{b}</span></span><span>{d} / {t}</span></span>
                <Meter pct={p} />
              </li>
            ))}
          </ul>
        </Box>
        <Box title="Cutting · add entry">
          <div className="flex flex-col gap-2.5 text-[13px]">
            {[["Employee card", "EMP-04217"], ["Rate", "Cutting · ৳1.10 / pc"], ["Barcode", "8 902136 042170"]].map(([a, b]) => (
              <div key={a}><span className="text-[12px] text-ink-3">{a}</span><span className="mt-1 block rounded-md bg-[#f3f6fa] px-3 py-2">{b}</span></div>
            ))}
            <span className="mt-1 self-end rounded-md bg-blue-ink px-4 py-2 font-medium text-white">Save entry</span>
          </div>
        </Box>
      </div>
      <Grid head={["Book", "Type", "Pieces", "Rate", "Status"]} right={[2, 3]} wide={[1]} rows={([["Cutting", "Detailed", "1,240", "৳1.10", "Closed", "good"], ["Knitting", "Simple", "3,880", "৳4.50", "Open", "wait"], ["Linking", "Simple", "2,960", "৳3.20", "Open", "wait"], ["Iron", "Simple", "4,105", "৳0.80", "Check 12", "bad"]] as const).map(([a, b, c, d, s, t]) => [a, b, c, d, <Pill key="p" s={s} tone={t} />])} />
    </>
  );
}

function Commercial() {
  const docs: [string, string, Tone][] = [["Commercial invoice", "Ready", "good"], ["Packing list", "Ready", "good"], ["Vessel booking", "Confirmed", "good"], ["Bill of lading", "Waiting", "bad"]];
  return (
    <>
      <Tiles items={[{ l: "Open LC value", v: "$493k" }, { l: "Export docs ready", v: "11" }, { l: "BTB acceptances", v: "2", bad: "Due this week" }, { l: "Shipments this month", v: "7" }]} />
      <Grid head={["LC / BTB", "Order", "Value", "Expiry", "Status"]} right={[2]} wide={[1, 3]} rows={([["LC-0921/24", "PO-2417", "$184,200", "12 Feb", "Docs ready", "good"], ["LC-0934/24", "PO-2431", "$96,750", "28 Feb", "PI sent", "wait"], ["BTB-1127", "PO-2440", "$41,300", "05 Jan", "Due", "bad"], ["LC-0940/24", "PO-2452", "$212,000", "14 Mar", "Opened", "good"]] as const).map(([a, b, c, d, s, t]) => [a, b, c, d, <Pill key="p" s={s} tone={t} />])} />
      <Box title="PO-2417 · Shipment file" note="Ship 23 Dec">
        <ul className="grid gap-2 @xl:grid-cols-2">
          {docs.map(([a, s, t]) => <li key={a} className="flex items-center justify-between gap-3 rounded-[8px] bg-[#f5f7fa] px-3 py-2.5 text-[13px]"><span>{a}</span><Pill s={s} tone={t} /></li>)}
        </ul>
      </Box>
    </>
  );
}

function Payroll() {
  const week: [string, number][] = [["Sat", 96], ["Sun", 97], ["Mon", 95], ["Tue", 96], ["Wed", 94], ["Thu", 95]];
  return (
    <>
      <Tiles items={[{ l: "Employees", v: "1,312" }, { l: "Present today", v: "1,248", u: "95%" }, { l: "November OT", v: "7,585", u: "h" }, { l: "To check", v: "3", bad: "Before approval" }]} />
      <Grid head={["Section", "Staff", "OT", "Salary sheet"]} right={[1, 2]} rows={([["Cutting", "219", "1,120 h", "Ready", "good"], ["Knitting", "412", "2,340 h", "Ready", "good"], ["Linking", "286", "1,600 h", "Ready", "good"], ["Finishing", "331", "2,405 h", "Check 3", "bad"], ["Admin", "64", "120 h", "Ready", "good"]] as const).map(([a, b, c, s, t]) => [a, b, c, <Pill key="p" s={s} tone={t} />])} />
      <Box title="Attendance this week" note="Present, %">
        <div className="flex h-[116px] items-end gap-3">
          {week.map(([d, v]) => (
            <span key={d} className="flex h-full flex-1 flex-col justify-end text-center text-[12px]">
              <span className="mb-1 font-medium">{v}</span>
              <i className={`block rounded-t-[4px] ${v < 95 ? "bg-[#f59e0b]" : "bg-blue"}`} style={{ height: `${(v - 80) * 4}%` }} />
              <span className="pt-1 leading-4 text-ink-3">{d}</span>
            </span>
          ))}
        </div>
      </Box>
    </>
  );
}

const screens: Record<ScreenId, { title: string; body: ReactNode }> = {
  dashboard: { title: "Factory overview", body: <Overview /> },
  merchandising: { title: "Orders", body: <Merchandising /> },
  production: { title: "Production", body: <Production /> },
  commercial: { title: "Commercial · LC and documents", body: <Commercial /> },
  hr: { title: "Payroll · November", body: <Payroll /> },
};

export function TallScreen({ id, compact, actions, onNav }: { id: ScreenId; compact?: boolean; actions?: boolean; onNav?: (id: ScreenId) => void }) {
  return (
    <AppFrame active={id} title={screens[id].title} compact={compact} actions={actions} onNav={onNav}>
      <div className="@container"><div className="flex flex-col gap-3.5">{screens[id].body}</div></div>
    </AppFrame>
  );
}
