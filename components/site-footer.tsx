import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 px-4 pb-8 md:px-8">
      <div className="mx-auto max-w-7xl liquid-glass rounded-[2rem] p-8 md:p-14 overflow-hidden relative">
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block">
              Index — 04
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] text-balance">
              Walk in sharper.
              <br />
              Walk out sharper still.
            </h2>
            <Link
              href="/locations"
              className="mt-8 inline-flex items-center gap-2 liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-body text-white"
            >
              Find your salon
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-4">
              Visit
            </div>
            <ul className="space-y-2 font-body text-sm text-white/70">
              <li>
                <Link href="/locations" className="hover:text-white">
                  Locations
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-white">
                  Offers
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-4">
              Markets
            </div>
            <ul className="space-y-2 font-body text-sm text-white/70">
              <li>Southern California</li>
              <li>Las Vegas, NV</li>
              <li>Phoenix Metro, AZ</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40 mb-4">
              Operator
            </div>
            <p className="font-body text-sm text-white/70 leading-relaxed">
              Dogwood Industries operates 53 Supercuts salons across CA, NV and
              AZ.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          <span>© {new Date().getFullYear()} Dogwood Supercuts</span>
          <span>
            Independent franchise hub · Not officially affiliated with Regis
            Corp.
          </span>
        </div>
      </div>
    </footer>
  );
}
