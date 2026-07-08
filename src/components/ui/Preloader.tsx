"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";

/** Cinematic loading animation on a light gradient, counts to 100, then curtains up. */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("codexa-loaded")) {
      setDone(true);
      return;
    }
    let n = 0;
    const id = setInterval(() => {
      n += Math.floor(Math.random() * 8) + 3;
      if (n >= 100) {
        n = 100;
        clearInterval(id);
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("codexa-loaded", "1");
        }, 450);
      }
      setCount(n);
    }, 90);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-paper"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <span className="orb left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 bg-violet/30" />
          <motion.div
            className="absolute inset-0 bg-grad-royal"
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0 }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: "top" }}
          />
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Image src="/img/logo-mark.png" alt={site.name} width={489} height={531} priority className="h-16 w-auto" />
            </motion.div>
            <div className="h-1 w-56 overflow-hidden rounded-full bg-ink/10">
              <motion.div className="h-full rounded-full bg-grad-brand" style={{ width: `${count}%` }} />
            </div>
            <div className="font-display text-7xl font-bold tabular-nums text-gradient">
              {count}
              <span className="align-top text-2xl">%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
