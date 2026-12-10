import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { reduced } from "@/lib/reduced";
import { LOGO } from "@/lib/data";

const LEFT = 38;

function Cell({ filled, zone }: { filled: boolean; zone: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const prev = useRef(zone);
  useEffect(() => {
    if (prev.current !== zone && ref.current && !reduced) {
      animate(ref.current, { scale: [zone ? 1.55 : 0.7, 1] }, { type: "spring", stiffness: 520, damping: 13 });
    }
    prev.current = zone;
  }, [zone]);
  return <i ref={ref as React.RefObject<HTMLElement & HTMLUnknownElement>} className={(filled ? "f" : "") + (zone ? " z" : "")} />;
}

export default function Alert() {
  const [thr, setThr] = useState(10);
  const [shown, setShown] = useState(reduced ? LEFT : 100);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { once: true, margin: "0px 0px -15% 0px" });

  useEffect(() => {
    if (reduced || !inView) return;
    const c = animate(100, LEFT, { duration: 2.1, ease: [0.22, 1, 0.36, 1], onUpdate: setShown });
    return () => c.stop();
  }, [inView]);

  const filled = Math.round(shown / 5), zone = Math.round(thr / 5);
  const msg = thr >= LEFT
    ? `Already below ${thr}%, so you would be warned right now. Red cells are the warning zone.`
    : `You get a warning at ${thr}% left, and a reminder before the limit resets. Red cells are the warning zone.`;
  return (
    <div ref={box}>
      <div className="top"><i className="lg" style={{ ["--src" as string]: `url(${LOGO("claude")})` }} />Claude &middot; 5-hour window</div>
      <div className="row">
        <span className="num">{reduced ? LEFT : <NumberTicker value={LEFT} startValue={100} className="text-[color:inherit] tracking-[inherit]" />}</span><span>% left</span>
      </div>
      <div className="dots" aria-hidden="true">{Array.from({ length: 20 }, (_, i) => <Cell key={i} filled={i < filled} zone={i < zone} />)}</div>
      <div className="ctl">
        <label htmlFor="thr">Alert me at <output htmlFor="thr">{thr}% left</output></label>
        <input type="range" id="thr" min={5} max={50} step={5} value={thr} onChange={(e) => setThr(+e.target.value)} aria-describedby="thrMsg" />
        <p id="thrMsg" aria-live="polite">{msg}</p>
      </div>
    </div>
  );
}
