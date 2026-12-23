// Weavio app screens, rebuilt in code from the real app's layout
// (sidebar of modules, page header with "Execute Script" / "Edit Meta", tables).
// All figures are sample data for a fictional factory.

import type { ReactNode } from "react";

export type ScreenId = "dashboard" | "merchandising" | "production" | "commercial" | "hr";

const nav: { id: ScreenId | "factory"; label: string; icon: ReactNode }[] = [
  { id: "dashboard", label: "Dashboard", icon: <IconGrid /> },
  { id: "merchandising", label: "Merchandising", icon: <IconTag /> },
  { id: "production", label: "Production", icon: <IconLayers /> },
  { id: "commercial", label: "Commercial", icon: <IconFile /> },
  { id: "hr", label: "HR & Payroll", icon: <IconUsers /> },
  { id: "factory", label: "Factory", icon: <IconHome /> },
];

export function AppFrame({
  active,
  children,
  title,
  actions = true,
  compact = false,
  onNav,
}: {
  active: ScreenId;
  children: ReactNode;
  title: string;
  actions?: boolean;
  compact?: boolean;
  onNav?: (id: ScreenId) => void;
}) {
  // with onNav the sidebar is a real control, so the frame is no longer a picture
  const pic = onNav ? {} : { role: "img", "aria-label": `Weavio ${title} screen with sample data` };
  return (
    <div className="app flex overflow-hidden" {...pic}>
      <aside className={`${compact ? "hidden" : "hidden md:flex"} w-[148px] shrink-0 flex-col gap-1 border-r border-[var(--hair)] bg-[#f7f9fc] p-2`}>
        <div className="mb-2 flex items-center gap-2 px-2 py-2">
          <span className="grid size-6 place-items-center rounded-md bg-navy text-[11px] font-semibold text-white">S</span>
          <span className="truncate text-[11px] font-semibold">Sample Knit Ltd.</span>
        </div>
        {nav.map((n) =>
          onNav && n.id !== "factory" ? (
            <button
              key={n.id}
              type="button"
              aria-pressed={n.id === active}
              onClick={() => onNav(n.id as ScreenId)}
              className={`flex h-9 items-center gap-2 rounded-md px-2 text-left text-[12px] transition-colors ${
                n.id === active ? "bg-navy text-white" : "text-ink-2 hover:bg-[#e6f2fe] hover:text-ink"
              }`}
            >
              <span className="size-[14px] shrink-0">{n.icon}</span>
              {n.label}
            </button>
          ) : (
            <div
              key={n.id}
              className={`flex h-8 items-center gap-2 rounded-md px-2 text-[11px] ${
                n.id === active ? "bg-navy text-white" : "text-ink-2"
              }`}
            >
              <span className="size-[14px] shrink-0">{n.icon}</span>
              {n.label}
            </div>
          ),
        )}
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-11 items-center justify-between border-b border-[var(--hair)] px-4">
          <span className="flex items-baseline gap-2"><span className="text-[13px] font-semibold">{title}</span><span className="text-[11px] text-ink-3">Sample data</span></span>
          {actions && (
            <div className="flex items-center gap-2">
              <span className="hidden h-7 items-center rounded-md bg-[#0f766e] px-2 text-[11px] font-medium text-white sm:flex">Execute Script</span>
              <span className="hidden h-7 items-center rounded-md bg-[#475569] px-2 text-[11px] font-medium text-white sm:flex">Edit Meta</span>
            </div>
          )}
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const hours = [
  { h: "8", t: 1050, a: 1012 },
  { h: "9", t: 1050, a: 1088 },
  { h: "10", t: 1050, a: 1031 },
  { h: "11", t: 1050, a: 974 },
  { h: "12", t: 1050, a: 1102 },
  { h: "2", t: 1050, a: 1069 },
  { h: "3", t: 1050, a: 636 },
  { h: "4", t: 1050, a: 0 },
];

export function DashboardBody({ dense = false, mini = false }: { dense?: boolean; mini?: boolean }) {
  const max = 1200;
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Today’s target" value="8,400" unit="pcs" />
        <Stat label="Achieved so far" value="6,912" unit="pcs" note="82% · 3 PM" />
        <Stat label="Ship this week" value="3" unit="orders" note="1 at risk" warn />
      </div>
      <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
        <div className="rounded-lg border border-[var(--hair)] p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold">Hourly output · all lines</span>
            <span className="flex items-center gap-3 text-[11px] text-ink-3">
              <span className="flex items-center gap-1"><i className="inline-block h-2 w-2 rounded-sm bg-blue" />Output</span>
              <span className="flex items-center gap-1"><i className="inline-block h-[2px] w-3 bg-ink" />Target</span>
            </span>
          </div>
          <div className={`relative flex items-end gap-2 ${dense ? "h-[80px] sm:h-[110px]" : "h-[132px]"}`}>
            <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-ink" style={{ bottom: `${(1050 / max) * 100}%` }} />
            {hours.map((x, i) => (
              <div key={x.h} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  className={`w-full rounded-[3px] ${i === 6 ? "bg-blue" : x.a ? "bg-[#9cc9f0]" : "bg-transparent"}`}
                  style={{ height: `${(x.a / max) * 100}%` }}
                />
                <span className="text-[11px] text-ink-3 tnum">{x.h}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={`rounded-lg border border-[var(--hair)] p-3 ${mini ? "hidden sm:block" : ""}`}>
          <span className="text-[11px] font-semibold">Shipments due</span>
          <ul className="mt-2 flex flex-col">
            {[
              ["Crew neck 12GG", "Mon", "On track"],
              ["Polo piqué", "Wed", "On track"],
              ["Hoodie fleece", "Thu", "620 behind"],
            ].map(([s, d, st]) => (
              <li key={s} className="flex flex-col gap-[2px] border-t border-[var(--hair)] py-[6px] first:border-t-0">
                <span className="truncate">{s}</span>
                <span className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-ink-3">Ship {d}</span>
                  <span className={`flex items-center gap-1 ${st.includes("behind") ? "text-bad" : "text-good"}`}>
                    <i className={`inline-block size-[6px] rounded-full ${st.includes("behind") ? "bg-bad" : "bg-good"}`} />
                    {st}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, unit, note, warn }: { label: string; value: string; unit: string; note?: string; warn?: boolean }) {
  return (
    <div className="rounded-lg border border-[var(--hair)] p-3">
      <div className="text-[11px] text-ink-3">{label}</div>
      <div className="mt-1 flex items-baseline gap-1">
        <span className="text-[20px] font-semibold leading-none tnum">{value}</span>
        <span className="text-[11px] text-ink-3">{unit}</span>
      </div>
      {note && <div className={`mt-1 text-[11px] ${warn ? "text-bad" : "text-ink-3"}`}>{note}</div>}
    </div>
  );
}

export function OrdersBody() {
  const rows = [
    ["Crew neck 12GG", "MK-466", "12,000", "12", "18 Dec", "In production"],
    ["Polo piqué", "NR-210", "8,500", "·", "20 Dec", "In production"],
    ["Hoodie fleece", "UK-088", "6,200", "·", "21 Dec", "Behind"],
    ["Cardigan 7GG", "MK-471", "4,000", "7", "09 Jan", "Sampling"],
    ["Basic tee", "EU-302", "20,000", "·", "15 Jan", "Fabric booked"],
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <span className="rounded-md border border-[var(--hair)] px-2 py-1 text-[11px] text-ink-2">Order status: All</span>
        <span className="rounded-md border border-[var(--hair)] px-2 py-1 text-[11px] text-ink-2">Buyer: All</span>
        <span className="ml-auto flex h-7 items-center rounded-md bg-blue-ink px-2 text-[11px] font-medium text-white">Add Order</span>
      </div>
      <Table head={["Style", "Buyer", "Qty", "GG", "Ship", "Status"]} rows={rows} statusCol={5} numCols={[2]} />
    </div>
  );
}

export function ProductionBody() {
  const books = [
    ["Cutting", "Detailed", "1,240", "৳1.10"],
    ["Knitting", "Simple", "3,880", "৳4.50"],
    ["Linking", "Simple", "2,960", "৳3.20"],
    ["Iron", "Simple", "4,105", "৳0.80"],
  ];
  return (
    <div className="grid gap-3 sm:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-semibold">Books · today</span>
        <Table head={["Book", "Type", "Pieces", "Rate"]} rows={books} numCols={[2, 3]} />
      </div>
      <div className="rounded-lg border border-[var(--hair)] p-3">
        <span className="text-[11px] font-semibold">Cutting · add entry</span>
        <div className="mt-2 flex flex-col gap-2">
          <Field label="Employee card" value="EMP-04217" />
          <Field label="Rate" value="Cutting · ৳1.10 / pc" />
          <Field label="Barcode" value="8 902136 042170" mono />
        </div>
        <div className="mt-3 flex justify-end gap-2">
          <span className="rounded-md bg-[#e6f2fd] px-3 py-1 text-[11px] text-blue-ink">Close</span>
          <span className="rounded-md bg-blue-ink px-3 py-1 text-[11px] text-white">OK</span>
        </div>
      </div>
    </div>
  );
}

export function CommercialBody() {
  const rows = [
    ["LC-0921/24", "$184,200", "12 Feb", "Docs ready"],
    ["LC-0934/24", "$96,750", "28 Feb", "PI sent"],
    ["BTB-1127", "$41,300", "05 Jan", "Acceptance due"],
    ["LC-0940/24", "$212,000", "14 Mar", "Opened"],
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Open LC value" value="$493k" unit="" />
        <Stat label="BTB acceptances" value="2" unit="due" warn note="this week" />
        <Stat label="Export docs" value="11" unit="ready" />
      </div>
      <Table head={["LC / BTB", "Value", "Expiry", "Status"]} rows={rows} statusCol={3} numCols={[1]} />
    </div>
  );
}

export function PayrollBody() {
  const rows = [
    ["Knitting", "412", "3,140 h", "Ready"],
    ["Linking", "286", "1,920 h", "Ready"],
    ["Finishing", "331", "2,405 h", "Check 3"],
    ["Admin", "64", "120 h", "Ready"],
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Employees" value="1,093" unit="" />
        <Stat label="Present today" value="1,041" unit="" note="95.2%" />
        <Stat label="November OT" value="7,585" unit="h" />
      </div>
      <Table head={["Section", "Staff", "OT", "Salary sheet"]} rows={rows} statusCol={3} numCols={[1, 2]} />
    </div>
  );
}

export function Screen({ id, compact, onNav }: { id: ScreenId; compact?: boolean; onNav?: (id: ScreenId) => void }) {
  const map: Record<ScreenId, { title: string; body: ReactNode }> = {
    dashboard: { title: "Dashboard", body: <DashboardBody /> },
    merchandising: { title: "Orders", body: <OrdersBody /> },
    production: { title: "Production · Books", body: <ProductionBody /> },
    commercial: { title: "Commercial · LC & documents", body: <CommercialBody /> },
    hr: { title: "Payroll · November", body: <PayrollBody /> },
  };
  return (
    <AppFrame active={id} title={map[id].title} compact={compact} onNav={onNav}>
      {map[id].body}
    </AppFrame>
  );
}

/* ------------------------------------------------------------------ */

function Table({ head, rows, statusCol, numCols = [] }: { head: string[]; rows: string[][]; statusCol?: number; numCols?: number[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--hair)]">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-[#f3f6fa] text-[11px] text-ink-3">
            {head.map((h, i) => (
              <th key={h} className={`px-3 py-2 font-medium ${numCols.includes(i) ? "text-right" : ""} ${i > 2 && i !== statusCol ? "hidden sm:table-cell" : ""}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-t border-[var(--hair)]">
              {r.map((c, i) => (
                <td
                  key={i}
                  className={`px-3 py-[7px] ${numCols.includes(i) ? "text-right tnum" : ""} ${i > 2 && i !== statusCol ? "hidden sm:table-cell" : ""}`}
                >
                  {i === statusCol ? <StatusPill s={c} /> : c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusPill({ s }: { s: string }) {
  const bad = /Behind|Check|due/i.test(s);
  const good = /Ready|production|Opened|booked/i.test(s);
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] ${bad ? "text-bad" : good ? "text-good" : "text-ink-2"}`}>
      <i className={`inline-block size-[6px] rounded-full ${bad ? "bg-bad" : good ? "bg-good" : "bg-ink-3"}`} />
      {s}
    </span>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-[11px] text-ink-3">{label}</div>
      <div className={`mt-1 rounded-md bg-[#f3f6fa] px-2 py-[6px] text-[11px] ${mono ? "font-mono tracking-normal" : ""}`}>{value}</div>
    </div>
  );
}

/* icons: lucide paths, 1.5 stroke */
function Svg({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-full">
      {children}
    </svg>
  );
}
function IconGrid() {
  return <Svg><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></Svg>;
}
function IconTag() {
  return <Svg><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z" /><circle cx="7.5" cy="7.5" r="1" /></Svg>;
}
function IconLayers() {
  return <Svg><path d="m12 2 9 5-9 5-9-5z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></Svg>;
}
function IconFile() {
  return <Svg><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8M8 17h5" /></Svg>;
}
function IconUsers() {
  return <Svg><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></Svg>;
}
function IconHome() {
  return <Svg><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></Svg>;
}
