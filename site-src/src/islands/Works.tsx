import { useState } from "react";
import LogoLoop from "@/components/LogoLoop";
import { reduced } from "@/lib/reduced";
import { LOGO } from "@/lib/data";
import { PauseIcon, PlayIcon } from "@/lib/icons";

const ITEMS: { name: string; logo: string; color?: string; small?: string }[] = [
  { name: "Claude Code", logo: "claude", color: "#D97757" },
  { name: "Codex", logo: "openai", color: "#8E7CFF" },
  { name: "Grok Build", logo: "cursor", small: "(formerly Cursor)" },
  { name: "Grok", logo: "Grok_Logomark_Dark", color: "#55575C" },
  { name: "OpenRouter", logo: "openrouter", color: "#4335C9" },
  { name: "OpenCode Go", logo: "opencode" },
  { name: "Z.ai", logo: "zdotai" },
  { name: "Kimi Code", logo: "kimi" },
];

const Chip = ({ it }: { it: (typeof ITEMS)[number] }) => (
  <span className="chip">
    <i className="lg" style={{ ["--src" as string]: `url(${LOGO(it.logo)})`, color: it.color }} />
    {it.name}{it.small && <> <small>{it.small}</small></>}
  </span>
);

export default function Works() {
  const [paused, setPaused] = useState(false);
  if (reduced) return <div className="chips">{ITEMS.map((it) => <Chip key={it.name} it={it} />)}</div>;
  return (
    <div className="loopbox">
      <LogoLoop
        logos={ITEMS.map((it) => ({ node: <Chip it={it} />, ariaLabel: it.name }))}
        speed={paused ? 0 : 38}
        gap={12}
        logoHeight={48}
        pauseOnHover
        hoverSpeed={0}
        fadeOut
        fadeOutColor="#F2F1ED"
        fadeOutWidth={0.08}
        draggable={false}
        intro={false}
        ariaLabel="Supported providers"
      />
      <button type="button" className="pausebtn" onClick={() => setPaused((p) => !p)} aria-pressed={paused} aria-label={paused ? "Play the provider scroll" : "Pause the provider scroll"}>
        {paused ? <PlayIcon /> : <PauseIcon />}<span>{paused ? "Play" : "Pause"}</span>
      </button>
    </div>
  );
}
