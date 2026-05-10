import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import portrait from "@/public/potrait.jpeg";
import tools from "@/public/tools.jpeg";
import {
  SectionBadge,
  SectionHeading,
  Body,
} from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About — Dogwood Supercuts Hub",
  description:
    "Dogwood Industries operates 53 Supercuts salons across Southern California, Las Vegas and Phoenix.",
  openGraph: {
    title: "About — Dogwood Supercuts",
    description: "53 salons. One operator. A thousand cuts a day.",
  },
};

const stats = [
  { k: "53", v: "Salons operated" },
  { k: "3", v: "States covered" },
  { k: "44", v: "Cities served" },
  { k: "1M+", v: "Cuts every year" },
];

const pillars = [
  {
    t: "Operator-led",
    b: "Every salon is run by people who actually cut hair, not a call center two time-zones away.",
  },
  {
    t: "Trained the same way",
    b: "One curriculum. One standard. The cut you love in Phoenix is the cut you'll get in Pasadena.",
  },
  {
    t: "Walk-ins, always",
    b: "Book if you want. Walk in if you don't. The chair is open either way.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-4 md:px-8 pt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-6 items-end mb-16">
          <div className="md:col-span-8">
            <SectionBadge>About — Index 03</SectionBadge>
            <h1 className="mt-5 text-5xl md:text-7xl lg:text-8xl font-heading italic text-white tracking-tight leading-[0.88]">
              One operator.
              <br />
              Fifty-three chairs
              <br />
              worth sitting in.
            </h1>
          </div>
          <div className="md:col-span-4">
            <Body>
              Dogwood Industries is the largest independent operator of
              Supercuts salons in the American Southwest. Headquartered in
              California, the company runs 53 stores across CA, NV and AZ.
            </Body>
          </div>
        </div>

        {/* Image pair */}
        <div className="grid md:grid-cols-12 gap-4 mb-20">
          <div className="md:col-span-7 rounded-2xl overflow-hidden border border-white/10 relative h-[520px]">
            <Image
              src={portrait}
              alt="Stylist at work"
              fill
              className="object-cover"
            />
          </div>
          <div className="md:col-span-5 rounded-2xl overflow-hidden border border-white/10 relative h-[520px]">
            <Image
              src={tools}
              alt="Salon tools"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-20">
          {stats.map((s) => (
            <div key={s.v} className="liquid-glass rounded-2xl p-6">
              <div className="text-5xl md:text-6xl font-heading italic text-white tracking-tight leading-none">
                {s.k}
              </div>
              <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                {s.v}
              </div>
            </div>
          ))}
        </div>

        {/* Pillars */}
        <div className="mb-20">
          <SectionBadge>What we stand on</SectionBadge>
          <SectionHeading className="mt-5 mb-10">
            Three things,
            <br />
            done relentlessly.
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <div key={p.t} className="liquid-glass rounded-2xl p-7">
                <h3 className="text-2xl md:text-3xl font-heading italic text-white tracking-tight">
                  {p.t}
                </h3>
                <p className="mt-3 text-white/60 font-body font-light text-sm leading-relaxed">
                  {p.b}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="liquid-glass rounded-[2rem] p-10 md:p-14 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading>Find your nearest chair.</SectionHeading>
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-body text-white"
          >
            Browse locations <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
