import { BlurFade } from "@/components/ui/blur-fade";
import Magnet from "@/components/Magnet";
import { reduced } from "@/lib/reduced";

const Fade = ({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) =>
  reduced ? <div className={className}>{children}</div> : (
    <BlurFade direction="up" offset={10} duration={0.5} delay={delay} blur="3px" className={className}>{children}</BlurFade>
  );

export default function HeroText() {
  const cta = <span className="btn" aria-disabled="true">Coming soon to the App Store</span>;
  return (
    <>
      <h1>
        <span><Fade delay={0.02}><i>all your ai usage,</i></Fade></span>
        <span><Fade delay={0.08}><i>in one place.</i></Fade></span>
      </h1>
      <Fade delay={0.14}>
        <p className="lede">Claude Code, Codex, Grok Build (formerly Cursor), Grok, OpenRouter, OpenCode Go, Z.ai, and Kimi Code rate limits on your iPhone, your Home Screen, and your Lock Screen. How much is left, and exactly when it resets. <b>Stored on-device. No Token Range server.</b></p>
      </Fade>
      <Fade delay={0.2}>
        <div className="btn-row">
          {/* APP STORE LINK GOES HERE. One other copy sits in the price section at the bottom of the page; update both together.
              When Token Range is live, replace the CTA below with:
              <a class="btn" href="https://apps.apple.com/app/id6796709767">Get Token Range for iOS</a>
              App Store Connect Apple ID: 6796709767. */}
          {reduced ? cta : <Magnet padding={70} magnetStrength={5} maxOffset={9} scale={1.02}>{cta}</Magnet>}
          <a className="btn ghost" href="#limits">See it work</a>
        </div>
      </Fade>
      <Fade delay={0.26}>
        <p className="note">iOS 17+ &middot; $9.99 Lifetime Pro, one payment &middot; no subscription</p>
      </Fade>
    </>
  );
}
