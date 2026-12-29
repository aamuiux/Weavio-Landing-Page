import { modules, problems, solution, type L } from "@/content/copy";
import { T } from "./T";
import { AppFrame, DashboardBody } from "./app/AppScreens";
import { Stamp } from "./Stamp";

/*
  A factory day under a changing sky.
  Scrolling moves the sun from morning to afternoon, then the month-end night.
  At each hour the card shows what the owner's phone looks like today (calls,
  chats, files that never arrive), then a wipe shows the same question answered
  in Weavio. At night the four answers fold into one screen.
*/

// pinned-progress window each moment owns, and where its wipe begins
const W: { a: number; b: number; m: number }[] = [
  { a: 0.0, b: 0.21, m: 0.08 },
  { a: 0.21, b: 0.41, m: 0.29 },
  { a: 0.41, b: 0.61, m: 0.49 },
  { a: 0.61, b: 0.81, m: 0.69 },
];

// morning haze, noon blue, the yellow of late afternoon, month-end night
const skies = [
  "linear-gradient(180deg,#fff4cc 0%,#e4f2ff 72%)",
  "linear-gradient(180deg,#5fb3fb 0%,#cfe8ff 100%)",
  "linear-gradient(180deg,#ffe27a 0%,#ffd532 55%,#ffbf3a 100%)",
  "linear-gradient(180deg,#041640 0%,#0b2b6e 100%)",
];

const asIs: L = { bn: "আজ যেমন", en: "Today" };
const withW: L = { bn: "Weavio দিয়ে", en: "With Weavio" };
const shortTime: L[] = [
  { bn: "সকাল ৯টা", en: "9 AM" },
  { bn: "দুপুর ১২টা", en: "12 PM" },
  { bn: "বিকেল ৩টা", en: "3 PM" },
  { bn: "মাসের শেষ", en: "Month end" },
];

// which module answers which moment
const answerOf = ["merchandising", "production", "commercial", "hr"].map((id) => modules.items.find((m) => m.id === id)!);

const win = (i: number) => ({
  ["--a" as string]: W[i].a - (i === 0 ? 0.2 : 0),
  ["--b" as string]: W[i].b,
});

/** `more` is where the last screen's link leads; version 2 of the page has its own section for it. */
export function Problems({ more = "#features" }: { more?: string }) {
  return (
    <section aria-labelledby="problems-title" data-sc-act="pin" data-sc-span="5" className="peak day">
      <div data-sc-stage className="flex h-[100svh] items-center overflow-hidden pt-[84px] sm:pt-[96px]">
        <div className="wrap grid w-full gap-4 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* ---- left: the sky over the factory ---- */}
          <div className="flex flex-col lg:col-span-5">
            <h2 id="problems-title" className="display text-[30px] sm:text-[44px] lg:text-[52px]">
              <T k={problems.title} />
            </h2>
            <p className="prose-w mt-3 hidden text-[17px] text-ink-2 sm:block">
              <T k={problems.lede} />
            </p>

            <div className="relative mt-4 aspect-[3/1] w-full overflow-hidden rounded-[24px] sm:mt-7 sm:aspect-[16/9] lg:max-w-[440px]" aria-hidden="true">
              {skies.map((bg, i) => (
                <div key={i} className="skylayer absolute inset-0" style={{ background: bg, ["--a" as string]: i === 0 ? -1 : W[i].a }} />
              ))}
              <div className="stars absolute inset-0">
                {[[12, 18], [22, 40], [48, 14], [62, 30], [78, 16], [88, 42], [40, 34], [70, 50]].map(([x, y], i) => (
                  <i key={i} className="absolute size-[3px] rounded-full bg-white/80" style={{ left: `${x}%`, top: `${y}%` }} />
                ))}
              </div>
              <span className="sun" />
              <span className="moon" />
              {/* the factory on the horizon: a multi-storey garment unit, its weaving shed and the shipment truck */}
              <Factory />
              {/* the hour, written on the sky */}
              {problems.moments.map((m, i) => (
                <p
                  key={i}
                  className={`moment absolute left-5 top-3 font-display text-[22px] leading-tight sm:left-6 sm:top-5 sm:text-[34px] ${i === 3 ? "text-white" : "text-ink"}`}
                  style={win(i)}
                >
                  <T k={m.time} />
                </p>
              ))}
              <p className="turn absolute left-5 top-3 max-w-[80%] font-display text-[20px] leading-tight text-white sm:left-6 sm:top-5 sm:text-[28px]">
                <T k={problems.turn} />
              </p>
            </div>

            {/* the four hours as a quiet scale under the sky */}
            <ol className="mt-4 hidden max-w-[440px] grid-cols-4 gap-1 sm:grid" aria-hidden="true">
              {shortTime.map((t, i) => (
                <li key={i} className="relative flex h-9 items-center justify-center rounded-full text-[13px] text-ink-3">
                  <T k={t} />
                  <span className="step-on absolute inset-0 grid place-items-center rounded-full bg-ink text-white" style={{ ...win(i), ["--b" as string]: i === 3 ? 1.4 : W[i].b }}>
                    <T k={t} />
                  </span>
                </li>
              ))}
            </ol>

            <div className="relative mt-5 hidden min-h-[110px] lg:block">
              <div className="moment absolute inset-0" style={{ ["--a" as string]: 0.81, ["--b" as string]: 1.4 }}>
                <p className="text-[18px] font-semibold leading-snug"><T k={problems.close1} /></p>
                <p className="prose-w mt-2 text-[16px] text-ink-2"><T k={problems.close2} /></p>
              </div>
            </div>
          </div>

          {/* ---- right: the owner's day as it is, then the same question in Weavio ---- */}
          <div className="relative h-[52svh] min-h-[380px] lg:col-span-7 lg:h-[60svh] lg:max-h-[580px]">
            {problems.moments.map((m, i) => {
              const ans = answerOf[i];
              return (
                <div key={i} className="daylayer absolute inset-0" style={{ ...win(i), ["--m" as string]: W[i].m }}>
                  {/* as it is */}
                  <article className="card absolute inset-0 isolate z-0 flex flex-col overflow-hidden !rounded-[28px] p-5 sm:p-8">
                    <Chip tone="bad" l={asIs} />
                    <h3 className="mt-3 max-w-[30ch] text-[19px] font-semibold leading-snug sm:mt-4 sm:text-[25px]"><T k={m.head} /></h3>
                    <p className="prose-w mt-2 hidden max-w-[46ch] text-[15px] text-ink-2 sm:block sm:text-[16px]"><T k={m.body} /></p>
                    <Scene i={i} />
                  </article>

                  {/* in Weavio: wipes in over the same card */}
                  <article className="answer swatch absolute inset-0 z-10 flex flex-col overflow-hidden px-5 pb-8 pt-8 text-white sm:px-8">
                    <Chip tone="good" l={withW} />
                    <h3 className="mt-4 text-[20px] font-semibold leading-snug sm:text-[26px]"><T k={ans.head} /></h3>
                    <p className="prose-w mt-2 hidden text-[15px] text-white/80 sm:block sm:text-[17px]"><T k={ans.body} /></p>
                    <div className="mt-6">
                      <Widget i={i} />
                    </div>
                    <span className="mt-auto pt-3 font-mono text-[11px] text-white/70">WV-SPEC · {ans.name.toUpperCase()}</span>
                  </article>
                </div>
              );
            })}

            {/* night: the four answers fold into one screen */}
            <div className="resolved absolute inset-0">
              <div className="swatch flex h-full flex-col justify-center px-3 py-6 sm:px-8">
                <AppFrame active="dashboard" title="Dashboard" compact actions={false}>
                  <DashboardBody dense mini />
                </AppFrame>
                <a href={more} className="mt-4 inline-flex items-center gap-2 self-start text-[15px] font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  <T k={solution.cta} />
                </a>
              </div>
              <div className="pstamp absolute -bottom-4 right-4 sm:right-8">
                <Stamp size={112} className="!text-[#a6dbff]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- the factory drawing ---------------- */
const floors = [138, 156, 174, 192];
const bays = [168, 187, 206, 225, 244, 263, 282];

function Factory() {
  return (
    <svg viewBox="0 0 440 248" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
      <path d="M0 172C90 140 170 146 250 166C320 184 380 154 440 150V248H0Z" fill="rgb(5 29 84 / 0.10)" />
      {/* chimney behind the shed */}
      <rect x="112" y="134" width="9" height="44" rx="3" fill="#34589c" />
      <rect x="110" y="132" width="13" height="5" rx="2" fill="#284a8f" />
      {/* weaving shed with a sawtooth roof */}
      <path d="M104 214V178L122 167V178L140 167V178L160 167V214Z" fill="#34589c" strokeLinejoin="round" stroke="#34589c" strokeWidth="2" />
      {[112, 128, 144].map((x) => <rect key={x} x={x} y="188" width="10" height="8" rx="2" fill="#a9d6fc" />)}
      {/* main building: four production floors */}
      <rect x="160" y="128" width="140" height="86" rx="5" fill="#284a8f" />
      <rect x="160" y="128" width="140" height="5" rx="2" fill="#1d3a7a" />
      {floors.map((y) => bays.map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="12" height="9" rx="2" fill="#a9d6fc" />))}
      {/* at night the floors stay lit */}
      <g className="lit">
        {floors.map((y) => bays.map((x, i) => ((i + y) % 3 ? <rect key={`l${x}-${y}`} x={x} y={y} width="12" height="9" rx="2" fill="#ffd532" /> : null)))}
        {[112, 128, 144].map((x) => <rect key={`s${x}`} x={x} y="188" width="10" height="8" rx="2" fill="#ffd532" />)}
      </g>
      {/* water tank on the roof */}
      <rect x="280" y="114" width="13" height="14" rx="3" fill="#1d3a7a" />
      {/* gate */}
      <rect x="219" y="200" width="22" height="14" rx="2" fill="#1d3a7a" />
      {/* the shipment truck */}
      <rect x="318" y="189" width="50" height="19" rx="3" fill="#0393fb" />
      <path d="M368 195h12l7 6v7h-19z" fill="#e6f2fe" />
      <rect x="371" y="197" width="8" height="5" rx="1" fill="#284a8f" />
      {[330, 356, 380].map((x) => <circle key={x} cx={x} cy="210" r="4.5" fill="#051d54" />)}
      <path d="M0 214C120 206 300 206 440 212V248H0Z" fill="rgb(5 29 84 / 0.18)" />
    </svg>
  );
}

/* ---------------- the scenes: what the owner's day actually looks like ---------------- */

const phonePos = "absolute -bottom-12 right-4 w-[min(296px,80%)] sm:right-10";

function Scene({ i }: { i: number }) {
  // the phone rises from the bottom right; a second object sits to its left on wider cards
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] sm:h-[56%]">
      {i === 0 && (
        <>
          <Mail className="absolute bottom-10 left-8 hidden w-[42%] -rotate-2 md:block" />
          <Phone className={phonePos}>
            <PhoneHead l={{ bn: "সাম্প্রতিক কল", en: "Recent calls" }} />
            <CallRow dir="out" who={{ bn: "রাকিব · মার্চেন্ডাইজিং", en: "Rakib · Merchandising" }} sub={{ bn: "আউটগোয়িং · ৩ বার", en: "Outgoing · 3 times" }} t="9:05" />
            <CallRow dir="missed" who={{ bn: "প্রোডাকশন ফ্লোর", en: "Production floor" }} sub={{ bn: "ধরছে না", en: "No answer" }} t="9:07" />
            <CallRow dir="in" who={{ bn: "রাকিব · মার্চেন্ডাইজিং", en: "Rakib · Merchandising" }} sub={{ bn: "“প্রোডাকশন থেকে জেনে জানাচ্ছি”", en: "“Checking with production”" }} t="9:18" />
          </Phone>
        </>
      )}
      {i === 1 && (
        <>
          <FileCard name="production_report_final_v3.xlsx" pct={34} className="absolute bottom-14 left-8 hidden w-[40%] rotate-[-2deg] md:block" />
          <Phone className={phonePos}>
            <PhoneHead l={{ bn: "IE টিম · প্রোডাকশন", en: "IE team · Production" }} chat />
            <div className="flex flex-col gap-2 px-3 pb-3 pt-2">
              <Bubble me l={{ bn: "আজকের টার্গেটের আপডেট কই?", en: "Where is today’s target update?" }} t="11:40" />
              <Bubble l={{ bn: "রিপোর্ট বানাচ্ছি, স্যার", en: "Making the report, sir" }} t="11:42" />
              <Bubble me l={{ bn: "১২টা বেজে গেল…", en: "It’s already 12…" }} t="12:00" />
              <Bubble l={{ bn: "আর ১০ মিনিট, স্যার", en: "Ten more minutes, sir" }} t="12:01" />
            </div>
          </Phone>
        </>
      )}
      {i === 2 && (
        <>
          <ShipDate className="absolute bottom-12 left-10 hidden w-[30%] rotate-[-3deg] md:block" />
          <Phone className={phonePos} lock>
            <Notif tone="bg-[#0393fb]" who={{ bn: "কমার্শিয়াল · ৩টি নতুন মেসেজ", en: "Commercial · 3 new messages" }} sub={{ bn: "BL কপি এখনও আসেনি", en: "BL copy still not in" }} t="2:58" />
            <Notif tone="bg-bad" who={{ bn: "ফিনিশিং · মিসড কল (২)", en: "Finishing · 2 missed calls" }} sub={{ bn: "সুপারভাইজার, ফ্লোর ৩", en: "Supervisor, floor 3" }} t="2:51" />
            <Notif tone="bg-good" who={{ bn: "packing_list_draft.xlsx", en: "packing_list_draft.xlsx" }} sub={{ bn: "ড্রাফট · আবার মেলাতে হবে", en: "Draft · needs checking again" }} t="2:40" />
          </Phone>
        </>
      )}
      {i === 3 && <Sheet className="absolute -bottom-6 left-5 right-5 sm:left-8 sm:right-8" />}
    </div>
  );
}

const lift = "shadow-[0_24px_48px_-24px_rgb(5_29_84/0.55)]";

export function Phone({ children, className = "", lock = false, time }: { children: React.ReactNode; className?: string; lock?: boolean; time?: L }) {
  return (
    <div className={`${className} ${lift} rounded-[40px] bg-ink p-[7px]`}>
      <div className={`overflow-hidden rounded-[34px] ${lock ? "bg-gradient-to-b from-[#0b2b6e] to-[#0393fb]" : "bg-[#f4f6fa]"}`}>
        <div className={`flex h-9 items-center justify-between px-6 text-[11px] font-semibold tnum ${lock ? "text-white" : "text-ink"}`}>
          <span>{time ? <T k={time} /> : lock ? "3:00" : "9:41"}</span>
          <span className="h-[18px] w-[72px] rounded-full bg-ink" />
          <span className="flex items-end gap-[2px]">
            {[5, 7, 9, 11].map((h) => <i key={h} className="w-[3px] rounded-full bg-current" style={{ height: h }} />)}
          </span>
        </div>
        {lock && (
          <p className="pb-3 pt-1 text-center font-display text-[44px] leading-none text-white tnum">
            <T k={time ?? { bn: "৩:০০", en: "3:00" }} />
          </p>
        )}
        <div className={lock ? "flex flex-col gap-2 px-2.5 pb-16" : "pb-16"}>{children}</div>
      </div>
    </div>
  );
}

export function PhoneHead({ l, chat = false }: { l: L; chat?: boolean }) {
  return (
    <div className="flex items-center gap-2 border-b border-[var(--hair)] px-4 pb-2.5 pt-1">
      {chat && <span className="grid size-7 place-items-center rounded-full bg-[#0393fb] text-[11px] font-semibold text-white">IE</span>}
      <span className="text-[14px] font-semibold text-ink"><T k={l} /></span>
    </div>
  );
}

const callIcon = {
  out: "M7 17 17 7M8 7h9v9",
  in: "M17 7 7 17M16 17H7V8",
  missed: "M18 6 6 18M6 6l12 12",
};

export function CallRow({ dir, who, sub, t }: { dir: "out" | "in" | "missed"; who: L; sub: L; t: string }) {
  const tone = dir === "missed" ? "bg-[#fdeee6] text-bad" : dir === "in" ? "bg-[#e3f5ea] text-good" : "bg-[#e6f2fe] text-blue-ink";
  return (
    <div className="flex items-center gap-3 border-b border-[var(--hair)] px-4 py-2.5">
      <span className={`grid size-9 shrink-0 place-items-center rounded-full ${tone}`}>
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={callIcon[dir]} />
        </svg>
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-[14px] font-semibold leading-5 ${dir === "missed" ? "text-bad" : "text-ink"}`}><T k={who} /></span>
        <span className="block truncate text-[12px] leading-4 text-ink-3"><T k={sub} /></span>
      </span>
      <span className="text-[11px] text-ink-3 tnum">{t}</span>
    </div>
  );
}

export function Bubble({ l, t, me = false }: { l: L; t: string; me?: boolean }) {
  return (
    <div className={`max-w-[82%] rounded-[18px] px-3 py-2 ${me ? "self-end rounded-br-[6px] bg-ink text-white" : "self-start rounded-bl-[6px] bg-white text-ink shadow-[0_1px_0_rgb(5_29_84/0.06)]"}`}>
      <p className="text-[13px] leading-[18px]"><T k={l} /></p>
      <p className={`text-right text-[11px] leading-3 tnum ${me ? "text-white/60" : "text-ink-3"}`}>{t}</p>
    </div>
  );
}

export function Notif({ tone, who, sub, t }: { tone: string; who: L; sub: L; t: string }) {
  return (
    <div className="flex items-center gap-3 rounded-[18px] bg-white/90 px-3 py-2.5 backdrop-blur">
      <span className={`size-8 shrink-0 rounded-[10px] ${tone}`} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-semibold leading-5 text-ink"><T k={who} /></span>
        <span className="block truncate text-[12px] leading-4 text-ink-2"><T k={sub} /></span>
      </span>
      <span className="self-start pt-0.5 text-[11px] text-ink-3 tnum">{t}</span>
    </div>
  );
}

function Mail({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} ${lift} rounded-[20px] border border-[var(--hair)] bg-white p-4`}>
      <div className="flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-full bg-yellow text-[11px] font-semibold text-ink">BY</span>
        <span className="min-w-0">
          <span className="block truncate text-[13px] font-semibold text-ink">Buyer · PO UK-088</span>
          <span className="block text-[11px] text-ink-3">8:56 AM</span>
        </span>
      </div>
      <p className="mt-3 text-[13px] font-semibold text-ink">Status update please</p>
      <p className="mt-1 text-[12px] leading-[18px] text-ink-2">Hi, could you share today’s production status for PO UK-088? We need it before our 11 AM call.</p>
    </div>
  );
}

function FileCard({ name, pct, className = "" }: { name: string; pct: number; className?: string }) {
  return (
    <div className={`${className} ${lift} rounded-[20px] border border-[var(--hair)] bg-white p-4`}>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#e3f5ea] font-mono text-[11px] font-semibold text-good">XLS</span>
        <span className="min-w-0">
          <span className="block truncate font-mono text-[12px] text-ink">{name}</span>
          <span className="block text-[12px] text-ink-3"><T k={{ bn: "পাঠানো হচ্ছে…", en: "Sending…" }} /></span>
        </span>
      </div>
      <span className="mt-3 block h-1.5 rounded-full bg-[#e8edf4]"><span className="block h-full rounded-full bg-good" style={{ width: `${pct}%` }} /></span>
    </div>
  );
}

function ShipDate({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} ${lift} overflow-hidden rounded-[20px] bg-white text-center`}>
      <p className="bg-bad py-1.5 text-[12px] font-semibold text-white"><T k={{ bn: "শিপমেন্ট", en: "Shipment" }} /></p>
      <p className="pt-3 font-display text-[44px] leading-none text-ink"><T k={{ bn: "বুধবার", en: "Wed" }} /></p>
      <p className="pb-3 pt-1 text-[12px] text-ink-3"><T k={{ bn: "আর ২ দিন বাকি", en: "2 days left" }} /></p>
    </div>
  );
}

const sheetRows: [string, string, string, string, boolean][] = [
  ["1021", "Rahima Akter", "26", "38", false],
  ["1022", "Kamal Hossain", "25", "41", false],
  ["1023", "Nasrin Sultana", "26 / 24", "52 / 46", true],
  ["1024", "Shirin Begum", "24", "29", false],
];

function Sheet({ className = "" }: { className?: string }) {
  return (
    <div className={`${className} ${lift} rounded-[20px] border border-[var(--hair)] bg-white`}>
      <div className="flex items-center gap-2 border-b border-[var(--hair)] px-4 py-2.5">
        <span className="grid size-6 place-items-center rounded-[6px] bg-[#e3f5ea] font-mono text-[11px] font-semibold text-good">X</span>
        <span className="font-mono text-[12px] text-ink">attendance_nov.xlsx</span>
        <span className="ml-2 hidden rounded-full bg-[#f3f6fa] px-2 py-0.5 font-mono text-[11px] text-ink-3 sm:inline">OT_sheet_floor2.xlsx</span>
      </div>
      <table className="w-full text-left text-[12px]">
        <thead>
          <tr className="bg-[#f7f9fc] text-[11px] text-ink-3">
            <th className="px-4 py-2 font-medium">ID</th>
            <th className="px-2 py-2 font-medium"><T k={{ bn: "নাম", en: "Name" }} /></th>
            <th className="px-2 py-2 text-right font-medium"><T k={{ bn: "হাজিরা", en: "Days" }} /></th>
            <th className="px-4 py-2 text-right font-medium">OT</th>
          </tr>
        </thead>
        <tbody>
          {sheetRows.map((r) => (
            <tr key={r[0]} className={`border-t border-[var(--hair)] ${r[4] ? "bg-[#fdeee6]" : ""}`}>
              <td className="px-4 py-2 font-mono text-[11px] text-ink-3">{r[0]}</td>
              <td className="px-2 py-2 text-ink">{r[1]}</td>
              <td className={`px-2 py-2 text-right tnum ${r[4] ? "font-semibold text-bad" : ""}`}>{r[2]}</td>
              <td className={`px-4 py-2 text-right tnum ${r[4] ? "font-semibold text-bad" : ""}`}>{r[3]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="absolute -top-9 right-6 rotate-[4deg] rounded-[14px] bg-yellow px-4 py-3 shadow-[0_14px_24px_-14px_rgb(5_29_84/0.6)]">
        <p className="font-display text-[18px] leading-tight text-ink"><T k={{ bn: "হিসাব মিলছে না", en: "Numbers don’t match" }} /></p>
        <p className="text-[11px] text-ink-2"><T k={{ bn: "৩ ঘণ্টা ধরে খুঁজছি", en: "Three hours and counting" }} /></p>
      </div>
    </div>
  );
}

/* ---------------- pieces ---------------- */

function Chip({ tone, l }: { tone: "bad" | "good"; l: L }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[13px] font-medium ${
        tone === "bad" ? "bg-[#fdeee6] text-[#9a3412]" : "bg-white/15 text-white"
      }`}
    >
      <i className={`size-[7px] rounded-full ${tone === "bad" ? "bg-bad" : "bg-[#4ade80]"}`} />
      <T k={l} />
    </span>
  );
}

function Widget({ i }: { i: number }) {
  const frame = "app p-4";
  if (i === 0)
    return (
      <div className={frame}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="text-[13px] font-semibold">UK-088 · Hoodie fleece</span>
          <span className="text-[11px] text-ink-3">6,200 pcs · Ship Thu</span>
        </div>
        <ul className="mt-3 grid grid-cols-4 gap-2">
          {([["Cutting", 100], ["Knitting", 100], ["Linking", 64], ["Finishing", 0]] as const).map(([s, v]) => (
            <li key={s} className="flex flex-col gap-1">
              <span className="text-[11px] text-ink-3">{s}</span>
              <span className="h-1.5 rounded-full bg-[#e8edf4]"><span className="block h-full rounded-full bg-blue" style={{ width: `${v}%` }} /></span>
              <span className="text-[11px] tnum">{v}%</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] text-bad">620 behind plan · Linking line 3</p>
      </div>
    );
  if (i === 1)
    return (
      <div className={frame}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="text-[13px] font-semibold">Today · 12 PM</span>
          <span className="text-[11px] text-ink-3 tnum">4,412 / 4,200 · 105%</span>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {([["Line 01", 1102, 1050], ["Line 02", 1180, 1050], ["Line 03", 905, 1050], ["Line 04", 1225, 1050]] as const).map(([l, a, t]) => (
            <li key={l} className="grid grid-cols-[56px_1fr_48px] items-center gap-3">
              <span className="text-[11px]">{l}</span>
              <span className="relative h-2 rounded-full bg-[#e8edf4]">
                <span className={`absolute inset-y-0 left-0 rounded-full ${a < t ? "bg-bad" : "bg-blue"}`} style={{ width: `${Math.min(100, (a / 1250) * 100)}%` }} />
                <span className="absolute inset-y-[-3px] w-px bg-ink" style={{ left: `${(t / 1250) * 100}%` }} />
              </span>
              <span className="text-right text-[11px] tnum">{a.toLocaleString("en")}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  if (i === 2)
    return (
      <div className={frame}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="text-[13px] font-semibold">Shipment · Polo piqué</span>
          <span className="text-[11px] text-ink-3">LC-0921/24 · Ship Wed</span>
        </div>
        <ul className="mt-3 grid gap-x-4 gap-y-2 text-[12px] sm:grid-cols-2">
          {([["Production", "8,500 / 8,500", true], ["Packing list", "Ready", true], ["Commercial invoice", "Ready", true], ["Bill of lading", "Waiting", false]] as const).map(([k, v, ok]) => (
            <li key={k} className="flex items-center justify-between gap-2 border-b border-[var(--hair)] pb-1.5">
              <span className="flex items-center gap-2">
                <i className={`size-[7px] rounded-full ${ok ? "bg-good" : "bg-bad"}`} />
                {k}
              </span>
              <span className="text-ink-3 tnum">{v}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  return (
    <div className={frame}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-[13px] font-semibold">Payroll · November</span>
        <span className="text-[11px] text-good">Ready to approve</span>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {[["Attendance", "1,093 staff"], ["Overtime", "7,585 h"], ["Salary sheet", "3 to check"]].map(([k, v]) => (
          <li key={k} className="rounded-lg border border-[var(--hair)] p-2">
            <span className="block text-[11px] text-ink-3">{k}</span>
            <span className="text-[13px] font-semibold tnum">{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
