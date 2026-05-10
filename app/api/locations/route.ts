import { NextResponse } from "next/server";
import { locations as REAL_LOCATIONS } from "@/data/locations";

async function scrapeSupercutsSalons() {
  try {
    const res = await fetch(
      "https://www.supercuts.com/api/salons?lat=34.0522&lng=-118.2437&radius=800&limit=200",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
          Accept: "application/json",
        },
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.salons?.length) return null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data.salons.map((s: any) => ({
      id: String(s.salonId ?? s.id ?? ""),
      salonNum: String(s.salonId ?? s.id ?? ""),
      entity: "",
      name: String(s.displayName ?? s.name ?? ""),
      address: String(s.address?.streetAddress ?? s.address ?? ""),
      city: String(s.address?.city ?? s.city ?? ""),
      state: String(s.address?.state ?? s.state ?? ""),
      zip: String(s.address?.postalCode ?? s.zip ?? ""),
      region: String(s.address?.state ?? ""),
      lat: Number(s.location?.lat ?? s.lat ?? 0),
      lng: Number(s.location?.lng ?? s.lng ?? 0),
      bitly: String(s.bookingUrl ?? "#"),
      full: `https://www.supercuts.com${String(s.url ?? "")}`,
    }));
  } catch {
    return null;
  }
}

export async function GET() {
  const live = await scrapeSupercutsSalons();
  const locations = live ?? REAL_LOCATIONS;

  return NextResponse.json(
    { locations, source: live ? "live" : "static", count: locations.length },
    {
      headers: {
        "Cache-Control": "s-maxage=3600, stale-while-revalidate=86400",
      },
    }
  );
}
