"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MessageCircle, CalendarClock, MapPin, Loader2, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).error || "Something went wrong");
      setStatus("success");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  const channels = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: site.whatsapp },
    { icon: CalendarClock, label: "Book a call", value: "30-min intro", href: site.calendly },
    { icon: MapPin, label: "Location", value: site.location, href: undefined },
  ];

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's build something"
          highlight="great together"
          ghost="Contact"
          subtitle="Tell us about your project. We reply within one business day."
          className="mb-16"
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Image + channels */}
          <div className="flex flex-col gap-4">
            <Reveal className="relative aspect-[16/10] overflow-hidden rounded-4xl glass grad-border">
              <Image src="/img/team.jpg" alt="The Codexa team, ready to collaborate" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-royal/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 text-white">
                <div className="font-display text-xl font-bold">A friendly, senior team</div>
                <div className="text-sm text-white/85">You&apos;ll work directly with the makers.</div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-3">
              {channels.map((c) => {
                const Wrap = c.href ? "a" : "div";
                return (
                  <Reveal key={c.label}>
                    <Wrap
                      {...(c.href ? { href: c.href, target: c.href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer", "data-cursor": true } : {})}
                      className="group flex h-full items-center gap-3 rounded-2xl glass grad-border p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-grad-brand text-white shadow-glow">
                        <c.icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] uppercase tracking-widest text-muted">{c.label}</div>
                        <div className="truncate text-sm font-medium text-ink">{c.value}</div>
                      </div>
                    </Wrap>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <Reveal i={1}>
            <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-4xl glass grad-border p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field name="name" label="Name" placeholder="Jane Founder" required />
                <Field name="email" label="Email" type="email" placeholder="jane@company.com" required />
              </div>
              <Field name="budget" label="Budget (optional)" placeholder="$2k–$5k" />
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-slate">Project details</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell us what you're building..."
                  className="resize-none rounded-2xl border border-line bg-white/80 px-4 py-3 text-ink placeholder:text-muted outline-none transition-colors focus:border-royal/70 focus:ring-2 focus:ring-royal/20"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                data-cursor
                className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full bg-grad-brand px-8 py-4 font-semibold text-white shadow-glow transition-opacity disabled:opacity-70"
              >
                {status === "loading" && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === "success" && <CheckCircle2 className="h-4 w-4" />}
                {status === "success" ? "Message sent!" : status === "loading" ? "Sending..." : "Send message"}
              </button>

              {status === "error" && <p className="text-sm text-pink">{error}</p>}
              {status === "success" && (
                <p className="text-sm text-emerald">Thanks! We&apos;ll be in touch within one business day.</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", placeholder, required }: {
  name: string; label: string; type?: string; placeholder?: string; required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-medium text-slate">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="rounded-2xl border border-line bg-white/80 px-4 py-3 text-ink placeholder:text-muted outline-none transition-colors focus:border-royal/70 focus:ring-2 focus:ring-royal/20"
      />
    </div>
  );
}
