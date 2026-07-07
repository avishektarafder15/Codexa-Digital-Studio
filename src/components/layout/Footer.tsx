"use client";

import Link from "next/link";
import { ArrowUp, Dribbble, Github, Instagram, Linkedin, Twitter } from "lucide-react";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

const socials = [
  { icon: Dribbble, href: site.socials.dribbble, label: "Dribbble" },
  { icon: Twitter, href: site.socials.twitter, label: "Twitter" },
  { icon: Instagram, href: site.socials.instagram, label: "Instagram" },
  { icon: Linkedin, href: site.socials.linkedin, label: "LinkedIn" },
  { icon: Github, href: site.socials.github, label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div className="orb -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 bg-violet/30" />
      <div className="container relative">
        <Reveal className="flex flex-col items-center gap-6 pb-16 text-center">
          <p className="eyebrow">Let&apos;s build</p>
          <h2 className="font-display text-display font-bold text-ink">
            Ready to make something <span className="text-gradient">unforgettable?</span>
          </h2>
          <Magnetic strength={0.4} className="inline-block">
            <Link
              href="#contact"
              data-cursor="Let's talk"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-grad-brand px-9 py-4 text-sm font-semibold text-white shadow-glow"
            >
              Start your project
            </Link>
          </Magnetic>
        </Reveal>

        <div className="grid gap-10 border-t border-line py-14 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-grad-brand font-bold text-white shadow-glow">C</span>
              <span className="text-lg font-semibold text-ink">{site.name}</span>
            </span>
            <p className="max-w-xs text-sm text-muted">{site.tagline} Premium websites, designed &amp; built to convert.</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-muted">Navigate</span>
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="w-fit text-sm text-slate transition-colors hover:text-royal">
                {n.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-widest text-muted">Contact</span>
            <a href={`mailto:${site.email}`} className="w-fit text-sm text-slate hover:text-royal">{site.email}</a>
            <a href={site.whatsapp} className="w-fit text-sm text-slate hover:text-royal">WhatsApp</a>
            <a href={site.calendly} className="w-fit text-sm text-slate hover:text-royal">Book a call</a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-line py-8 md:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                target="_blank"
                rel="noreferrer"
                data-cursor
                className="flex h-10 w-10 items-center justify-center rounded-full glass text-slate transition-colors hover:text-royal"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
          <a
            href="#hero"
            data-cursor="Top"
            className="flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-slate transition-colors hover:text-royal"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
