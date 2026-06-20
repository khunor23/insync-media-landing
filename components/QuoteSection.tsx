"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

const QUOTE = {
  v1: "A szép videó nem fizeti ki a számlákat. Mi nem a hype-ot kergetjük, hanem egy objektív, fókuszált rendszert építünk, ami kisajátítja a piacod figyelmét, és vásárlót csinál a nézőből.",
  v2: "A piacod minden nap választ — vagy téged, vagy a következőt. Mi a stratégiát írjuk, ami eldönti, melyiket.",
};

export function QuoteSection({ version = "v1" }: { version?: Version }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      className="section"
      style={{ background: "var(--surface-deep)", padding: "64px 0" }}
    >
      <div className="container" ref={ref} style={{ maxWidth: 1100 }}>
        <div className="card gradient-strip qs-card">
          <div>
            <div style={styles.mark}>&ldquo;</div>
            <p className="qs-body">{QUOTE[version]}</p>
            <div style={styles.auth}>
              <div style={styles.av}>HK</div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-body)",
                    fontWeight: 600,
                    fontSize: 16,
                    color: "#fff",
                  }}
                >
                  Kádár Hunor-Attila
                </div>
                <div
                  className="mono"
                  style={{ fontSize: 10, color: "var(--text-tertiary)" }}
                >
                  FOUNDER · INSYNC MEDIA
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  mark: {
    fontFamily: "var(--font-heading)",
    fontWeight: 900,
    fontSize: 96,
    color: "var(--accent-lime)",
    lineHeight: 0.6,
    marginBottom: 8,
  },
  auth: { display: "flex", alignItems: "center", gap: 14 },
  av: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    background: "var(--brand-primary)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-heading)",
    fontWeight: 900,
    fontSize: 14,
    color: "#fff",
  },
};
