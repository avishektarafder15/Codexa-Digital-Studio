"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Creative "liquid comet" cursor:
 *  - a crisp gradient dot that tracks instantly
 *  - a spring-lagged gradient ring
 *  - a slow, soft glow trail behind (comet tail)
 * Over [data-cursor] elements the ring blooms into a filled gradient disc
 * with an optional label; over inputs it becomes a slim I-beam.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"default" | "hover" | "text">("default");
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ring = { x: useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 }), y: useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 }) };
  const tail = { x: useSpring(x, { stiffness: 90, damping: 20, mass: 0.9 }), y: useSpring(y, { stiffness: 90, damping: 20, mass: 0.9 }) };
  const raf = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-cursor");

    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        x.set(e.clientX);
        y.set(e.clientY);
        const el = e.target as HTMLElement;
        if (el?.closest("input, textarea")) {
          setState("text");
          setLabel(null);
        } else {
          const c = el?.closest("[data-cursor]") as HTMLElement | null;
          if (c) {
            setState("hover");
            setLabel(c.dataset.cursor && c.dataset.cursor !== "true" ? c.dataset.cursor : null);
          } else {
            setState("default");
            setLabel(null);
          }
        }
      });
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", dn);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", dn);
      window.removeEventListener("mouseup", up);
      document.body.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = state === "hover" ? 84 : state === "text" ? 4 : 40;

  return (
    <>
      {/* Comet glow tail */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9997] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl"
        style={{
          x: tail.x,
          y: tail.y,
          background: "radial-gradient(circle, rgba(168,85,247,0.55), rgba(6,182,212,0.25) 60%, transparent 75%)",
        }}
        animate={{ opacity: state === "hover" ? 0.9 : 0.6, scale: down ? 0.7 : 1 }}
      />

      {/* Ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9998] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        style={{ x: ring.x, y: ring.y }}
        animate={{
          width: ringSize,
          height: state === "text" ? 26 : ringSize,
          borderRadius: state === "text" ? 3 : 999,
          scale: down ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <span
          className="absolute inset-0 rounded-[inherit]"
          style={{
            background:
              state === "hover"
                ? "linear-gradient(120deg,#7c3aed,#3b82f6 55%,#06b6d4)"
                : state === "text"
                ? "#7c3aed"
                : "transparent",
            border: state === "default" ? "1.5px solid rgba(124,58,237,0.55)" : "none",
            opacity: state === "hover" ? 0.95 : 1,
          }}
        />
        <AnimatePresence>
          {label && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="relative z-10 text-[10px] font-semibold uppercase tracking-wider text-white"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Instant dot */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ x, y, background: "linear-gradient(120deg,#7c3aed,#06b6d4)" }}
        animate={{ opacity: state === "default" ? 1 : 0 }}
      />
    </>
  );
}
