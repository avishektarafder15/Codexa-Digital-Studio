"use client";

import { useEffect, useRef } from "react";

/**
 * Fixed, full-viewport animated background: soft drifting gradient blobs
 * (aurora) + a faint dot grid + subtle grain. Sits behind all content.
 * One blob gently follows the cursor for an interactive, alive feel.
 */
export function Aurora() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 40;
        const y = (e.clientY / window.innerHeight - 0.5) * 40;
        if (ref.current) ref.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper">
      {/* Drifting colour blobs */}
      <div ref={ref} className="absolute inset-0">
        <span className="orb left-[-8%] top-[-6%] h-[46vw] w-[46vw] animate-drift bg-violet/60" />
        <span className="orb right-[-10%] top-[8%] h-[42vw] w-[42vw] animate-drift bg-electric/55" style={{ animationDelay: "-6s" }} />
        <span className="orb left-[18%] top-[42%] h-[40vw] w-[40vw] animate-drift bg-cyan/50" style={{ animationDelay: "-11s" }} />
        <span className="orb right-[6%] bottom-[2%] h-[44vw] w-[44vw] animate-drift bg-pink/50" style={{ animationDelay: "-16s" }} />
        <span className="orb left-[36%] bottom-[-8%] h-[38vw] w-[38vw] animate-drift bg-amber/40" style={{ animationDelay: "-3s" }} />
      </div>

      {/* Soft light wash so text stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.35),rgba(245,244,255,0.85)_70%)]" />

      {/* Faint dot grid */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(rgba(124,58,237,0.10) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse at center, #000 40%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, #000 40%, transparent 85%)",
        }}
      />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
