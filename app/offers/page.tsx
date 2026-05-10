import { ArrowUpRight, Tag, Gift, Users, Calendar } from "lucide-react";
import {
  SectionBadge,
  SectionHeading,
  Body,
} from "@/components/section-heading";
import Link from "next/link";

export const metadata = {
  title: "Offers & Coupons — Supercuts Dogwood Hub",
  description:
    "Current Supercuts coupons, promotions and member perks across all 53 Dogwood-operated salons.",
  openGraph: {
    title: "Offers — Supercuts Dogwood",
    description:
      "Coupons, bundles and the Supercuts Rewards perks worth knowing.",
  },
};

const offers = [
  {
    icon: Tag,
    code: "SAVE5",
    title: "$5 off any haircut",
    body: "Show this code at the chair. Valid at any of the 53 Dogwood-operated locations. One per guest, per visit.",
    expires: "Ongoing",
    badge: "Most used",
  },
  {
    icon: Gift,
    code: "FIRSTCUT",
    title: "First-time guest — $3 off",
    body: "New to a Dogwood Supercuts? Mention FIRSTCUT when you book and we'll knock $3 off your first service.",
    expires: "Ongoing",
    badge: "New guests",
  },
  {
    icon: Users,
    code: "FAMILY10",
    title: "Family bundle — 10% off",
    body: "Two or more haircuts on the same ticket, same visit. The fastest way to get the household sorted.",
    expires: "Weekdays only",
    badge: "Bundle",
  },
  {
    icon: Calendar,
    code: "EARLYBIRD",
    title: "Early-bird Tuesdays — $4 off",
    body: "Book before 11 AM on a Tuesday and we'll take $4 off any cut. Walk-ins welcome too — first chair, first served.",
    expires: "Tuesdays, before 11 AM",
    badge: "Limited time",
  },
];

const rewards = [
  {
    t: "Earn on every visit",
    b: "Points stack on every paid service across all 53 salons.",
  },
  {
    t: "Free cut at 200 pts",
    b: "Roughly every fifth visit lands you a free haircut. No fine print.",
  },
  {
    t: "Birthday bonus",
    b: "Double points the week of your birthday. Sit pretty.",
  },
];

export default function OffersPage() {
  return (
    <div className="px-4 md:px-8 pt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-12 gap-6 items-end mb-16">
          <div className="md:col-span-8">
            <SectionBadge>Offers — Index 02</SectionBadge>
            <h1 className="mt-5 text-5xl md:text-7xl lg:text-8xl font-heading italic text-white tracking-tight leading-[0.88]">
              Save a few
              <br />
              bucks. Look
              <br />
              like a million.
            </h1>
          </div>
          <div className="md:col-span-4">
            <Body>
              Every active coupon and perk across the Dogwood Supercuts network.
              Show the code at the chair or mention it when you book — that's
              the whole process.
            </Body>
          </div>
        </div>

        {/* Coupons grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-20">
          {offers.map((o) => (
            <div
              key={o.code}
              className="liquid-glass rounded-2xl p-7 relative overflow-hidden group"
            >
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="flex items-start justify-between gap-4 mb-5 relative">
                <div className="h-11 w-11 rounded-full liquid-glass-strong grid place-items-center">
                  <o.icon className="h-5 w-5 text-white" />
                </div>
                <span className="liquid-glass rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-white/60">
                  {o.badge}
                </span>
              </div>
              <h3 className="text-3xl md:text-4xl font-heading italic text-white tracking-tight leading-none mb-3 relative">
                {o.title}
              </h3>
              <p className="text-white/65 font-body font-light text-sm leading-relaxed mb-5 relative">
                {o.body}
              </p>
              <div className="flex items-center justify-between gap-3 relative">
                <div className="flex items-center gap-2 liquid-glass-strong rounded-full px-3.5 py-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Code
                  </span>
                  <span className="font-mono text-xs text-white">{o.code}</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  {o.expires}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Rewards */}
        <div className="mb-20">
          <SectionBadge>Supercuts Rewards</SectionBadge>
          <SectionHeading className="mt-5 mb-10">
            Three perks.
            <br />
            Zero punch cards.
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-4">
            {rewards.map((r) => (
              <div key={r.t} className="liquid-glass rounded-2xl p-7">
                <h3 className="text-2xl md:text-3xl font-heading italic text-white tracking-tight">
                  {r.t}
                </h3>
                <p className="mt-3 text-white/60 font-body font-light text-sm leading-relaxed">
                  {r.b}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="liquid-glass rounded-[2rem] p-10 md:p-14 mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading>Cash in. Sit down.</SectionHeading>
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-body text-white"
          >
            Book a salon <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/30 mb-12">
          Offers valid at participating Dogwood-operated Supercuts salons.
          Cannot combine with other promotions.
        </p>
      </div>
    </div>
  );
}
