import type { ReactNode } from "react";

export function SectionBadge({ children }: { children: ReactNode }) {
  return (
    <span className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block">
      {children}
    </span>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] text-balance ${className}`}
    >
      {children}
    </h2>
  );
}

export function Body({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-white/60 font-body font-light text-sm md:text-base leading-relaxed ${className}`}
    >
      {children}
    </p>
  );
}
