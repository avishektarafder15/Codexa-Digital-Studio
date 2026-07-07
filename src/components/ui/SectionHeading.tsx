"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { Reveal, TextReveal } from "./Reveal";
import { cn } from "@/lib/utils";

/**
 * Big, animated, creative section headline:
 *  - eyebrow pill
 *  - an oversized outlined "ghost" word drifting behind the title
 *  - word-by-word reveal, with an optional gradient `highlight` line
 *  - an animated gradient underline accent
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  ghost,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  ghost?: string;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex max-w-4xl flex-col gap-5",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className
      )}
    >
      {/* Ghost word behind */}
      {ghost && (
        <motion.span
          aria-hidden
          initial={{ opacity: 0, x: align === "center" ? 0 : -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className={cn(
            "pointer-events-none absolute -top-10 select-none font-display text-[clamp(4rem,16vw,13rem)] font-black uppercase leading-none text-outline opacity-40",
            align === "center" ? "left-1/2 -translate-x-1/2" : "-left-2"
          )}
        >
          {ghost}
        </motion.span>
      )}

      <Reveal>
        <span className="eyebrow">
          <span className="h-1.5 w-1.5 rounded-full bg-grad-candy" />
          {eyebrow}
        </span>
      </Reveal>

      <h2 className="relative font-display text-display font-bold text-ink">
        <TextReveal text={title} />
        {highlight && (
          <span className="mt-1 block">
            <TextReveal text={highlight} className="text-gradient animate-shimmer" delay={0.15} />
          </span>
        )}
        {/* animated underline accent */}
        <motion.span
          className={cn("mt-5 block h-1 rounded-full bg-grad-candy", align === "center" ? "mx-auto" : "")}
          initial={{ width: 0 }}
          whileInView={{ width: align === "center" ? 96 : 120 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </h2>

      {subtitle && (
        <Reveal i={1}>
          <p className="text-balance text-lg text-slate">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
