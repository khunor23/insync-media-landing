"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

export function QuoteSection() {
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
            <p className="qs-body">
              Egy csere akkor korrekt, ha legalább tisztességes vagy bőséges.
              Win-win, vagy nincs deal.
            </p>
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
