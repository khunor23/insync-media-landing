"use client";

import { type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import { PhoneCarousel } from "./PhoneCarousel";
import { PlasmaBackground } from "./PlasmaBackground";

export function Hero() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="hero-section">
      <PlasmaBackground palette={0} intensity={0.6} speed={0.35} />
      <div className="hero-overlay" aria-hidden></div>
      <div className="container hero-grid">
        <div ref={ref} className="reveal">
          <div className="eyebrow">
            <span className="dash"></span>
            <span className="label">Short-Form Content Stratégia · 2026</span>
          </div>
          <h1 className="pb" style={styles.headline}>
            <span className="lime-declass">Nem</span> tartalmat
            <br />
            gyártunk.
            <br />
            <span style={{ color: "var(--brand-accent)" }}>
              Növekedést szállítunk.
            </span>
          </h1>
          <p style={styles.lede}>
            Stratégia, ami számokat hoz. Két srác, egy közös cél: hogy a márkád
            eredményt hozzon.{" "}
            <strong style={{ color: "#fff", fontWeight: 600 }}>
              Mi vagyunk a kapu a magyar és román piac között.
            </strong>
          </p>
          <div style={styles.ctas}>
            <a href="#kapcsolat" className="btn btn-primary">
              Beszéljünk →
            </a>
            <a href="#munkak" className="btn btn-ghost">
              Munkáink ↓
            </a>
          </div>
        </div>

        <PhoneCarousel />
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  headline: { fontSize: "clamp(48px, 6vw, 88px)", marginBottom: 32 },
  lede: {
    fontSize: 18,
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    maxWidth: 520,
    marginBottom: 32,
  },
  ctas: { display: "flex", gap: 12, flexWrap: "wrap" },
};
