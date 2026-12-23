// What each stop of the chase looks like on the owner's side: the buyer's email, the call,
// the half-filled sheet, the missing papers, the reminder. Illustrative, fictional data.
import type { CSSProperties, ReactNode } from "react";
import type { L } from "@/content/copy";
import { problem } from "@/content/copyV2";
import { T } from "../T";
import { CallRow, Phone, PhoneHead } from "../Problems";
import { BuyerFaded, Caller, CallerFaded, Updating } from "./SceneArt";
import { V2Icon, type V2IconName } from "./ui";

const lift = "shadow-[0_28px_52px_-26px_rgb(5_29_84/0.6)]";
const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const phoneBox = "pop absolute -bottom-14 right-3 w-[min(292px,86%)] max-md:left-1/2 max-md:right-auto max-md:-translate-x-1/2 md:right-6 md:[zoom:1.08]";

// the free space left of the handset; too narrow panels go without
const besidePhone = "scene-aside pop absolute bottom-0 left-3 right-[348px]";

const tool = {
  back: "M19 12H5M11 6l-6 6 6 6",
  archive: "M3 4h18v4H3zM5 8v12h14V8M12 11v6M9 14l3 3 3-3",
  bin: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  unread: "M3 6h18v12H3zM3 7l9 6 9-6",
  star: "m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  reply: "M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6",
  forward: "m15 7 5 5-5 5M20 12H10a6 6 0 0 0-6 6",
  more: "M12 5.5v.01M12 12v.01M12 18.5v.01",
  down: "m7 10 5 5 5-5",
};
function Tool({ n, className = "size-[18px]" }: { n: keyof typeof tool; className?: string }) {
  return <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={n === "more" ? 2.8 : 1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={tool[n]} /></svg>;
}

/** 1. the buyer's email, opened: the way it looks when the owner clicks it in the inbox */
function BuyerMail() {
  const action = "inline-flex items-center gap-2 rounded-full border border-[#747775] px-4 py-1.5 text-[14px] font-medium text-[#444746] sm:px-5 sm:py-2 sm:text-[15px]";
  return (
    <>
      <div className={`mail pop absolute inset-3 overflow-hidden rounded-[22px] bg-white sm:inset-5 ${lift}`} style={d(60)}>
        <div lang="en" className="flex h-full flex-col text-[#1f1f1f]">
          <div className="flex h-11 shrink-0 items-center gap-5 border-b border-[#eceff1] px-4 text-[#444746] sm:h-12 sm:px-6">
            <Tool n="back" /><Tool n="archive" /><Tool n="bin" /><Tool n="unread" /><Tool n="more" />
            <span className="ml-auto text-[13px] text-[#5e5e5e]">1 of 214</span>
          </div>

          <div className="mail-in flex min-h-0 flex-1 flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[19px] leading-snug sm:text-[22px]">
              PO-2417: will it ship on time?
              <span className="rounded-[4px] bg-[#e4e6e9] px-1.5 py-0.5 text-[12px] text-[#444746]">Inbox</span>
            </p>
            <div className="mt-3 flex items-center gap-3 sm:mt-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#7b3fa0] text-[17px] font-medium text-white">B</span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-1.5 text-[14px] leading-5 sm:text-[15px]"><b className="shrink-0 font-semibold">Buying Team</b><span className="truncate text-[13px] text-[#5e5e5e] max-sm:hidden">&lt;orders@samplebuyer.example&gt;</span></span>
                <span className="flex items-center text-[13px] leading-5 text-[#5e5e5e]">to me<Tool n="down" className="size-4" /></span>
              </span>
              <span className="flex shrink-0 items-center gap-3 self-start pt-0.5 text-[#5e5e5e]"><span className="text-[13px]">10:02 AM</span><Tool n="star" /><span className="max-sm:hidden"><Tool n="reply" /></span></span>
            </div>

            <div className="mail-body mt-4 flex flex-col gap-3 text-[14px] leading-[1.5] sm:pl-[52px] sm:text-[15px] sm:leading-[1.6]">
              <p>Dear Sir,</p>
              <p>Please share today’s production status for PO-2417 (8,000 pcs, polo shirt), due to ship this Wednesday.</p>
              <p><span className="mark font-semibold">We need this order delivered on time.</span> The store launch date cannot move. Can you confirm the full quantity before our 11:30 call?</p>
              <p className="mail-extra">Best regards,<br />Buying Team</p>
            </div>

            <div className="mail-foot mt-auto flex flex-col gap-4 pt-3 sm:pl-[52px]">
              <span className="mail-file flex w-fit items-center gap-3 rounded-[10px] border border-[#dadce0] py-2 pl-2 pr-4 text-[14px]"><i className="grid size-8 place-items-center rounded-[6px] bg-[#c5221f] text-[11px] font-semibold not-italic text-white">PDF</i><span className="leading-tight">PO-2417.pdf<span className="block text-[12px] text-[#5e5e5e]">184 KB</span></span></span>
              <span className="flex gap-2.5"><span className={action}><Tool n="reply" className="size-4" />Reply</span><span className={action}><Tool n="forward" className="size-4" />Forward</span></span>
            </div>
          </div>
        </div>
      </div>
      <div className={`pop absolute bottom-4 right-4 hidden w-[132px] overflow-hidden rounded-[20px] bg-white text-center ring-1 ring-ink/10 sm:block ${lift}`} style={d(260)}>
        <p className="bg-bad py-1.5 text-[14px] font-semibold text-white"><T k={{ bn: "শিপমেন্ট", en: "Ship date" }} /></p>
        <p className="pt-3 font-display text-[28px] leading-none"><T k={{ bn: "বুধবার", en: "Wed" }} /></p>
        <p className="pb-3 pt-2 text-[14px] text-ink-2"><T k={{ bn: "আর ২ দিন বাকি", en: "2 days left" }} /></p>
      </div>
    </>
  );
}

function Said({ who, says, tone, delay = 200 }: { who: L; says: L; tone: string; delay?: number }) {
  return (
    <div className="scene-note pop absolute inset-x-4 top-4 md:inset-x-auto md:left-7 md:top-7 md:w-[44%]" style={d(delay)}>
      <p className={`rounded-[24px] rounded-bl-[6px] bg-white px-4 py-3 text-[16px] md:p-5 md:text-[18px] font-semibold leading-snug ${lift}`}>“<T k={says} />”</p>
      <p className="mt-3 hidden items-center gap-2 pl-1 text-[16px] md:flex lg:max-xl:hidden font-medium text-ink-2"><i className={`size-2.5 rounded-full ${tone}`} /><T k={who} /></p>
    </div>
  );
}

/** 2. the first call, and the ones after it */
function Calls() {
  return (
    <>
      <Said who={{ bn: "মার্চেন্ডাইজিং", en: "Merchandising" }} says={{ bn: "প্রোডাকশন টিমের কাছ থেকে খবর নিয়ে জানাচ্ছি।", en: "Let me check with production and call you back." }} tone="bg-[#f59e0b]" delay={320} />
      <div className={`${besidePhone} top-[172px]`} style={d(420)}><CallerFaded className="size-full opacity-75" /></div>
      <Phone className={phoneBox} time={{ bn: "১০:১৮", en: "10:18" }}>
        <PhoneHead l={{ bn: "সাম্প্রতিক কল", en: "Recent calls" }} />
        <CallRow dir="out" who={{ bn: "মার্চেন্ডাইজিং", en: "Merchandising" }} sub={{ bn: "আউটগোয়িং · ৩ বার", en: "Outgoing · 3 times" }} t="10:05" />
        <CallRow dir="missed" who={{ bn: "প্রোডাকশন ফ্লোর", en: "Production floor" }} sub={{ bn: "ধরছে না", en: "No answer" }} t="10:09" />
        <CallRow dir="in" who={{ bn: "মার্চেন্ডাইজিং", en: "Merchandising" }} sub={{ bn: "“খবর নিয়ে জানাচ্ছি”", en: "“Checking, will call back”" }} t="10:14" />
        <CallRow dir="out" who={{ bn: "প্রোডাকশন ফ্লোর", en: "Production floor" }} sub={{ bn: "রিং হচ্ছে…", en: "Ringing…" }} t="10:18" />
      </Phone>
    </>
  );
}

const figure = "h-[118px] w-auto shrink-0 sm:h-[min(178px,34cqh)]";
/** A department answering: who, when, and the answer nobody wanted. */
function Speaker({ art, who, time, says, asked }: { art: ReactNode; who: L; time: L; says: L; asked?: L }) {
  return (
    <div className="scene-note pop absolute bottom-0 left-4 right-4 flex items-end gap-1 sm:left-6 sm:right-6 sm:gap-3" style={d(280)}>
      {art}
      <div className={`relative min-w-0 flex-1 rounded-[22px] rounded-bl-[6px] bg-white px-4 py-3 sm:px-5 sm:py-4 ${asked ? "mb-4 sm:mb-5 sm:max-w-[500px]" : "mb-6 sm:mb-8 sm:max-w-[360px]"} ${lift}`}>
        <p className="flex items-baseline justify-between gap-3 text-[14px]">
          <span className="font-semibold text-blue-ink"><T k={who} /></span>
          <span className="text-ink-3 max-sm:hidden"><T k={time} /></span>
        </p>
        {asked && <p className="mt-1.5 w-fit rounded-[10px] bg-[#e6f2fe] px-2.5 py-1 text-[13px] leading-snug text-ink-2 sm:text-[14px]"><T k={asked} /></p>}
        <p className={`text-[16px] font-semibold leading-snug sm:text-[19px] ${asked ? "mt-1.5" : "mt-1"}`}>“<T k={says} />”</p>
      </div>
    </div>
  );
}

/** 3. the sheet everyone is waiting for */
const cells: [string, string, string, string][] = [
  ["Line A", "2,150", "1,980", "170"],
  ["Line B", "2,000", "1,240", "760"],
  ["Line C", "1,950", "?", "#REF!"],
  ["Line D", "1,900", "", ""],
];
function Spreadsheet() {
  return (
    <>
      <div className={`pop absolute inset-x-4 top-4 overflow-hidden rounded-[20px] bg-white sm:inset-x-6 sm:top-6 ${lift}`} style={d(60)}>
        <div className="flex items-center gap-3 bg-[#15803d] px-4 py-2.5 text-white">
          <span className="grid size-6 place-items-center rounded-[6px] bg-white text-[13px] font-semibold text-good">X</span>
          <span className="truncate text-[14px] font-medium">production_report_final_v3.xlsx</span>
          <span className="ml-auto shrink-0 text-[13px] text-white/85"><T k={{ bn: "এডিট চলছে…", en: "Editing…" }} /></span>
        </div>
        <table lang="en" className="w-full border-collapse text-[14px] sm:text-[15px]">
          <thead>
            <tr className="bg-[#f3f6fa] text-ink-2">
              <th className="w-9 border-r border-[var(--hair)] py-2" />
              {["Line", "Plan", "Done", "Left"].map((h, i) => <th key={h} className={`border-r border-[var(--hair)] px-3 py-2 font-medium last:border-r-0 ${i ? "text-right" : "text-left"}`}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {cells.map((r, y) => (
              <tr key={r[0]} className="border-t border-[var(--hair)]">
                <td className="border-r border-[var(--hair)] bg-[#f3f6fa] text-center text-[13px] text-ink-3">{y + 2}</td>
                {r.map((c, x) => (
                  <td key={x} className={`h-10 border-r sm:h-[clamp(34px,9.4cqh,50px)] border-[var(--hair)] px-3 last:border-r-0 ${x ? "text-right" : "font-medium"} ${c === "#REF!" ? "bg-[#fdeee6] font-semibold text-bad" : c === "?" ? "outline-2 -outline-offset-2 outline-[#15803d]" : ""}`}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Speaker art={<Updating className="h-[92px] w-auto shrink-0 sm:h-[min(158px,31cqh,28cqw)]" />} who={{ bn: "প্রোডাকশন", en: "Production" }} time={problem.steps[2].time} asked={{ bn: "PO-2417 কত পিস হলো?", en: "How many pieces done on PO-2417?" }} says={{ bn: "Excel ফাইল আপডেট করছি। একটু পরে পাঠাচ্ছি।", en: "Updating the spreadsheet. Will send it shortly." }} />
    </>
  );
}

/** 4. the shipment folder with holes in it */
const papers: { l: string; s: L; ok: boolean }[] = [
  { l: "Packing list", s: { bn: "ড্রাফট", en: "Draft" }, ok: false },
  { l: "Commercial invoice", s: { bn: "তৈরি", en: "Ready" }, ok: true },
  { l: "Vessel booking", s: { bn: "নিশ্চিত নয়", en: "Not confirmed" }, ok: false },
  { l: "Bill of lading", s: { bn: "আসেনি", en: "Not received" }, ok: false },
];
function Papers() {
  return (
    <>
      <div className={`pop absolute inset-x-4 top-4 rounded-[22px] bg-white p-5 sm:inset-x-6 sm:top-6 sm:p-6 ${lift}`} style={d(60)}>
        <p className="flex items-center gap-3 text-[16px] font-semibold sm:text-[18px]">
          <span className="grid size-10 place-items-center rounded-[12px] bg-[#fdeee6] text-bad"><V2Icon name="ship" className="size-5" /></span>
          <T k={{ bn: "PO-2417 শিপমেন্ট ফাইল", en: "PO-2417 shipment file" }} />
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {papers.map((p) => (
            <li key={p.l} className={`flex items-center justify-between gap-3 rounded-[14px] px-4 py-2 text-[14px] sm:py-4 sm:text-[15px] ${p.ok ? "bg-[#eafaf3]" : "border border-dashed border-bad/50"}`}>
              <span className="font-medium">{p.l}</span>
              <span className={`font-semibold ${p.ok ? "text-good" : "text-bad"}`}><T k={p.s} /></span>
            </li>
          ))}
        </ul>
      </div>
      <Speaker art={<Caller className={figure} />} who={{ bn: "কমার্শিয়াল", en: "Commercial" }} time={problem.steps[3].time} says={{ bn: "শিপমেন্টের তথ্য এখনও আসেনি", en: "Shipment info isn’t in yet" }} />
    </>
  );
}

function Alert({ icon, tone, who, sub, t }: { icon: V2IconName; tone: string; who: L; sub: L; t: string }) {
  return (
    <div className="flex items-start gap-3 rounded-[18px] bg-white/90 px-3 py-2.5">
      <span className={`grid size-8 shrink-0 place-items-center rounded-[10px] ${tone}`}><V2Icon name={icon} className="size-4" /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold leading-5 text-ink"><T k={who} /></span>
        <span className="block text-[12px] leading-4 text-ink-2"><T k={sub} /></span>
      </span>
      <span className="pt-0.5 text-[11px] text-ink-3 tnum">{t}</span>
    </div>
  );
}

/** 5. the question comes back */
function Waiting() {
  return (
    <>
      <div className="scene-note pop absolute inset-x-5 top-5 md:inset-x-auto md:left-7 md:top-7 md:w-[44%]" style={d(280)}>
        <p className="font-display text-[23px] leading-[1.25] md:text-[28px] lg:max-xl:text-[23px] text-bad"><T k={problem.elapsed} /></p>
      </div>
      <div className={`${besidePhone} top-[150px]`} style={d(420)}><BuyerFaded className="size-full" /></div>
      <Phone className={phoneBox} lock time={problem.steps[4].time}>
        <Alert icon="mail" tone="bg-yellow text-ink" who={{ bn: "বায়ার · PO-2417", en: "Buyer · PO-2417" }} sub={{ bn: "Any update? The call has started.", en: "Any update? The call has started." }} t="11:30" />
        <Alert icon="phone" tone="bg-bad text-white" who={{ bn: "বায়ার · মিসড কল", en: "Buyer · missed call" }} sub={{ bn: "২ বার", en: "2 times" }} t="11:28" />
        <Alert icon="sheet" tone="bg-good text-white" who={{ bn: "প্রোডাকশন", en: "Production" }} sub={{ bn: "ফাইলটা আবার পাঠাচ্ছি", en: "Sending the file again" }} t="11:21" />
      </Phone>
    </>
  );
}

const scenes: ReactNode[] = [<BuyerMail key="1" />, <Calls key="2" />, <Spreadsheet key="3" />, <Papers key="4" />, <Waiting key="5" />];
export const sceneTone = ["bg-[#a9d6fd]", "bg-[#ffdcc2]", "bg-[#cdeedd]", "bg-[#ffd9dc]", "bg-[#dfe6f3]"];

export function Scene({ i, on }: { i: number; on: boolean }) {
  return (
    <div className={`scene absolute inset-0 overflow-hidden rounded-[32px] ${sceneTone[i]} ${on ? "is-on" : ""}`} aria-hidden={!on}>
      {scenes[i]}
    </div>
  );
}
