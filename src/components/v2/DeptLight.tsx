"use client";

import { useEffect, useRef, type ReactNode } from "react";

/* A short run of light that goes round the first card, crosses to the second, then the third, and starts
   again. It is one path through all the cards, measured from the page, so the crossings are real. The card
   it is on is raised by a shadow, which sits behind the list and only fades, so nothing repaints. */

const SPEED = 520; // px per second
const REST = 700; // ms of quiet before it sets off again
const TAIL = [
  { len: 190, opacity: 0.22, width: 2 },
  { len: 120, opacity: 0.45, width: 2.25 },
  { len: 56, opacity: 1, width: 2.5 },
];
const R = 17; // the cards' radius, less the stroke's inset

type Box = { x: number; y: number; w: number; h: number };

const arc = (x: number, y: number) => `A${R} ${R} 0 0 1 ${x} ${y}`;

/** Clockwise pieces of a card's edge. Side by side the light crosses along the top edge; stacked, from bottom to top. */
function pieces({ x, y, w, h }: Box, row: boolean) {
  const [r, b] = [x + w, y + h];
  if (row) {
    const over = `H${r - R}`; // along the top, then straight on to the next card's top
    const under = `${arc(r, y + R)}V${b - R}${arc(r - R, b)}H${x + R}${arc(x, b - R)}V${y + R}${arc(x + R, y)}`; // the rest of the way round
    return { over, under, enter: `${x + R} ${y}`, leave: `${r - R} ${y}` };
  }
  const c = x + w / 2;
  const over = `H${r - R}${arc(r, y + R)}V${b - R}${arc(r - R, b)}H${c}`;
  const under = `H${x + R}${arc(x, b - R)}V${y + R}${arc(x + R, y)}H${c}`;
  return { over, under, enter: `${c} ${y}`, leave: `${c} ${b}` };
}

export function DeptLight({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const list = root?.querySelector("ul");
    if (!root || !list || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = [...list.children] as HTMLElement[];
    const tails = [...root.querySelectorAll<SVGPathElement>("[data-tail]")];
    const route = tails[0];
    const marks = [...root.querySelectorAll<SVGRectElement>("[data-mark]")];
    const shadows = [...root.querySelectorAll<HTMLElement>("[data-shadow]")];
    let running: Animation[] = [];
    let visible = false;
    let timer = 0;

    const stop = () => {
      running.forEach((a) => a.cancel());
      running = [];
      tails.forEach((path) => path.style.removeProperty("stroke-dasharray"));
    };

    const start = () => {
      stop();
      const boxes = cards.map((el) => ({ x: el.offsetLeft + 1, y: el.offsetTop + 1, w: el.offsetWidth - 2, h: el.offsetHeight - 2 }));
      if (!boxes[0]?.w) return;
      const row = boxes[1].y === boxes[0].y;

      // where along the route each card's turn begins and ends
      let d = "";
      const turns: [number, number][] = [];
      const lengthOf = (path: string) => {
        route.setAttribute("d", path);
        return route.getTotalLength();
      };
      boxes.forEach((box, i) => {
        const p = pieces(box, row);
        d += i === 0 ? `M${p.leave}${p.under}${p.over}` : `L${p.enter}`;
        const from = i === 0 ? 0 : lengthOf(d);
        if (i > 0) d += `${p.over}${p.under}${i < boxes.length - 1 ? p.over : ""}`;
        turns.push([from, lengthOf(d)]);
      });

      const total = turns[turns.length - 1][1];
      const travel = total + TAIL[0].len;
      const move = (travel / SPEED) * 1000;
      const duration = move + REST;
      const at = (px: number) => Math.min(1, ((px / SPEED) * 1000) / duration);

      tails.forEach((path, i) => {
        const { len } = TAIL[i];
        path.setAttribute("d", d);
        path.style.strokeDasharray = `${len} ${travel + len}`;
        running.push(path.animate(
          [{ strokeDashoffset: len, offset: 0 }, { strokeDashoffset: len - travel, offset: move / duration }, { strokeDashoffset: len - travel, offset: 1 }],
          { duration, iterations: Infinity },
        ));
      });
      marks.forEach((mark, i) => {
        const { x, y, w, h } = boxes[i];
        Object.entries({ x, y, width: w, height: h }).forEach(([k, v]) => mark.setAttribute(k, String(v)));
        const [from, to] = turns[i];
        Object.entries({ left: x, top: y, width: w, height: h }).forEach(([k, v]) => shadows[i].style.setProperty(k, `${v}px`));
        [mark, shadows[i]].forEach((el) => running.push(el.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 0, offset: at(from) },
            { opacity: 1, offset: at(from + 220) },
            { opacity: 1, offset: at(to) },
            { opacity: 0, offset: at(to + TAIL[0].len) },
            { opacity: 0, offset: 1 },
          ],
          { duration, iterations: Infinity },
        )));
      });
      if (!visible) running.forEach((a) => a.pause());
    };

    // a card opening or a resize moves the edges: hide, then set off again once they settle
    const ro = new ResizeObserver(() => {
      stop();
      clearTimeout(timer);
      timer = window.setTimeout(start, 160);
    });
    cards.forEach((el) => ro.observe(el));
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      running.forEach((a) => (visible ? a.play() : a.pause()));
    }, { threshold: 0.15 });
    io.observe(list);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <div ref={ref} className="relative mt-6 lg:col-span-2">
      {[0, 1, 2].map((i) => (
        <div key={i} data-shadow aria-hidden="true" className="pointer-events-none absolute rounded-[18px] opacity-0 shadow-[0_14px_26px_-10px_rgb(5_29_84/0.42),0_3px_8px_rgb(5_29_84/0.1)]" />
      ))}
      <div className="relative">{children}</div>
      <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" aria-hidden="true">
        {[0, 1, 2].map((i) => <rect key={i} data-mark rx={R} stroke="#8cc8fb" strokeWidth="1.5" opacity="0" />)}
        {/* a zero-length dash: nothing shows until the animation sets off */}
        {TAIL.map((t) => <path key={t.len} data-tail stroke="#0393fb" strokeWidth={t.width} strokeLinecap="butt" opacity={t.opacity} strokeDasharray="0 1" />)}
      </svg>
    </div>
  );
}
