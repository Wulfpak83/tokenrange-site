import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Counter from "@/components/Counter";
import { NumberTicker } from "@/components/ui/number-ticker";
import { reduced } from "@/lib/reduced";
import { LOGO, MINI } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

/* Scroll progress 0..1 to a meter value. Drain, red tail, reset wave, hold. */
function scrub(p: number): { v: number; refill: boolean } {
  if (p < 0.06) return { v: 100, refill: false };
  if (p < 0.66) return { v: 100 * (1 - (p - 0.06) / 0.6), refill: false };
  if (p < 0.74) return { v: 0, refill: false };
  if (p < 0.92) { const t = (p - 0.74) / 0.18; return { v: 100 * (1 - Math.pow(1 - t, 3)), refill: true }; }
  return { v: 100, refill: false };
}

const fmt = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = Math.floor(s % 60);
  return `resets in ${h}h ${m}m ${x < 10 ? "0" : ""}${x}s`;
};

export default function HeroCard({ root }: { root: HTMLElement }) {
  const [st, setSt] = useState({ v: 38, refill: false, secs: 2472, fresh: false });
  const tipRef = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (reduced) return;
    let mode: "auto" | "scrub" = "auto";
    let raf = 0;
    const t0 = performance.now();
    const DRAIN0 = 900, DRAIN = 4000, HOLD = 300, WAVE = 900;
    const tick = (now: number) => {
      if (mode !== "auto") return;
      const t = now - t0;
      let v = 38, refill = false;
      if (t < DRAIN0) v = 38;
      else if (t < DRAIN0 + DRAIN) v = 38 * (1 - (t - DRAIN0) / DRAIN);
      else if (t < DRAIN0 + DRAIN + HOLD) v = 0;
      else if (t < DRAIN0 + DRAIN + HOLD + WAVE) { const p = (t - DRAIN0 - DRAIN - HOLD) / WAVE; v = 100 * (1 - Math.pow(1 - p, 3)); refill = true; }
      else v = 100;
      const done = t > DRAIN0 + DRAIN + HOLD + WAVE;
      const secs = done ? 18000 : refill ? 18000 : Math.max(0, 2472 - Math.floor(t / 1000));
      setSt({ v, refill, secs, fresh: done || refill });
      setTip(t > 2200 && t < 4400);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const heroEl = root.closest<HTMLElement>(".hero");
    const mm = gsap.matchMedia();
    const make = (pinEl: HTMLElement, start: string) => ScrollTrigger.create({
      trigger: pinEl,
      start,
      end: () => "+=" + Math.round(window.innerHeight * 0.95),
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (self.progress > 0 && mode === "auto") { mode = "scrub"; cancelAnimationFrame(raf); setTip(false); }
        if (mode !== "scrub") return;
        const { v, refill } = scrub(self.progress);
        setSt({ v, refill, secs: Math.round(v * 180), fresh: self.progress > 0.74 });
      },
      onLeaveBack: () => { if (mode === "scrub") setSt({ v: 100, refill: false, secs: 18000, fresh: true }); },
    });
    mm.add("(min-width: 901px)", () => { if (heroEl) { const st = make(heroEl, "top 24px"); return () => st.kill(); } });
    mm.add("(max-width: 900px)", () => { const st = make(root, "center center"); return () => st.kill(); });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => { cancelAnimationFrame(raf); mm.revert(); window.removeEventListener("load", refresh); };
  }, [root]);

  const { v, refill, secs, fresh } = st;
  const filled = refill ? Math.ceil(v / 5) : Math.round(v / 5);
  const red = !refill && v <= 10 && v >= 0 && !(v === 100);
  const cells = Array.from({ length: 20 }, (_, i) => {
    const on = i < filled;
    let c = on ? (red ? "r" : "f") : "";
    if (refill && i === filled - 1 && v < 99) c += " w";
    return c;
  });

  return (
    <>
      <p className="sr">Sample data: Claude has 38 percent left and resets in 41 minutes. Codex 61, Grok Build 41, Grok 22, OpenRouter 8 percent left.</p>
      <div aria-hidden="true">
        <div className="hc" id="hc">
          <div className="hh"><i className="lg" style={{ ["--src" as string]: `url(${LOGO("claude")})` }} />Claude</div>
          <div className="sub">MAX &middot; 5-HOUR WINDOW &middot; LIVE</div>
          <div className="bigrow">
            <div className="bn"><Counter value={Math.round(v)} fontSize="inherit" fontWeight={200} intro={false} duration={0.32} motionBlur={false} /></div>
            <div><div className="bl1">% left</div><div className="bl2">{fresh ? "new window, resets 2:41p" : fmt(secs)}</div></div>
          </div>
          <div className="cellwrap">
            <div ref={tipRef} className={"tip" + (tip ? " on" : "")}><span>fri 2:00p &middot; 40% left</span></div>
            <div className="cells">{cells.map((c, i) => <i key={i} className={c} />)}</div>
          </div>
        </div>
        <div className="mini">
          {MINI.map((m, k) => (
            <div className="mt" key={m.name}>
              <div className="h"><i className="lg" style={{ ["--src" as string]: `url(${LOGO(m.logo)})`, color: m.color }} />{m.name}</div>
              <div className="v">{reduced ? m.v : <NumberTicker value={m.v} delay={0.5 + k * 0.12} className="text-[color:inherit] tracking-[inherit]" />}</div>
              <div className="c">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < Math.round(m.v / 10) ? "f" : ""} />)}</div>
            </div>
          ))}
        </div>
      </div>
      <p className="note">Sample data. Numbers are percent left.</p>
    </>
  );
}
