"use client";

import { type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import { PhoneCarousel } from "./PhoneCarousel";
import { PlasmaBackground } from "./PlasmaBackground";

export type Version = "v1" | "v2";

type HeroCopy = {
  eyebrow: string;
  ctaPrimary: string;
  ctaSecondary: string;
  // v1 only
  ledePlain?: string;
  ledeBold?: string;
  // v2 only
  headlineText?: string;
  ledeNeg?: string;
  ledeRest?: string;
  trustBar?: string[];
};

const COPY: Record<Version, HeroCopy> = {
  v1: {
    eyebrow: "Short-Form Content Stratégia · 2026",
    ledePlain:
      "Miközben a versenytársaid a posztolással küzdenek, mi elnyerjük a piacod figyelmét. Nem sablon videókat gyártunk. Stratégia-vezérelt short-form rendszereket építünk. Ha nem látszol, akkor nem játszol. Ennyire egyszerű. ",
    ledeBold: "Mi vagyunk a kapu a magyar és román piac között.",
    ctaPrimary: "Rendszert akarok a káosz helyett →",
    ctaSecondary: "Munkáink ↓",
    trustBar: [
      "MAGYAR & ROMÁN PIAC",
      "TÖBB MILLIÓS ORGANIKUS ELÉRÉS",
      "STRATÉGIA",
    ],
  },
  v2: {
    eyebrow: "Short-form Stratégia · 2026",
    headlineText:
      "Miközben a versenytársaid a posztolással küzdenek, mi letámadjuk a piacod figyelmét.",
    ledeNeg: "Nem",
    ledeRest:
      " sablon videókat gyártunk. Kőkemény, stratégia-vezérelt short-form rendszereket építünk, amik megállítják a görgetést, és tudatosan irányítják a vásárlót. Ha nem vagy ott a feedjükben, nem létezel a fejükben. Ennyire egyszerű.",
    ctaPrimary: "Rendszert akarok a káosz helyett →",
    ctaSecondary: "Nézd meg a számokat ↓",
    trustBar: [
      "MAGYAR & ROMÁN PIAC",
      "TÖBB MILLIÓS ORGANIKUS ELÉRÉS",
      "KÍMÉLETLEN STRATÉGIA",
    ],
  },
};

export function Hero({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="hero-section">
      <PlasmaBackground palette={0} intensity={0.6} speed={0.35} />
      <div className="hero-overlay" aria-hidden></div>
      <div className="container hero-grid">
        <div ref={ref} className="reveal">
          <div className="eyebrow">
            <span className="dash"></span>
            <span className="label">{c.eyebrow}</span>
          </div>

          {version === "v1" ? (
            <>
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
                {c.ledePlain}
                <strong style={{ color: "#fff", fontWeight: 600 }}>
                  {c.ledeBold}
                </strong>
              </p>
            </>
          ) : (
            <>
              <h1 className="pb" style={styles.headlineV2}>
                {c.headlineText}
              </h1>
              <p style={styles.lede}>
                <span className="lime-declass">{c.ledeNeg}</span>
                {c.ledeRest}
              </p>
            </>
          )}

          <div style={styles.ctas}>
            <a href="#kapcsolat" className="btn btn-primary">
              {c.ctaPrimary}
            </a>
            <a href="#munkak" className="btn btn-ghost">
              {c.ctaSecondary}
            </a>
          </div>

          {c.trustBar && (
            <div style={styles.trustBar}>
              {c.trustBar.map((item, i) => (
                <span key={i} style={styles.trustBarItem}>
                  {item}
                  {i < (c.trustBar?.length ?? 0) - 1 && (
                    <span style={styles.trustBarSep}>|</span>
                  )}
                </span>
              ))}
            </div>
          )}
        </div>

        <PhoneCarousel />
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  headline: { fontSize: "clamp(48px, 6vw, 88px)", marginBottom: 32 },
  headlineV2: {
    fontSize: "clamp(32px, 4vw, 56px)",
    marginBottom: 32,
    lineHeight: 1.05,
  },
  lede: {
    fontSize: 18,
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    maxWidth: 560,
    marginBottom: 32,
  },
  ctas: { display: "flex", gap: 12, flexWrap: "wrap" },
  trustBar: {
    marginTop: 36,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 0,
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    letterSpacing: 2,
    color: "var(--text-tertiary)",
    textTransform: "uppercase",
  },
  trustBarItem: { display: "inline-flex", alignItems: "center" },
  trustBarSep: {
    color: "var(--accent-lime)",
    margin: "0 14px",
    opacity: 0.7,
  },
};
