"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: boolean;
  className?: string;
};

/** Magnetic CTA button with gradient fill or glass ghost style. */
export function Button({ href, children, variant = "primary", icon = true, className }: Props) {
  const isInternal = href.startsWith("#") || href.startsWith("/");
  const content = (
    <span
      data-cursor
      className={cn(
        "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold transition-colors",
        variant === "primary"
          ? "text-white shadow-glow"
          : "glass text-ink hover:text-royal",
        className
      )}
    >
      {variant === "primary" && (
        <>
          <span className="absolute inset-0 bg-grad-brand" />
          <span className="absolute inset-0 translate-y-full bg-grad-royal transition-transform duration-500 ease-out group-hover:translate-y-0" />
        </>
      )}
      <span className="relative z-10">{children}</span>
      {icon && (
        <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </span>
  );

  return (
    <Magnetic strength={0.4} className="inline-block">
      {isInternal ? <Link href={href}>{content}</Link> : <a href={href} target="_blank" rel="noreferrer">{content}</a>}
    </Magnetic>
  );
}
