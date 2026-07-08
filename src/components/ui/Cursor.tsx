"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

/**
 * Minimal, professional cursor:
 *  - a small solid brand dot that tracks the pointer with a light spring
 *  - over interactive [data-cursor] elements it smoothly grows into a soft
 *    filled brand disc with an optional label (a clear, intentional hover state)
 *  - over inputs it becomes a slim I-beam
 * No trailing ring or floating circle.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"default" | "hover" | "text">("default");
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 600, damping: 40, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 600, damping: 40, mass: 0.35 });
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

  const size = state === "hover" ? 46 : state === "text" ? 5 : 9;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      style={{ x: sx, y: sy }}
      animate={{
        width: size,
        height: state === "text" ? 24 : size,
        borderRadius: state === "text" ? 2 : 999,
        scale: down ? 0.8 : 1,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 32 }}
    >
      <span
        className="absolute inset-0 rounded-[inherit]"
        style={{
          background:
            state === "hover"
              ? "linear-gradient(120deg,#a01b3f,#f2911e)"
              : state === "text"
              ? "#a01b3f"
              : "linear-gradient(120deg,#a01b3f,#f2911e)",
          opacity: state === "hover" ? 0.22 : 1,
        }}
      />
      {state === "hover" && (
        <span className="absolute h-1.5 w-1.5 rounded-full" style={{ background: "#a01b3f" }} />
      )}
      <AnimatePresence>
        {label && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 text-[10px] font-semibold uppercase tracking-wide text-[#7a1330]"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
