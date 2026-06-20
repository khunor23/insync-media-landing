"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import { TerrainBackground } from "./TerrainBackground";
import type { Version } from "./Hero";

const FINAL_CTA_COPY = {
  v1: {
    eyebrow: "Lássunk munkához",
    lede: "A figyelem a legdrágább valuta, ne pazaroljuk. Kérj egy ingyenes 15 perces hívást, ahol mellébeszélés nélkül megnézzük, mit hozhatunk ki a márkádból. Ha nem tudunk segíteni, megmondjuk. Ha igen, átvesszük az irányítást.",
  },
  v2: {
    eyebrow: "Itt Kezdődik",
    lede: "15 perc. Te beszélsz, mi figyelünk. Ha nem illünk össze, megmondjuk. Ha igen — építünk valamit, ami működik.",
  },
};

const FOOTER_COPY = {
  v1: {
    taglineLine1: "Figyelem, ami pénzt hoz",
    taglineLine2: "KÉT PIAC, EGY CSAPAT · HU ↔ RO · 2023 ÓTA",
    disclaimer: "NINCS SPAM. CSAK ÉRTÉK ÉS RENDSZER.",
  },
  v2: {
    taglineLine1: "STRATÉGIA · SZÁMOK · RENDSZER",
    taglineLine2: "KAPU A HU ↔ RO PIAC KÖZÖTT · 2023 ÓTA",
    disclaimer: "NINCS SPAM. CSAK SZÁMOK ÉS RENDSZER.",
  },
};

export function FinalCTA({ version = "v1" }: { version?: Version }) {
  const c = FINAL_CTA_COPY[version];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      id="kapcsolat"
      className="section"
      style={{
        background: "var(--gradient-hero)",
        textAlign: "center",
        padding: "128px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <TerrainBackground palette={0} intensity={1.5} speed={0.7} />
      <div className="fc-overlay" aria-hidden></div>
      <div
        className="container"
        ref={ref}
        style={{ maxWidth: 900, position: "relative", zIndex: 2 }}
      >
        <div className="eyebrow center">
          <span className="dash"></span>
          <span className="label">{c.eyebrow}</span>
        </div>
        <h2 className="pb" style={styles.h2}>
          Beszéljünk a
          <br />
          <span style={{ color: "var(--brand-accent)" }}>márkádról.</span>
        </h2>
        <p style={styles.lede}>{c.lede}</p>
        <div style={styles.ctas}>
          <a
            href="https://calendly.com/insyncmedia/discovery"
            target="_blank"
            rel="noopener"
            className="btn btn-primary"
          >
            Foglalj 15 percet →
          </a>
          <a href="mailto:info@insyncmedia.eu" className="btn btn-ghost">
            info@insyncmedia.eu
          </a>
        </div>
        <div className="fc-meta-row">
          <div>
            <div
              className="mono"
              style={{
                fontSize: 10,
                color: "var(--accent-lime)",
                letterSpacing: 2,
              }}
            >
              VÁLASZIDŐ
            </div>
            <div style={{ fontSize: 14, color: "#fff", marginTop: 6 }}>
              &lt; 24 óra
            </div>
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
              HÍVÁS HOSSZA
            </div>
            <div style={{ fontSize: 14, color: "#fff", marginTop: 6 }}>
              15 perc
            </div>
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
              KÖTELEZETTSÉG
            </div>
            <div style={{ fontSize: 14, color: "#fff", marginTop: 6 }}>
              Nincs.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ version = "v1" }: { version?: Version }) {
  const c = FOOTER_COPY[version];
  const [email, setEmail] = useState("");
  const [sub, setSub] = useState(false);
  return (
    <footer style={ftStyles.footer}>
      <div className="container">
        <div className="ft-top-row">
          <div style={{ maxWidth: 380 }}>
            <Image
              src="/insync-media-white-trimmed.png"
              alt="INSYNC MEDIA"
              width={130}
              height={26}
              style={{ height: 26, width: "auto", marginBottom: 18 }}
            />
            <p
              className="mono"
              style={{
                fontSize: 11,
                color: "var(--text-tertiary)",
                lineHeight: 1.7,
              }}
            >
              {c.taglineLine1}
              <br />
              {c.taglineLine2}
            </p>
          </div>
          <div>
            <div
              className="mono"
              style={{
                fontSize: 11,
                color: "var(--accent-lime)",
                letterSpacing: 2.5,
                marginBottom: 12,
              }}
            >
              HASZNOS
            </div>
            <h3
              className="pb"
              style={{
                fontSize: 22,
                marginBottom: 14,
                color: "rgb(255, 255, 255)",
              }}
            >
              Havonta egy email.
              <br />
              <span style={{ color: "rgb(59, 130, 246)" }}>
                Csak ami működik.
              </span>
            </h3>
            <form
              className="ft-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSub(true);
              }}
            >
              <input
                type="email"
                placeholder="email@cimed.hu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={ftStyles.input}
                aria-label="Email cím"
              />
              <button
                type="submit"
                className="btn btn-lime"
                style={{ minWidth: 130, justifyContent: "center" }}
              >
                {sub ? "Köszi!" : "Feliratkozom →"}
              </button>
            </form>
            <div
              className="mono"
              style={{
                fontSize: 10,
                color: "var(--text-tertiary)",
                marginTop: 12,
              }}
            >
              {c.disclaimer}
            </div>
          </div>
        </div>

        <div className="ft-fgrid">
          <div>
            <div style={ftStyles.fHd}>Kapcsolat</div>
            <a href="mailto:info@insyncmedia.eu" style={ftStyles.fLink}>
              info@insyncmedia.eu
            </a>
            <a href="tel:+40759465388" style={ftStyles.fLink}>
              +40 759 465 388
            </a>
            <a href="#kapcsolat" style={ftStyles.fLink}>
              Foglalj hívást ↗
            </a>
          </div>
          <div>
            <div style={ftStyles.fHd}>Social</div>
            <a
              href="https://instagram.com/insyncmedia_agency"
              target="_blank"
              rel="noopener"
              style={ftStyles.fLink}
            >
              Instagram ↗
            </a>
            <a
              href="https://tiktok.com/@insync_media"
              target="_blank"
              rel="noopener"
              style={ftStyles.fLink}
            >
              TikTok ↗
            </a>
            <a href="#" style={ftStyles.fLink}>
              YouTube Shorts ↗
            </a>
          </div>
          <div>
            <div style={ftStyles.fHd}>Oldal</div>
            <a href="#munkak" style={ftStyles.fLink}>
              Munkáink
            </a>
            <a href="#kik-vagyunk" style={ftStyles.fLink}>
              Kik vagyunk
            </a>
            <a href="#folyamat" style={ftStyles.fLink}>
              Folyamat
            </a>
            <a href="#faq" style={ftStyles.fLink}>
              GY.I.K.
            </a>
          </div>
          <div>
            <div style={ftStyles.fHd}>Jogi</div>
            <a href="#" style={ftStyles.fLink}>
              Adatkezelési tájékoztató
            </a>
            <a href="#" style={ftStyles.fLink}>
              Általános Szerződési Feltételek
            </a>
            <a href="#" style={ftStyles.fLink}>
              Cookie szabályzat
            </a>
            <a href="#" style={ftStyles.fLink}>
              Impresszum
            </a>
          </div>
        </div>

        <div style={ftStyles.copy}>
          <span
            className="mono"
            style={{ fontSize: 10, color: "var(--text-tertiary)" }}
          >
            © 2026 INSYNC MEDIA · INSYNCMEDIA.EU
          </span>
        </div>
      </div>
    </footer>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(56px, 7vw, 112px)", marginBottom: 32 },
  lede: {
    fontSize: 18,
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    marginBottom: 40,
    maxWidth: 600,
    marginLeft: "auto",
    marginRight: "auto",
  },
  ctas: {
    display: "flex",
    gap: 12,
    justifyContent: "center",
    flexWrap: "wrap",
  },
};

const ftStyles: Record<string, CSSProperties> = {
  footer: {
    background: "var(--surface-elevated)",
    borderTop: "var(--border-default)",
    padding: "80px 0 24px",
  },
  input: {
    flex: 1,
    background: "var(--surface-deep)",
    border: "var(--border-default)",
    borderRadius: 999,
    padding: "12px 20px",
    color: "#fff",
    fontFamily: "var(--font-body)",
    fontSize: 14,
    outline: "none",
    minWidth: 0,
  },
  fHd: {
    fontFamily: "var(--font-body)",
    fontWeight: 700,
    fontSize: 11,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: "var(--brand-accent)",
    marginBottom: 18,
  },
  fLink: {
    display: "block",
    color: "var(--text-secondary)",
    textDecoration: "none",
    fontSize: 14,
    padding: "5px 0",
  },
  copy: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    paddingTop: 24,
    borderTop: "var(--border-default)",
    flexWrap: "wrap",
    gap: 24,
  },
};
