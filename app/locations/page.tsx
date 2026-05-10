"use client";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { Search, MapPin, Loader2 } from "lucide-react";
import { SectionBadge, Body } from "@/components/section-heading";
import { LocationCard } from "@/components/location-card";
import { locations as ALL_LOCATIONS, type Location } from "@/data/locations";

// Re-export Location type so other files can import it from here
export type { Location };

// Dynamically import Leaflet map so it doesn't SSR-crash
const LeafletMap = dynamic(() => import("@/components/leaflet-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] rounded-2xl bg-neutral-900 border border-orange-500/20 flex items-center justify-center">
      <Loader2 className="h-6 w-6 text-orange-400 animate-spin" />
    </div>
  ),
});

const STATES = ["All", "CA", "NV", "AZ"] as const;

// Derive unique regions in insertion order
const ALL_REGIONS = Array.from(new Set(ALL_LOCATIONS.map((l) => l.region)));

export default function LocationsPage() {
  const [q, setQ] = useState("");
  const [stateF, setStateF] = useState<(typeof STATES)[number]>("All");

  const filtered = useMemo(() => {
    return ALL_LOCATIONS.filter((l) => {
      if (stateF !== "All" && l.state !== stateF) return false;
      if (!q) return true;
      const hay =
        `${l.name} ${l.city} ${l.address} ${l.salonNum} ${l.region} ${l.zip} ${l.entity}`.toLowerCase();
      return hay.includes(q.toLowerCase());
    });
  }, [q, stateF]);

  // Group preserving region insertion order
  const grouped = useMemo(() => {
    const map = new Map<string, Location[]>();
    ALL_REGIONS.forEach((r) => map.set(r, []));
    filtered.forEach((l) => map.get(l.region)!.push(l));
    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [filtered]);

  return (
    <div className="px-4 md:px-8 pt-10">
      <div className="mx-auto max-w-7xl">
        {/* ── HEADER ── */}
        <div className="grid md:grid-cols-12 gap-6 items-end mb-12">
          <div className="md:col-span-7">
            <SectionBadge>Atlas — {ALL_LOCATIONS.length} salons</SectionBadge>
            <h1 className="mt-5 text-5xl md:text-7xl lg:text-8xl font-heading italic text-white tracking-tight leading-[0.88]">
              Every chair,
              <br />
              every city.
            </h1>
          </div>
          <div className="md:col-span-5">
            <Body>
              Search by city, ZIP, salon number or name. Tap "Book now" to
              launch the salon's Bitly booking link — straight to a real
              opening.
            </Body>
          </div>
        </div>

        {/* ── MAP — OpenStreetMap via Leaflet (free, no API key) ── */}
        <div className="mb-10 rounded-3xl overflow-hidden border border-orange-500/30 bg-neutral-950 p-2">
          <LeafletMap items={filtered} />
        </div>

        {/* ── CONTROLS ── */}
        <div className="bg-neutral-900 border border-orange-500/20 rounded-2xl p-3 md:p-4 flex flex-col md:flex-row gap-3 mb-10 sticky top-24 z-30">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-orange-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search Pasadena, 80039, Chino Hills, SC-LV-14…"
              className="w-full bg-neutral-800 rounded-full pl-11 pr-4 py-2.5 text-sm font-body text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-orange-500/50 transition"
            />
          </div>
          <div className="flex gap-1.5 bg-neutral-800 rounded-full p-1">
            {STATES.map((s) => (
              <button
                key={s}
                onClick={() => setStateF(s)}
                className={`px-4 py-1.5 rounded-full text-xs font-body transition ${
                  stateF === s
                    ? "bg-orange-500 text-black font-medium"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-orange-400/70 self-center md:px-3 shrink-0">
            {filtered.length} of {ALL_LOCATIONS.length} salons
          </div>
        </div>

        {/* ── NO RESULTS ── */}
        {grouped.length === 0 && (
          <div className="bg-neutral-900 border border-orange-500/20 rounded-3xl p-16 text-center">
            <p className="text-3xl font-heading italic text-white">
              No matches.
            </p>
            <Body className="mt-4">
              Try another city, ZIP or clear filters.
            </Body>
          </div>
        )}

        {/* ── GROUPED RESULTS ── */}
        {grouped.map(([region, items]) => (
          <div key={region} className="mb-16">
            <div className="flex items-end justify-between mb-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-orange-400" />
                <h2 className="text-2xl md:text-3xl font-heading italic text-white">
                  {region}
                </h2>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                {items.length} salon{items.length === 1 ? "" : "s"}
              </span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((l) => (
                <LocationCard key={l.salonNum} loc={l} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
