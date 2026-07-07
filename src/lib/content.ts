/** Structured content for every section. Edit here — components stay generic. */

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: 120, suffix: "+", label: "Sites shipped" },
  { value: 98, suffix: "%", label: "Client retention" },
  { value: 40, suffix: "+", label: "Countries reached" },
  { value: 2.4, suffix: "x", label: "Avg. conversion lift" },
];

export const timeline = [
  { year: "2018", title: "First pixels", body: "Started freelancing landing pages for local founders." },
  { year: "2020", title: "Studio formed", body: "Codexa Digital born — design + code under one roof." },
  { year: "2022", title: "Scaled globally", body: "Shipped for clients across 4 continents and 40+ markets." },
  { year: "2025", title: "Websites for sale", body: "Launched a marketplace of ready-to-deploy premium templates." },
];

export const skills = [
  "UI/UX Design", "Design Systems", "Motion Design", "Brand Identity",
  "Frontend Engineering", "Webflow / Next.js", "Conversion Copy", "SEO & Performance",
];

export const services = [
  { icon: "Palette", title: "Website Design", desc: "Distinctive, conversion-first interfaces with a signature visual identity.", tags: ["UI/UX", "Design system"] },
  { icon: "Code2", title: "Web Development", desc: "Pixel-perfect, blazing-fast builds in Next.js, React & Webflow.", tags: ["Next.js", "React"] },
  { icon: "MousePointerClick", title: "Landing Pages", desc: "High-velocity pages engineered to turn traffic into revenue.", tags: ["A/B ready", "Fast"] },
  { icon: "Building2", title: "Business Websites", desc: "Credible, scalable sites that make brands look enterprise-grade.", tags: ["CMS", "Multi-page"] },
  { icon: "UserRound", title: "Portfolio Websites", desc: "Immersive showcases that make creative work unforgettable.", tags: ["Interactive", "3D-feel"] },
  { icon: "ShoppingBag", title: "E-commerce", desc: "Storefronts built to convert — checkout, cart & catalog polished.", tags: ["Shopify", "Headless"] },
  { icon: "RefreshCw", title: "Website Redesign", desc: "Modernize legacy sites into premium, high-performing experiences.", tags: ["Rebuild", "Migration"] },
  { icon: "Gauge", title: "Performance & SEO", desc: "95+ Lighthouse, structured data, and Core Web Vitals dialed in.", tags: ["Lighthouse", "Schema"] },
];

export const process = [
  { step: "01", title: "Discovery", body: "We dig into your goals, audience, and competitors to define a sharp strategy.", icon: "Search" },
  { step: "02", title: "Planning", body: "Sitemap, content architecture, and success metrics locked before a pixel moves.", icon: "Map" },
  { step: "03", title: "Wireframing", body: "Low-fi structure to nail flow, hierarchy, and the user journey.", icon: "LayoutTemplate" },
  { step: "04", title: "UI Design", body: "High-fidelity, on-brand visuals with a full design system.", icon: "Palette" },
  { step: "05", title: "Development", body: "Clean, componentized code with buttery 60fps animation.", icon: "Code2" },
  { step: "06", title: "Testing", body: "Cross-browser, responsive, and accessibility QA on every breakpoint.", icon: "Bug" },
  { step: "07", title: "Launch", body: "Zero-downtime deploy to Vercel with analytics wired in.", icon: "Rocket" },
  { step: "08", title: "Maintenance", body: "Ongoing care, iteration, and performance monitoring.", icon: "HeartPulse" },
];

export type Project = {
  title: string;
  category: "Business" | "E-commerce" | "Portfolio" | "Landing";
  year: string;
  blurb: string;
  result: string;
  image: string;
  gradient: string;
};

export const projects: Project[] = [
  { title: "Lumen Finance", category: "Business", year: "2025", blurb: "Fintech marketing site with animated data storytelling.", result: "+180% demo signups", image: "/img/pf-mockups.jpg", gradient: "from-royal/70 to-electric/40" },
  { title: "Atlas Studio", category: "Portfolio", year: "2025", blurb: "Immersive agency portfolio with cinematic scroll.", result: "Awwwards Honorable", image: "/img/pf-neon.jpg", gradient: "from-violet/70 to-pink/40" },
  { title: "Verde Market", category: "E-commerce", year: "2024", blurb: "Headless Shopify storefront, sub-second loads.", result: "+64% conversion", image: "/img/pf-ecommerce.jpg", gradient: "from-emerald/70 to-cyan/40" },
  { title: "Nova Launch", category: "Landing", year: "2024", blurb: "Product launch page for a SaaS with waitlist flow.", result: "12k waitlist in 2 wks", image: "/img/pf-checkout.jpg", gradient: "from-electric/70 to-violet/40" },
  { title: "Orbit HR", category: "Business", year: "2024", blurb: "SaaS website with interactive feature tours.", result: "-38% bounce rate", image: "/img/office.jpg", gradient: "from-royal/70 to-cyan/40" },
  { title: "Muse Photography", category: "Portfolio", year: "2023", blurb: "Full-bleed gallery with buttery image transitions.", result: "3x inquiry rate", image: "/img/pf-desk.jpg", gradient: "from-cyan/70 to-electric/40" },
];

export const technologies = [
  { name: "HTML5", logo: "/img/tech/html5.svg" },
  { name: "CSS3", logo: "/img/tech/css3.svg" },
  { name: "JavaScript", logo: "/img/tech/javascript.svg" },
  { name: "TypeScript", logo: "/img/tech/typescript.svg" },
  { name: "React", logo: "/img/tech/react.svg" },
  { name: "Next.js", logo: "/img/tech/nextjs.svg" },
  { name: "Tailwind CSS", logo: "/img/tech/tailwindcss.svg" },
  { name: "GSAP", logo: "/img/tech/gsap.svg" },
  { name: "Framer Motion", logo: "/img/tech/framer.svg" },
  { name: "Three.js", logo: "/img/tech/threejs.svg" },
  { name: "Node.js", logo: "/img/tech/nodejs.svg" },
  { name: "Firebase", logo: "/img/tech/firebase.svg" },
  { name: "Supabase", logo: "/img/tech/supabase.svg" },
  { name: "Vercel", logo: "/img/tech/vercel.svg" },
];

export const testimonials = [
  { quote: "Codexa turned our vague vision into the best-looking site in our industry. Conversions nearly doubled in a month.", name: "Sara Meyer", role: "CEO, Lumen Finance", img: "/avatars/sara.jpg" },
  { quote: "The animation and polish are on another level. Clients now assume we're a much bigger company.", name: "David Okoro", role: "Founder, Atlas Studio", img: "/avatars/david.jpg" },
  { quote: "Fast, communicative, obsessive about detail. Our storefront has never performed better.", name: "Priya Nair", role: "Head of Growth, Verde", img: "/avatars/priya.jpg" },
  { quote: "They shipped a flawless launch page in ten days. The waitlist blew past every target.", name: "Marco Silva", role: "Product Lead, Nova", img: "/avatars/marco.jpg" },
];

export const whyChoose = [
  { title: "Design that converts", body: "Every layout is engineered around a single goal: turning visitors into revenue.", icon: "TrendingUp" },
  { title: "Award-level craft", body: "Motion, detail, and polish tuned to Awwwards standards — without the ego.", icon: "Award" },
  { title: "Blazing performance", body: "95+ Lighthouse, lazy loading, and Core Web Vitals baked in from day one.", icon: "Zap" },
  { title: "Transparent process", body: "Clear milestones, weekly updates, and no surprises on price or timeline.", icon: "Eye" },
];

export const pricing = [
  {
    name: "Launch",
    price: "$1,900",
    tagline: "For founders who need a sharp presence fast.",
    features: ["1–3 page site", "Custom design", "Responsive + SEO basics", "2 revision rounds", "2-week delivery"],
    featured: false,
  },
  {
    name: "Signature",
    price: "$4,900",
    tagline: "Our most popular — a full premium experience.",
    features: ["Up to 8 pages", "Bespoke motion & interactions", "CMS integration", "Advanced SEO + schema", "Unlimited revisions", "Priority support"],
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    tagline: "E-commerce, web apps, and ongoing partnership.",
    features: ["E-commerce / web app", "Design system + docs", "Performance guarantee", "Monthly retainer option", "Dedicated team"],
    featured: false,
  },
];

export const faqs = [
  { q: "How long does a project take?", a: "Most sites ship in 2–5 weeks depending on scope. Landing pages can be as fast as 10 days. You'll get a precise timeline after discovery." },
  { q: "Do you sell ready-made websites?", a: "Yes. Alongside custom work we offer a curated marketplace of premium, ready-to-deploy templates you can brand and launch in days." },
  { q: "What tech do you build with?", a: "Primarily Next.js, React, TypeScript and Tailwind for custom builds, with Webflow and Shopify when they're the better fit." },
  { q: "Will my site be fast and SEO-ready?", a: "Always. Every build targets 95+ Lighthouse, ships structured data, and is optimized for Core Web Vitals out of the box." },
  { q: "Do you offer ongoing support?", a: "Yes — maintenance and iteration retainers are available so your site keeps improving after launch." },
  { q: "How do payments work?", a: "A 50% deposit starts the project and the balance is due at launch. Custom and retainer plans are milestone-based." },
];
