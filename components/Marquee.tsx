"use client";

import type { Version } from "./Hero";

// v2 — number/label stat tiles (original)
const stats = [
  { num: "3.2M", label: "VIEWS / 90 NAP" },
  { num: "+187%", label: "FOLLOWERS" },
  { num: "12X", label: "ROAS" },
  { num: "42", label: "QUAL. LEADS / HÓ" },
  { num: "94%", label: "COMPLETION RATE" },
  { num: "1.5s", label: "HOOK WINDOW" },
];

// v1 — client logo strip
// Drop logo files (transparent SVG or PNG, white/light on dark bg) at /public/logos/<slug>.svg
// Until the file exists, the brand name renders as a styled text fallback.
const logos = [
  { name: "Kerobike", slug: "kerobike" },
  { name: "AB2PRO", slug: "ab2pro" },
  { name: "Sweet Harmony", slug: "sweet-harmony" },
  { name: "Eurocarscom", slug: "eurocarscom" },
  { name: "Weldmaster", slug: "weldmaster" },
  { name: "Salento", slug: "salento" },
];

export function Marquee({ version = "v1" }: { version?: Version }) {
  if (version === "v2") {
    const loop = [...stats, ...stats];
    return (
      <div className="marquee">
        <div className="marquee-track">
          {loop.map((it, i) => (
            <div key={i} className="marquee-item">
              <span className="mono-num">{it.num}</span>
              <span>{it.label}</span>
              <span className="dot"></span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // v1 — logo strip
  const loop = [...logos, ...logos];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {loop.map((it, i) => (
          <div key={i} className="marquee-item marquee-logo">
            <LogoOrName name={it.name} slug={it.slug} />
            <span className="dot"></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogoOrName({ name, slug }: { name: string; slug: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: 32,
      }}
    >
      {/* Plain <img> so onError fires when /logos/<slug>.svg is missing. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/logos/${slug}.svg`}
        alt={name}
        style={{
          height: 32,
          width: "auto",
          objectFit: "contain",
          opacity: 0.85,
          filter: "brightness(0) invert(1)",
        }}
        onError={(e) => {
          const target = e.currentTarget as HTMLImageElement;
          target.style.display = "none";
          const sib = target.nextElementSibling as HTMLElement | null;
          if (sib) sib.style.display = "inline-block";
        }}
      />
      <span
        className="pb"
        style={{
          display: "none",
          fontSize: 22,
          letterSpacing: "-0.02em",
          color: "rgba(255,255,255,0.85)",
          textTransform: "uppercase",
        }}
      >
        {name}
      </span>
    </span>
  );
}
