import { useState } from "react";
import { motion } from "motion/react";
import { ChevronIcon } from "@/lib/icons";
import { reduced } from "@/lib/reduced";

const QA = [
  ["How do I check my Claude Code rate limit on iPhone?", "Install Token Range and sign in to Claude once. Your session and weekly limits appear in the app, on Home Screen widgets, and on the Lock Screen, with reset countdowns."],
  ["Does Token Range see my credentials or usage data?", "No. Credentials live in your device Keychain and are sent only to the provider you connected, over HTTPS. There is no Token Range server, no analytics, and no account to create."],
  ["Which AI coding tools are supported?", "Claude Code, Codex, Grok Build (formerly Cursor), Grok, OpenRouter, OpenCode Go, Z.ai, and Kimi Code at launch, with more tools on the way."],
  ["How much does it cost?", "Lifetime Pro is $9.99 (US price), one payment, and unlocks all Token Range features. Future updates and new features are included. No subscription or recurring fees."],
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      {QA.map(([q, a], i) => {
        const on = open === i;
        return (
          <div className="qa" key={q}>
            <h3><button type="button" className="qbtn" aria-expanded={on} aria-controls={`qa${i}`} onClick={() => setOpen(on ? null : i)}>
              {q}
              <motion.span className="chev" animate={{ rotate: on ? 180 : 0 }} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 26 }}><ChevronIcon /></motion.span>
            </button></h3>
            <motion.div id={`qa${i}`} role="region" aria-hidden={!on} initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
              transition={reduced ? { duration: 0 } : { height: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: 0.25 } }} style={{ overflow: "hidden" }}>
              <p>{a}</p>
            </motion.div>
          </div>
        );
      })}
    </>
  );
}
