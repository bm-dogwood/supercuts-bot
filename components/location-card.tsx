import { ArrowUpRight, MapPin, Hash, Phone } from "lucide-react";
import type { Location } from "@/data/locations";

export function LocationCard({ loc }: { loc: Location }) {
  return (
    <div className="group bg-neutral-900 border border-white/5 hover:border-orange-500/40 rounded-2xl p-5 transition-all duration-300 flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30 mb-1">
            <Hash className="h-3 w-3" />
            {loc.salonNum} · {loc.state}
          </div>
          <h3 className="text-xl font-heading italic leading-tight text-white">
            {loc.name}
          </h3>
        </div>
        <span className="shrink-0 bg-orange-500/10 text-orange-400 rounded-full px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider whitespace-nowrap">
          {loc.region.split(" ").slice(0, 2).join(" ")}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-2 font-body text-sm text-white/55 mb-5 flex-1">
        <div className="flex gap-2.5 items-start">
          <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-white/30" />
          <span>
            {loc.address}, {loc.city}, {loc.state} {loc.zip}
          </span>
        </div>
      </div>

      {/* Entity tag */}
      <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-white/20 mb-4">
        {loc.entity}
      </div>

      {/* Actions */}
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
  );
}
