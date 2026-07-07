# Codexa Digital — Premium Portfolio Website

An award-worthy, highly animated portfolio & sales site for a website design/development
business. Built with **Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS,
Framer Motion, GSAP + ScrollTrigger, and Lenis** smooth scrolling.

> ✅ Production build passes cleanly · 177 kB First Load JS · SSR + static generation ·
> respects `prefers-reduced-motion` · SEO (metadata, OG, JSON-LD, sitemap, robots).

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Information architecture (single-page journey)

`Hero → About → Services → Process → Portfolio → Technologies → Testimonials →
Why Choose → Pricing → FAQ → Contact → Footer`

Every section is a hash anchor (`#about`, `#services`, …) with Lenis-powered smooth scroll.

## Folder structure

```
src/
├─ app/
│  ├─ layout.tsx          # fonts, SEO metadata, JSON-LD, providers
│  ├─ page.tsx            # assembles all sections
│  ├─ globals.css         # design system (glass, gradients, orbs, a11y)
│  ├─ sitemap.ts          # dynamic sitemap
│  ├─ robots.ts           # robots.txt
│  └─ api/contact/route.ts# contact form endpoint (validates + logs; wire to Resend/Supabase)
├─ components/
│  ├─ layout/             # Navbar, Footer, SmoothScroll (Lenis+GSAP)
│  ├─ ui/                 # Button(magnetic), Reveal, TextReveal, TiltCard, Cursor,
│  │                        Preloader, Counter, ScrollProgress, SectionHeading, Icon
│  └─ sections/           # Hero, About, Services, Process, Portfolio, Technologies,
│                           Testimonials, WhyChoose, Pricing, FAQ, Contact
└─ lib/
   ├─ site.ts             # brand + contact info (EDIT THIS to rebrand)
   ├─ content.ts          # all section copy/data (EDIT THIS for content)
   └─ utils.ts            # cn() class merger
```

## Design system

- **Theme:** light + colourful. Soft lavender `paper` base with an animated **Aurora**
  background (drifting `violet`/`electric`/`cyan`/`pink`/`emerald` gradient blobs that
  gently follow the cursor), dot grid, and grain. `ink`/`slate`/`muted` text scale.
- **Colors:** `royal` → `electric` → `cyan` brand gradient with `pink`/`amber` candy
  accents. Defined in `tailwind.config.ts` + CSS vars.
- **Type:** `Space Grotesk` (display) + `Plus Jakarta Sans` (body) via `next/font`.
- **Effects:** `.glass` (frosted white glass), `.grad-border` (masked gradient border),
  `.text-gradient`, `.text-outline` (ghost headings), `.orb` (ambient glow).
- **Headlines:** every section has a big word-by-word reveal, a gradient highlight line,
  an animated candy underline, and an oversized outlined "ghost" word drifting behind.
- **Cursor:** a custom "liquid comet" — instant gradient dot, spring-lagged ring, and a
  slow glow trail; blooms into a labelled disc over interactive elements, I-beam over inputs.
- **Motion:** magnetic buttons, preloader, reveal/stagger, 3D tilt cards, scroll-driven
  timeline & parallax, logo marquee, testimonial carousel.

## Media assets (in `public/`)

Downloaded and committed locally — no external requests at runtime:

- `video/hero.mp4`, `video/services.mp4`, `video/work.mp4` — abstract gradient clips
  (Pexels) used as blended section backgrounds.
- `img/*.jpg` — studio, team, workspace and project preview photos (Pexels).
- `img/tech/*.svg` — real brand logos for the toolkit marquee (Simple Icons).
- `avatars/*.jpg` — realistic client portraits for testimonials (randomuser.me).

Swap any of these by replacing the file (keep the name) or editing paths in `src/lib/content.ts`.
All photos are royalty-free stock; replace with your own real project shots before launch.

## Animation stack

| Concern | Tool |
| --- | --- |
| Smooth scroll | Lenis (synced to GSAP ticker) |
| Scroll-driven / pinned | GSAP + ScrollTrigger |
| Component & gesture motion | Framer Motion |

All motion is disabled under `prefers-reduced-motion`.

## Editing content

Change copy, services, projects, pricing, FAQs, testimonials in **`src/lib/content.ts`**.
Change brand name, email, WhatsApp, Calendly, socials in **`src/lib/site.ts`**.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import it at [vercel.com/new](https://vercel.com/new) — framework auto-detects as Next.js.
3. Add env vars from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`).
4. Deploy. Vercel gives you a URL + automatic CI on every push.

CLI alternative: `npm i -g vercel && vercel` (then `vercel --prod`).

## Wiring the contact form

`src/app/api/contact/route.ts` validates input and logs the lead. To actually deliver:

- **Email:** add `RESEND_API_KEY`, then call Resend inside the `TODO` block.
- **Database/CRM:** insert into Supabase (`leads` table) or your CRM of choice.

## Future scalability

- **CMS:** move `content.ts` into Sanity / Contentful / a Supabase table for non-dev edits.
- **Blog / case studies:** add `app/work/[slug]` and `app/blog/[slug]` routes.
- **Analytics:** drop in Vercel Analytics or Plausible via `NEXT_PUBLIC_ANALYTICS_ID`.
- **3D:** upgrade hero visuals to React Three Fiber + Drei when desired.
- **Templates marketplace:** add `app/store` backed by Stripe for the "websites for sale" line.
```
