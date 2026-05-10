"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Scissors,
  Clock,
  Star,
  Phone,
  Calendar,
  ChevronDown,
  Hash,
} from "lucide-react";
import { locations as ALL_LOCATIONS, type Location } from "@/data/locations";

// ─── Animated counter ────────────────────────────────────────────────────────
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let cur = 0;
      const step = to / 60;
      const id = setInterval(() => {
        cur = Math.min(cur + step, to);
        setVal(Math.round(cur));
        if (cur >= to) clearInterval(id);
      }, 16);
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

// ─── Cursor glow ─────────────────────────────────────────────────────────────
function CursorGlow() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!el.current) return;
      el.current.style.left = `${e.clientX}px`;
      el.current.style.top = `${e.clientY}px`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <div
      ref={el}
      className="pointer-events-none fixed z-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        background:
          "radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)",
        transition: "left 0.15s ease, top 0.15s ease",
      }}
    />
  );
}

// ─── Noise grain overlay ──────────────────────────────────────────────────────
function Grain() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px",
      }}
    />
  );
}

// ─── Marquee strip ────────────────────────────────────────────────────────────
function MarqueeStrip({ cities }: { cities: string[] }) {
  const doubled = [...cities, ...cities];
  return (
    <div className="overflow-hidden border-y border-orange-500/10 py-5 bg-black/40 backdrop-blur-md">
      <div
        className="flex whitespace-nowrap gap-10 font-heading italic text-2xl text-white/25"
        style={{ animation: "marquee 40s linear infinite" }}
      >
        {doubled.map((c, i) => (
          <span key={i} className="flex items-center gap-10">
            {c}
            <span className="text-orange-500/60 text-lg">✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

// ─── Derived data from the real 53-location file ─────────────────────────────
const TOTAL = ALL_LOCATIONS.length; // 53
const CITIES = Array.from(new Set(ALL_LOCATIONS.map((l) => l.city)));
const STATES = new Set(ALL_LOCATIONS.map((l) => l.state)).size; // 3
const CITY_COUNT = CITIES.length;

const SERVICES = [
  { num: "01", name: "The Supercut", note: "Wash, cut, finish", price: "$22+" },
  { num: "02", name: "Kids Cut", note: "Ages 10 & under", price: "$18+" },
  { num: "03", name: "Beard Trim", note: "Shape, line, finish", price: "$10+" },
  {
    num: "04",
    name: "Color Refresh",
    note: "Single-process color",
    price: "$45+",
  },
];

// ─── Home page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featured: Location[] = ALL_LOCATIONS.slice(0, 6);

  return (
    <div
      className="text-white relative"
      style={{
        backgroundImage: "url('/hero.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/70 z-0" />

      {/* Content wrapper */}
      <div className="relative z-10">
        <CursorGlow />
        <Grain />

        {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col overflow-hidden">
          {/* Ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(ellipse 80% 60% at 70% 20%, rgba(249,115,22,0.12) 0%, transparent 70%),
                radial-gradient(ellipse 50% 40% at 20% 80%, rgba(249,115,22,0.06) 0%, transparent 60%)`,
            }}
          />
          {/* Vertical grid lines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(249,115,22,0.04) 1px, transparent 1px)",
              backgroundSize: "120px 100%",
            }}
          />

          <div className="relative flex-1 flex flex-col justify-between px-6 md:px-12 pt-32 pb-12 max-w-[1600px] mx-auto w-full">
            {/* Eyebrow */}
            <div className="flex items-center justify-between mb-16">
              <span className="inline-flex items-center gap-2.5 border border-orange-500/30 rounded-full px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-orange-400 bg-black/20 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                Open today · {TOTAL} salons
              </span>
              <span className="hidden md:block font-mono text-[10px] uppercase tracking-[0.2em] text-white/20">
                CA · NV · AZ
              </span>
            </div>

            {/* Giant headline */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="relative">
                {/* Watermark number parallaxed on scroll */}
                <div
                  className="absolute -top-10 -left-4 font-heading italic select-none pointer-events-none"
                  style={{
                    fontSize: "clamp(120px, 22vw, 320px)",
                    lineHeight: 1,
                    color: "transparent",
                    WebkitTextStroke: "1px rgba(249,115,22,0.08)",
                    transform: `translateY(${scrollY * 0.2}px)`,
                  }}
                >
                  53
                </div>

                <h1
                  className="relative font-heading italic text-white tracking-tight leading-[0.85]"
                  style={{ fontSize: "clamp(52px, 11vw, 160px)" }}
                >
                  The cut
                  <br />
                  <span className="text-orange-500">that starts</span>
                  <br />
                  your week.
                </h1>
              </div>

              <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-3xl">
                <p className="font-body font-light text-lg text-white/80 leading-relaxed">
                  Dogwood operates {TOTAL} Supercuts salons across SoCal, Las
                  Vegas and Phoenix. Walk in, sit down, walk out sharper.
                </p>
                <div className="flex flex-col justify-center gap-4">
                  <Link
                    href="/locations"
                    className="group inline-flex items-center justify-between gap-4 bg-orange-500 hover:bg-orange-400 text-black rounded-2xl px-6 py-4 font-body font-semibold transition-all duration-300"
                  >
                    <span>Find a salon</span>
                    <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-between gap-4 border border-white/10 hover:border-white/30 text-white rounded-2xl px-6 py-4 font-body transition-all duration-300 bg-black/20 backdrop-blur-sm"
                  >
                    <span>See services</span>
                    <ArrowUpRight className="h-5 w-5 opacity-40" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Scroll cue */}
            <div className="flex items-center gap-3 mt-16 text-white/20">
              <ChevronDown className="h-4 w-4 animate-bounce" />
              <span className="font-mono text-[9px] uppercase tracking-[0.3em]">
                Scroll to explore
              </span>
            </div>
          </div>
        </section>

        {/* ══ STATS BENTO ════════════════════════════════════════════════════════ */}
        <section className="px-4 md:px-8 py-6">
          <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { val: TOTAL, suffix: "", label: "Salons" },
              { val: STATES, suffix: "", label: "States" },
              { val: CITY_COUNT, suffix: "", label: "Cities" },
              { val: 1, suffix: "-tap", label: "Booking" },
            ].map((s) => (
              <div
                key={s.label}
                className="relative overflow-hidden bg-black/40 backdrop-blur-md border border-orange-500/15 rounded-2xl p-6 group hover:border-orange-500/40 transition-all duration-500"
              >
                <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-orange-500/5 group-hover:bg-orange-500/10 transition-colors duration-500 blur-xl" />
                <div className="font-heading italic text-5xl md:text-6xl text-orange-400">
                  <Counter to={s.val} suffix={s.suffix} />
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ MARQUEE ════════════════════════════════════════════════════════════ */}
        <div className="mt-8">
          <MarqueeStrip cities={CITIES} />
        </div>

        {/* ══ BENTO — WHY SUPERCUTS ══════════════════════════════════════════════ */}
        <section className="px-4 md:px-8 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange-400">
                Why Supercuts · 01
              </span>
              <h2 className="mt-4 text-4xl md:text-6xl font-heading italic leading-[0.9]">
                No appointment.
                <br />
                No nonsense.
              </h2>
            </div>

            <div className="grid md:grid-cols-12 gap-3">
              {/* Tall left card */}
              <div className="md:col-span-5 bg-black/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 flex flex-col justify-between min-h-[360px] group hover:border-orange-500/30 transition-all duration-500 relative overflow-hidden">
                <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-orange-500/5 blur-3xl group-hover:bg-orange-500/10 transition-colors duration-700" />
                <div className="relative">
                  <div className="h-12 w-12 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6">
                    <Clock className="h-6 w-6 text-orange-400" />
                  </div>
                  <h3 className="text-3xl font-heading italic text-white leading-tight">
                    Walk-ins
                    <br />
                    always welcome
                  </h3>
                  <p className="mt-4 text-white/60 font-body font-light text-sm leading-relaxed">
                    Forty years of perfecting the walk-in. Show up at 9, sit
                    down at 9:02. No callback queue, no waitlist — just a real
                    chair and a real opening.
                  </p>
                </div>
                <div className="relative font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">
                  Mon–Sat · 9am–8pm&nbsp;&nbsp;Sun · 10am–6pm
                </div>
              </div>

              {/* Right stacked cards */}
              <div className="md:col-span-7 grid grid-cols-2 gap-3">
                {/* Wide top */}
                <div className="col-span-2 bg-black/40 backdrop-blur-md border border-white/5 rounded-3xl p-7 flex items-center gap-6 group hover:border-orange-500/30 transition-all duration-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative h-14 w-14 rounded-2xl bg-orange-500 flex items-center justify-center shrink-0">
                    <Scissors className="h-7 w-7 text-black" />
                  </div>
                  <div className="relative">
                    <div className="font-heading italic text-2xl text-white">
                      Licensed stylists, every chair
                    </div>
                    <p className="mt-1 text-white/60 text-sm font-body font-light">
                      Trained, audited, and accountable to the operator who
                      lives in your zip code.
                    </p>
                  </div>
                </div>

                {/* Small bottom left */}
                <div className="bg-black/40 backdrop-blur-md border border-white/5 rounded-3xl p-6 group hover:border-orange-500/30 transition-all duration-500">
                  <Star className="h-5 w-5 text-orange-400 mb-4" />
                  <div className="font-heading italic text-xl text-white leading-tight">
                    Loyalty that stacks
                  </div>
                  <p className="mt-2 text-white/45 text-xs font-body leading-relaxed">
                    Earn on every cut. Free haircut at 200 pts.
                  </p>
                </div>

                {/* Small bottom right — orange accent */}
                <div className="bg-orange-500 rounded-3xl p-6 hover:bg-orange-400 transition-all duration-500 flex flex-col justify-between">
                  <div className="font-heading italic text-3xl text-black leading-tight">
                    $22+
                  </div>
                  <div>
                    <div className="font-heading italic text-lg text-black/80">
                      The Supercut
                    </div>
                    <p className="mt-1 text-black/60 text-xs font-body">
                      Wash · cut · finish
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ══ DIAGONAL ACCENT BAND ═══════════════════════════════════════════════ */}
        <div className="relative h-24 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, transparent 48%, rgba(249,115,22,0.08) 48%, rgba(249,115,22,0.08) 52%, transparent 52%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, transparent 43%, rgba(249,115,22,0.04) 43%, rgba(249,115,22,0.04) 47%, transparent 47%)",
            }}
          />
        </div>

        {/* ══ SERVICES ═══════════════════════════════════════════════════════════ */}
        <section className="px-4 md:px-8 py-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange-400">
                  Menu · 02
                </span>
                <h2 className="mt-4 text-4xl md:text-6xl font-heading italic leading-[0.9]">
                  Cut. Color. Care.
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-body text-orange-400 hover:text-orange-300 transition"
              >
                Full menu <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-3xl overflow-hidden border border-white/5">
              {SERVICES.map((s) => (
                <div
                  key={s.name}
                  className="bg-black/40 backdrop-blur-md p-7 group hover:bg-black/60 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                  <div className="font-mono text-[10px] text-white/20 mb-6">
                    {s.num}
                  </div>
                  <div className="font-heading italic text-2xl text-white leading-tight mb-3">
                    {s.name}
                  </div>
                  <div className="font-body text-sm text-white/45 mb-8">
                    {s.note}
                  </div>
                  <div className="font-mono text-orange-400">{s.price}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FEATURED SALONS ════════════════════════════════════════════════════ */}
        <section className="px-4 md:px-8 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
              <div className="md:col-span-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange-400">
                  Salons · 03
                </span>
                <h2 className="mt-4 text-4xl md:text-6xl font-heading italic leading-[0.9]">
                  Pick a chair.
                  <br />
                  Book the time.
                </h2>
              </div>
              <div className="md:col-span-5">
                <p className="font-body font-light text-white/80 mb-6 leading-relaxed">
                  A sample of our {TOTAL} salons across California, Nevada and
                  Arizona. Browse the full atlas to filter by state, city or
                  salon number.
                </p>
                <Link
                  href="/locations"
                  className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-black rounded-full px-5 py-2.5 text-sm font-body font-semibold transition"
                >
                  All {TOTAL} salons <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {featured.map((loc) => (
                <div
                  key={loc.salonNum}
                  className="group bg-black/40 backdrop-blur-md border border-white/5 hover:border-orange-500/40 rounded-2xl p-5 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30 mb-1">
                        <Hash className="h-3 w-3" />
                        {loc.salonNum} · {loc.state}
                      </div>
                      <h3 className="text-xl font-heading italic leading-tight">
                        {loc.name}
                      </h3>
                    </div>
                    <span className="shrink-0 bg-orange-500/10 text-orange-400 rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider">
                      {loc.region.split(" ").slice(0, 2).join(" ")}
                    </span>
                  </div>

                  <div className="space-y-2 font-body text-sm text-white/55 mb-5">
                    <div className="flex gap-2.5 items-start">
                      <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-white/30" />
                      <span>
                        {loc.address}, {loc.city}, {loc.state}
                      </span>
                    </div>
                    <div className="flex gap-2.5 items-center">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-white/30" />
                      <span>Walk-ins · Mon–Sat 9–8 · Sun 10–6</span>
                    </div>
                  </div>

                  <div className="text-[9px] font-mono uppercase tracking-[0.15em] text-white/20 mb-4">
                    {loc.entity}
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={loc.bitly}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-orange-500 hover:bg-orange-400 text-black rounded-full px-4 py-2 text-xs font-body font-semibold transition"
                    >
                      Book now <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={loc.full}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full px-4 py-2 text-xs font-body transition"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Info
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ══ FULL-BLEED CTA ═════════════════════════════════════════════════════ */}
        <section className="px-4 md:px-8 pb-20">
          <div className="mx-auto max-w-7xl">
            <div
              className="relative rounded-[2.5rem] overflow-hidden p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-8"
              style={{
                background:
                  "linear-gradient(135deg, #f97316 0%, #ea580c 60%, #c2410c 100%)",
              }}
            >
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0,0,0,0.2) 0%, transparent 50%)",
                }}
              />
              <div className="relative">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-black/50 mb-4">
                  Dogwood Hub · {TOTAL} salons
                </div>
                <h2 className="font-heading italic text-4xl md:text-6xl text-black leading-[0.9]">
                  {TOTAL} chairs.
                  <br />
                  One fresh cut.
                </h2>
              </div>
              <Link
                href="/locations"
                className="relative shrink-0 inline-flex items-center gap-3 bg-black text-white rounded-2xl px-8 py-5 font-body font-semibold text-base hover:bg-neutral-900 transition group"
              >
                Find my salon
                <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
