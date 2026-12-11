import { useState } from "react";
import { motion, LayoutGroup } from "motion/react";
import { Iphone } from "@/components/ui/iphone";
import TiltedCard from "@/components/TiltedCard";
import { reduced } from "@/lib/reduced";

const W = [
  { id: "single", name: "Single limit", size: "small", desc: "Claude's Fable allowance and its reset time.", src: "assets/widget-single-2x.webp", alt: "Small Single Limit widget showing Claude's Fable allowance and its reset time, with sample data", wide: false },
  { id: "arches", name: "Arches", size: "small", desc: "Five providers as ring gauges.", src: "assets/widget-arches-2x.webp", alt: "Small Arches widget showing five providers as ring gauges, with sample data", wide: false },
  { id: "bars", name: "Bars", size: "medium", desc: "Five providers as cell meters.", src: "assets/widget-bars-2x.webp", alt: "Medium Bars widget showing five providers as cell meters, with sample data", wide: true },
];
const APPS = [["claude","#D97757"],["openai","#8E7CFF"],["Grok_Logomark_Dark","#141414"],["openrouter","#4335C9"]];
const spring = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 240, damping: 30 };

export default function Widgets() {
  const [i, setI] = useState(0);
  const w = W[i];
  const key = (e: React.KeyboardEvent, idx: number) => {
    const n = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const j = (idx + n + W.length) % W.length;
    setI(j);
    (e.currentTarget.parentElement?.children[j] as HTMLElement)?.focus();
  };
  return (
    <>
      <div>
        <p className="eyebrow">Widgets</p>
        <h2>view your limits side by side.</h2>
        <p className="lede">On your Home Screen, without opening the app. Pick the size that fits.</p>
        <LayoutGroup id="wtabs">
          <div className="tabs" role="tablist" aria-label="Widget style">
            {W.map((t, k) => (
              <button key={t.id} className="tab" role="tab" aria-selected={k === i} tabIndex={k === i ? 0 : -1} type="button" onClick={() => setI(k)} onKeyDown={(e) => key(e, k)}>
                {k === i && <motion.span layoutId="tabpill" className="tabpill" transition={spring} />}
                <strong>{t.name} <em>{t.size}</em></strong>
                <span>{t.desc}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
      </div>
      <div className="phonecol">
        <div className="iph">
          <div className="homescreen" aria-hidden="true">
            <div className="statusbar"><b>9:41</b><i /></div>
            <LayoutGroup id="home">
              <div className="hgrid">
                <motion.div layout transition={spring} className={"wslot " + (w.wide ? "wide" : "sq")}>
                  <TiltedCard
                    imageSrc={w.src}
                    altText=""
                    containerHeight="100%"
                    containerWidth="100%"
                    imageHeight="100%"
                    imageWidth="100%"
                    radius="22%"
                    rotateAmplitude={9}
                    scaleOnHover={1.04}
                    glare={0}
                    shadow={0.12}
                    intro={false}
                    showTooltip={false}
                  />
                </motion.div>
                <div className="arow">
                {APPS.map(([n, c]) => (
                  <motion.span key={n} layout transition={spring} className="app"><i><b style={{ background: c, ["--src" as string]: `url(/assets/logos/${n}.svg)` }} /></i></motion.span>
                ))}
                </div>
              </div>
            </LayoutGroup>
          </div>
          <Iphone className="pointer-events-none" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" />
        </div>
        <p className="sr" aria-live="polite">{w.alt}</p>
        <p className="note" style={{ marginTop: 12, textAlign: "center" }}>Widgets shown with sample data.</p>
      </div>
    </>
  );
}
