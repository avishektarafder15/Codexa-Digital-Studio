"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowDown, Star, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { stats } from "@/lib/content";
import { Counter } from "@/components/ui/Counter";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const reelY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const reelScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section id="hero" ref={ref} className="relative flex min-h-[100svh] flex-col items-center overflow-hidden pb-24">
      {/* Ambient light + floating shapes (colour comes from the global Aurora) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(255,255,255,0.5),transparent)]" />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[7%] top-[22%] h-24 w-24 rotate-12 animate-float rounded-3xl glass" />
          <div className="absolute right-[9%] top-[26%] h-16 w-16 animate-float rounded-full bg-grad-sunset opacity-80 shadow-glow" style={{ animationDelay: "-2s" }} />
          <div className="absolute bottom-[26%] left-[14%] h-20 w-20 animate-float rounded-2xl bg-grad-emerald opacity-70 shadow-glow-cyan" style={{ animationDelay: "-4s" }} />
          <div className="absolute right-[15%] bottom-[30%] h-10 w-10 animate-float rounded-full glass" style={{ animationDelay: "-1s" }} />
        </div>
      </div>

      <motion.div style={{ opacity }} className="container flex flex-col items-center pt-28 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="eyebrow mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-pink" />
          Award-worthy websites, built to sell
        </motion.span>

        <h1 className="font-display text-hero font-bold leading-[0.92] text-ink">
          <Line delay={0.55}>We design &amp; build</Line>
          <Line delay={0.7}>
            <span className="text-gradient animate-shimmer">websites that sell.</span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
          className="mt-8 max-w-xl text-balance text-lg text-slate"
        >
          {site.name} is a premium web studio crafting immersive, high-converting sites —
          plus ready-to-launch websites for sale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button href="#contact">Start a project</Button>
          <Button href="#portfolio" variant="ghost">View our work</Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 flex items-center gap-2 text-sm text-slate"
        >
          <span className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber text-amber" />
            ))}
          </span>
          Loved by 120+ founders worldwide
        </motion.div>

        {/* Showreel video — framed, professional, relevant */}
        <motion.div
          style={{ y: reelY, scale: reelScale }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 w-full max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-[1.6rem] glass grad-border p-2.5 shadow-card">
            {/* browser chrome */}
            <div className="flex items-center gap-2 px-3 pb-2.5 pt-1">
              <span className="h-2.5 w-2.5 rounded-full bg-pink/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald/70" />
              <span className="mx-auto flex h-6 w-1/2 items-center justify-center rounded-full bg-ink/5 text-[11px] text-muted">
                codexa.digital
              </span>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink/5">
              <video
                className="h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/img/showreel-poster.jpg"
              >
                <source src="/video/showreel.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-royal/10 via-transparent to-cyan/10" />
              {/* play badge */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-xs font-semibold text-ink shadow-glow backdrop-blur">
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-grad-brand text-white">
                  <Play className="h-2.5 w-2.5 fill-current" />
                  <span className="absolute inset-0 animate-ping rounded-full bg-royal/40" />
                </span>
                Showreel · live site preview
              </div>
            </div>
          </div>

          {/* floating stat chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.7 }}
            className="absolute -right-4 -top-5 hidden items-center gap-2 rounded-2xl bg-grad-royal px-4 py-3 text-white shadow-glow md:flex"
          >
            <span className="font-display text-2xl font-bold">+64%</span>
            <span className="text-[10px] leading-tight">avg. conversion<br />after redesign</span>
          </motion.div>

          {/* Stats bar overlapping the reel */}
          <div className="relative z-10 mx-auto -mt-8 grid w-[92%] grid-cols-2 gap-px overflow-hidden rounded-3xl glass shadow-card sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1 px-4 py-5">
                <span className="font-display text-2xl font-bold text-gradient-brand">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="text-[11px] text-muted">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="mt-10 flex flex-col items-center gap-2 text-muted"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ delay, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
