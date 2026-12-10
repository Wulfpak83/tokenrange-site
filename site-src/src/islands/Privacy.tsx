import { useRef } from "react";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { reduced } from "@/lib/reduced";
import { LockIcon, ShieldIcon, ServerIcon } from "@/lib/icons";

export default function Privacy() {
  const wrap = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLSpanElement>(null);
  const b = useRef<HTMLSpanElement>(null);
  return (
    <div className="beamwrap" ref={wrap}>
      <div className="path">
        <div className="node"><span className="box" ref={a}><LockIcon /></span><span>Your phone<small>Keychain</small></span></div>
        <div className="gap" />
        <div className="node"><span className="box" ref={b}><ShieldIcon /></span><span>The provider<small>HTTPS only</small></span></div>
      </div>
      {reduced
        ? <div className="staticbeam" aria-hidden="true" />
        : <AnimatedBeam containerRef={wrap} fromRef={a} toRef={b} duration={3.2} pathColor="#141414" pathOpacity={0.14} pathWidth={3} gradientStartColor="#141414" gradientStopColor="#D97757" />}
      <div className="nosrv"><ServerIcon /><div><strong>Token Range server</strong>There isn't one.</div></div>
    </div>
  );
}
