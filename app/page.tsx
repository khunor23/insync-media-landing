"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { PlasmaBackground } from "@/components/PlasmaBackground";

type Lang = "hu" | "ro" | "en";

type Translation = {
  eyebrow: string;
  headlinePre: string;
  headlineMid: string;
  headlineNeg: string;
  headlinePost: string;
  lede: string;
  ctaPrimary: string;
  ctaSecondary: string;
  phoneLabel: string;
  emailLabel: string;
  liveLabel: string;
};

const CONTENT: Record<Lang, Translation> = {
  hu: {
    eyebrow: "Fejlesztés alatt · 2026",
    headlinePre: "A weboldalunknak még idő kell.",
    headlineMid: "A márkád viszont",
    headlineNeg: "Nem",
    headlinePost: "várhat.",
    lede: "Vedd fel a kapcsolatot, és lássunk munkához.",
    ctaPrimary: "Beszéljünk",
    ctaSecondary: "info@insyncmedia.eu",
    phoneLabel: "Telefon",
    emailLabel: "Kapcsolat",
    liveLabel: "Aktívan dolgozunk",
  },
  ro: {
    eyebrow: "În dezvoltare · 2026",
    headlinePre: "Site-ul mai are nevoie de timp.",
    headlineMid: "Brandul tău însă",
    headlineNeg: "Nu",
    headlinePost: "poate aștepta.",
    lede: "Scrie-ne, și ne apucăm de treabă.",
    ctaPrimary: "Hai să vorbim",
    ctaSecondary: "info@insyncmedia.eu",
    phoneLabel: "Telefon",
    emailLabel: "Contact",
    liveLabel: "Lucrăm activ",
  },
  en: {
    eyebrow: "Under development · 2026",
    headlinePre: "Our site needs more time.",
    headlineMid: "Your brand",
    headlineNeg: "Can't",
    headlinePost: "wait.",
    lede: "Reach out and let's get to work.",
    ctaPrimary: "Let's talk",
    ctaSecondary: "info@insyncmedia.eu",
    phoneLabel: "Phone",
    emailLabel: "Contact",
    liveLabel: "Actively working",
  },
};

export default function ComingSoonPage() {
  const [lang, setLang] = useState<Lang>("hu");
  const t = CONTENT[lang];

  return (
    <main style={styles.main}>
      <PlasmaBackground palette={0} intensity={0.6} speed={0.35} />
      <div className="hero-overlay" aria-hidden></div>

      <div className="cs-top-bar" style={styles.topBar}>
        <Image
          src="/insync-media-white-trimmed.png"
          alt="INSYNC MEDIA"
          width={130}
          height={26}
          className="cs-logo"
          style={{ height: 26, width: "auto" }}
          priority
        />
        <div style={styles.langSwitch}>
          {(["hu", "ro", "en"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className="cs-lang-btn"
              style={{
                ...styles.langBtn,
                ...(lang === l ? styles.langBtnActive : null),
              }}
              aria-pressed={lang === l}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="cs-hero-wrap" style={styles.heroWrap}>
        <div style={styles.heroInner}>
          <div className="eyebrow center cs-eyebrow">
            <span className="dash"></span>
            <span className="label">{t.eyebrow}</span>
          </div>

          <h1 className="pb cs-headline" style={styles.headline}>
            {t.headlinePre}
            <br />
            <span style={{ color: "var(--brand-accent)" }}>
              {t.headlineMid}
            </span>{" "}
            <span className="lime-declass">{t.headlineNeg}</span>{" "}
            {t.headlinePost}
          </h1>

          <p className="cs-lede" style={styles.lede}>
            {t.lede}
          </p>

          <div className="cs-ctas" style={styles.ctas}>
            <a href="mailto:info@insyncmedia.eu" className="btn btn-primary">
              {t.ctaPrimary} →
            </a>
            <a href="mailto:info@insyncmedia.eu" className="btn btn-ghost">
              {t.ctaSecondary}
            </a>
          </div>

          <div className="cs-live-row" style={styles.liveRow}>
            <div className="live-counter">
              <span className="pulse"></span>
              <span
                className="mono"
                style={{ fontSize: 11, color: "var(--accent-lime)" }}
              >
                {t.liveLabel.toUpperCase()}
              </span>
            </div>
          </div>

          <div className="cs-meta-row" style={styles.metaRow}>
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--accent-lime)",
                  letterSpacing: 2,
                }}
              >
                {t.phoneLabel.toUpperCase()}
              </div>
              <a
                href="tel:+40759465388"
                style={{
                  fontSize: 14,
                  color: "#fff",
                  marginTop: 6,
                  display: "block",
                  textDecoration: "none",
                }}
              >
                +40 759 465 388
              </a>
            </div>
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--accent-lime)",
                  letterSpacing: 2,
                }}
              >
                {t.emailLabel.toUpperCase()}
              </div>
              <a
                href="mailto:info@insyncmedia.eu"
                style={{
                  fontSize: 14,
                  color: "#fff",
                  marginTop: 6,
                  display: "block",
                  textDecoration: "none",
                }}
              >
                info@insyncmedia.eu
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="cs-footer" style={styles.footer}>
        <span
          className="mono"
          style={{ fontSize: 10, color: "var(--text-tertiary)" }}
        >
          © 2026 INSYNC MEDIA · INSYNCMEDIA.EU
        </span>
        <span
          className="mono"
          style={{ fontSize: 10, color: "var(--text-tertiary)" }}
        >
          +40 759 465 388
        </span>
      </div>
    </main>
  );
}

const styles: Record<string, CSSProperties> = {
  main: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background: "var(--gradient-hero)",
    display: "flex",
    flexDirection: "column",
  },
  topBar: {
    position: "relative",
    zIndex: 2,
    padding: "28px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  langSwitch: {
    display: "flex",
    gap: 4,
    background: "rgba(8, 12, 26, 0.6)",
    border: "0.5px solid rgba(255,255,255,0.08)",
    padding: 4,
    borderRadius: 999,
    backdropFilter: "blur(12px)",
  },
  langBtn: {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: 2,
    padding: "8px 14px",
    borderRadius: 999,
    border: 0,
    background: "transparent",
    color: "rgba(255,255,255,0.55)",
    cursor: "pointer",
    transition: "all 200ms ease",
  },
  langBtnActive: {
    background: "var(--brand-primary)",
    color: "#fff",
  },
  heroWrap: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "32px",
    position: "relative",
    zIndex: 2,
  },
  heroInner: {
    maxWidth: 880,
    width: "100%",
    textAlign: "center",
  },
  headline: {
    fontSize: "clamp(40px, 6vw, 80px)",
    marginBottom: 28,
  },
  lede: {
    fontSize: 18,
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    marginBottom: 36,
    maxWidth: 620,
    marginLeft: "auto",
    marginRight: "auto",
  },
  ctas: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 32,
  },
  liveRow: {
    display: "flex",
    justifyContent: "center",
    marginBottom: 56,
  },
  metaRow: {
    display: "flex",
    gap: 48,
    justifyContent: "center",
    paddingTop: 32,
    borderTop: "0.5px solid rgba(255,255,255,0.1)",
    flexWrap: "wrap",
  },
  footer: {
    position: "relative",
    zIndex: 2,
    padding: "24px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 12,
    borderTop: "0.5px solid rgba(255,255,255,0.06)",
  },
};
