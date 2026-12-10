import { useState } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import { THEMES, LOGO } from "@/lib/data";
import { reduced } from "@/lib/reduced";

const Dots = ({ n }: { n: number }) => <div className="dots">{Array.from({ length: n === 20 ? 20 : 10 }, (_, i) => <i key={i} className={i < (n === 20 ? 8 : Math.round(n / 10)) ? "f" : ""} />)}</div>;
const lg = (n: string) => ({ ["--src" as string]: `url(${LOGO(n)})` });

export default function Themes() {
  const [i, setI] = useState(0);
  const t = THEMES[i];
  const style = { ["--tbg" as string]: t.bg, ["--thero" as string]: t.hero, ["--tink" as string]: t.ink, ["--tacc" as string]: t.acc, ["--ttile" as string]: t.tile, ["--ttext" as string]: t.text };
  const key = (e: React.KeyboardEvent, idx: number) => {
    const n = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const j = (idx + n + THEMES.length) % THEMES.length;
    setI(j);
    document.getElementById("sw-" + THEMES[j].id)?.focus();
  };
  return (
    <>
      <div>
        <p className="eyebrow">Themes</p>
        <h2>multiple themes to choose from.</h2>
        <p className="lede">Find a palette that suits you, from dark terminals to light canvas. The default theme is free. Lifetime Pro unlocks the other themes.</p>
      </div>
      <div>
        <div className="swatches" role="radiogroup" aria-label="Try a theme">
          {THEMES.map((s, k) => (
            <SpotlightCard key={s.id} theme="light" intensity={0.1} borderGlow={0.35} spotlightSize={150} softness={0.9} flare={false} ambient={false}
              className={"swcard" + (k === i ? " on" : "")} style={{ padding: 0, borderRadius: 18 }}>
              <button id={"sw-" + s.id} className="sw" role="radio" aria-checked={k === i} tabIndex={k === i ? 0 : -1} type="button" onClick={() => setI(k)} onKeyDown={(e) => key(e, k)}>
                <b style={{ background: s.bg }}><i style={{ background: s.hero }} /><i style={{ background: s.sa }} /></b>
                {s.id}
              </button>
            </SpotlightCard>
          ))}
        </div>
        <div className={"tp" + (reduced ? " nt" : "")} aria-hidden="true" style={style}>
          <div className="tphead"><span><img src="assets/icon-64.png" width="20" height="20" alt="" />Token Range</span><span>Today</span></div>
          <div className="hero2">
            <div className="top"><i className="lg" style={lg("claude")} />Claude</div>
            <div className="n">38</div>
            <Dots n={20} />
          </div>
          <div className="two">
            {[["Codex", "openai", 61], ["Grok Build", "cursor", 41], ["Grok", "Grok_Logomark_Dark", 22], ["OpenRouter", "openrouter", 8]].map(([n, l, v]) => (
              <div className="t2" key={n as string}><div className="h"><i className="lg" style={lg(l as string)} />{n}</div><div className="v">{v}</div><Dots n={v as number} /></div>
            ))}
          </div>
          <p className="cap">{t.id} theme</p>
        </div>
        <p className="note" style={{ marginTop: 12 }}>Colors from the app's themes, with sample data. Tap a swatch.</p>
      </div>
    </>
  );
}
