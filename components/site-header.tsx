"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/locations", label: "Locations" },
  { href: "/services", label: "Services" },
  { href: "/offers", label: "Offers" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 md:px-6 md:py-3 transition-all duration-500 ${
          scrolled ? "liquid-glass-strong" : "liquid-glass"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative h-8 w-8 rounded-full liquid-glass-strong grid place-items-center overflow-hidden">
            <span className="font-heading italic text-white text-base leading-none">
              S
            </span>
          </div>
          <div className="leading-none">
            <div className="font-heading italic text-white text-base md:text-lg tracking-tight">
              Supercuts
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">
              Dogwood Hub · 53
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3.5 py-1.5 rounded-full text-xs font-body transition-colors ${
                isActive(item.href)
                  ? "text-white bg-white/10"
                  : "text-white/55 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/locations"
            className="hidden sm:inline-flex items-center gap-1.5 liquid-glass-strong rounded-full px-4 py-1.5 text-xs font-body text-white"
          >
            Book now
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden h-9 w-9 grid place-items-center rounded-full liquid-glass text-white"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mx-auto max-w-7xl mt-2 liquid-glass-strong rounded-3xl p-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-2xl text-white/80 hover:bg-white/10 font-body text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
