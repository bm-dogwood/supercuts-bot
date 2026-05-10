import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Scissors,
  Sparkles,
  Droplets,
  Wind,
  Brush,
  Baby,
} from "lucide-react";
import scissorsImg from "@/public/scissors.jpeg";
import {
  SectionBadge,
  SectionHeading,
  Body,
} from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Services & Pricing — Supercuts Dogwood Hub",
  description:
    "Haircuts, color, kids, beard, shampoo. Transparent pricing across all 53 Dogwood-operated Supercuts salons.",
};

const services = [
  {
    icon: Scissors,
    name: "The Supercut",
    price: "from $22",
    desc: "The signature haircut. Wash, cut, finish. Twenty-two minutes from chair to mirror.",
    tag: "Most booked",
  },
  {
    icon: Brush,
    name: "Beard & Edge-Up",
    price: "from $14",
    desc: "Line, shape, blend. The five-minute upgrade that resets the whole look.",
    tag: "Add-on",
  },
  {
    icon: Droplets,
    name: "Color Refresh",
    price: "from $55",
    desc: "Single-process color, gloss or root touch-up. Consult included.",
    tag: "Color bar",
  },
  {
    icon: Wind,
    name: "Shampoo & Style",
    price: "from $18",
    desc: "Hot lather, scalp massage, blowout. The most underrated thing on the menu.",
    tag: "Quick",
  },
  {
    icon: Baby,
    name: "Kids' Cut (under 10)",
    price: "from $18",
    desc: "Quick, kind, and finished before the patience runs out.",
    tag: "Family",
  },
  {
    icon: Sparkles,
    name: "Special Occasion",
    price: "from $32",
    desc: "Wedding, interview, headshot day. Book ahead — chairs go fast.",
    tag: "Reserve",
  },
];

const flow = [
  {
    step: "01",
    title: "Pick your salon",
    body: "Browse 53 stores. Tap the one you trust.",
  },
  {
    step: "02",
    title: "Pick a time",
    body: "Real openings, real-time. Often within the hour.",
  },
  {
    step: "03",
    title: "Walk in fresh",
    body: "Show up, sit down, walk out sharper. That's the whole pitch.",
  },
];

export default function ServicesPage() {
  return (
    <div className="px-4 md:px-8 pt-10">
      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <div className="grid md:grid-cols-12 gap-6 items-end mb-16">
          <div className="md:col-span-8">
            <SectionBadge>Menu — Index 01</SectionBadge>
            <h1 className="mt-5 text-5xl md:text-7xl lg:text-8xl font-heading italic text-white tracking-tight leading-[0.88]">
              The whole
              <br />
              menu, plain.
            </h1>
          </div>
          <div className="md:col-span-4">
            <Body>
              Pricing varies slightly by market. The figures below are the floor
              — your salon's exact price posts on the booking screen before you
              confirm.
            </Body>
          </div>
        </div>

        {/* Service grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
          {services.map((s) => (
            <div
              key={s.name}
              className="liquid-glass rounded-3xl p-7 group hover:bg-white/[0.07] transition-all duration-500 relative overflow-hidden min-h-[260px] flex flex-col"
            >
              <div className="absolute -top-16 -right-16 h-44 w-44 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="flex items-start justify-between mb-8 relative">
                <div className="liquid-glass rounded-full h-11 w-11 grid place-items-center">
                  <s.icon className="h-4 w-4 text-white" />
                </div>
                <span className="liquid-glass rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white/60">
                  {s.tag}
                </span>
              </div>
              <h3 className="text-3xl font-heading italic text-white leading-tight mb-3">
                {s.name}
              </h3>
              <Body className="flex-1">{s.desc}</Body>
              <div className="mt-6 pt-5 border-t border-white/10 flex items-end justify-between">
                <span className="font-heading italic text-2xl text-white">
                  {s.price}
                </span>
                <Link
                  href="/locations"
                  className="text-white/60 hover:text-white text-xs font-mono uppercase tracking-[0.18em] inline-flex items-center gap-1"
                >
                  Book <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="grid md:grid-cols-12 gap-5 mb-24">
          <div className="md:col-span-5 relative rounded-3xl overflow-hidden min-h-[460px] grain">
            <Image
              src={scissorsImg}
              alt="Scissors"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 41vw"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.85), transparent 50%)",
              }}
            />
            <div className="absolute bottom-6 left-6 right-6">
              <SectionBadge>The flow</SectionBadge>
              <SectionHeading className="mt-4">
                Three taps,
                <br />
                one fresh cut.
              </SectionHeading>
            </div>
          </div>
          <div className="md:col-span-7 grid gap-4 content-start">
            {flow.map((f) => (
              <div
                key={f.step}
                className="liquid-glass rounded-3xl p-7 flex gap-6 items-start"
              >
                <div className="font-heading italic text-5xl text-primary leading-none">
                  {f.step}
                </div>
                <div>
                  <h3 className="text-2xl font-heading italic text-white leading-tight">
                    {f.title}
                  </h3>
                  <Body className="mt-2">{f.body}</Body>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
