import { useEffect, useRef } from "react";
import type { Location } from "@/data/locations";
import { cityCoords } from "@/data/city-coords";

export function LocationsMap({ items }: { items: Location[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;

      if (!mapRef.current) {
        mapRef.current = L.map(ref.current, {
          center: [36.5, -115.5],
          zoom: 5,
          scrollWheelZoom: false,
          zoomControl: true,
        });
        L.tileLayer(
          "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
          {
            attribution: "&copy; OpenStreetMap &copy; CARTO",
            subdomains: "abcd",
            maxZoom: 19,
          }
        ).addTo(mapRef.current);
      }

      const map = mapRef.current;
      map.eachLayer((layer: any) => {
        if (layer instanceof L.Marker || layer instanceof L.CircleMarker) {
          map.removeLayer(layer);
        }
      });

      const bounds: [number, number][] = [];
      items.forEach((loc) => {
        const key = `${loc.city},${loc.state}`;
        const c = cityCoords[key];
        if (!c) return;
        bounds.push(c);
        const marker = L.circleMarker(c, {
          radius: 7,
          color: "#f97316",
          weight: 2,
          fillColor: "#fb923c",
          fillOpacity: 0.85,
        }).addTo(map);
        marker.bindPopup(
          `<div style="font-family: Geist, system-ui; min-width: 180px;">
             <div style="font-weight:600; font-size:14px; color:#111;">${loc.name}</div>
             <div style="font-size:11px; color:#555; margin:4px 0 8px;">${loc.address}, ${loc.city}, ${loc.state}</div>
             <a href="${loc.bitly}" target="_blank" rel="noreferrer"
                style="display:inline-block; background:#f97316; color:#fff; padding:6px 12px; border-radius:999px; font-size:11px; text-decoration:none; font-weight:500;">
               Book now →
             </a>
           </div>`
        );
      });

      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [40, 40] });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [items]);

  useEffect(() => {
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className="w-full h-[520px] rounded-3xl overflow-hidden border border-orange-500/20"
      style={{ background: "#0a0a0a" }}
    />
  );
}
