"use client";
import { useEffect, useRef } from "react";
import type { Location } from "@/data/locations";

type Props = { items: Location[] };

export default function LeafletMap({ items }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mapRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const markersRef = useRef<any[]>([]);

  // Load Leaflet CSS once
  useEffect(() => {
    if (document.querySelector('link[href*="leaflet"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    import("leaflet").then((L) => {
      // Fix default icon paths broken by Webpack
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      // Custom orange teardrop marker
      const orangeIcon = L.divIcon({
        className: "",
        html: `<div style="
          width:26px;height:26px;
          border-radius:50% 50% 50% 0;
          background:#f97316;
          border:2px solid rgba(255,255,255,0.9);
          transform:rotate(-45deg);
          box-shadow:0 2px 8px rgba(0,0,0,0.45);
        "></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 26],
        popupAnchor: [0, -30],
      });

      // Initialise map once
      if (!mapRef.current) {
        mapRef.current = L.map(containerRef.current!, {
          center: [36.2, -116.5],
          zoom: 5,
          zoomControl: true,
          scrollWheelZoom: false,
          attributionControl: true,
        });

        // OpenStreetMap tiles — 100 % free, no API key
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(mapRef.current);
      }

      // Clear previous markers
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      // Add a marker for every filtered location
      items.forEach((loc) => {
        if (!loc.lat || !loc.lng) return;

        const marker = L.marker([loc.lat, loc.lng], { icon: orangeIcon })
          .addTo(mapRef.current)
          .bindPopup(
            `<div style="font-family:system-ui,sans-serif;min-width:190px;line-height:1.4">
              <div style="font-size:11px;color:#888;margin-bottom:2px;text-transform:uppercase;letter-spacing:.06em">#${loc.salonNum} · ${loc.entity}</div>
              <div style="font-weight:700;font-size:14px;color:#111;margin-bottom:3px">${loc.name}</div>
              <div style="font-size:12px;color:#555;margin-bottom:10px">${loc.address}, ${loc.city}, ${loc.state} ${loc.zip}</div>
              <a href="${loc.bitly}" target="_blank" rel="noopener"
                 style="display:inline-flex;align-items:center;gap:4px;background:#f97316;color:#000;padding:5px 14px;border-radius:999px;font-size:11px;font-weight:700;text-decoration:none">
                Book now →
              </a>
              <a href="${loc.full}" target="_blank" rel="noopener"
                 style="display:inline-flex;align-items:center;gap:4px;margin-left:6px;color:#f97316;font-size:11px;text-decoration:none">
                Salon page
              </a>
            </div>`,
            { maxWidth: 240 }
          );

        markersRef.current.push(marker);
      });

      // Fit map to visible markers
      if (markersRef.current.length > 0) {
        const group = L.featureGroup(markersRef.current);
        mapRef.current.fitBounds(group.getBounds().pad(0.08));
      }
    });
  }, [items]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl"
      style={{ height: 420, background: "#111" }}
    />
  );
}
