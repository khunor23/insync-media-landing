"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

const COPY = {
  v1: {
    eyebrow: "Kvalifikáció · Nyers őszinteség",
    yes: [
      "Határozott, proaktív partnereket keresel.",
      "Megérted, hogy ez egy közös munka, és hajlandó vagy te is beletenni a 100%-ot.",
      "Érted, hogy a modern marketing a figyelemről és az okos rendszerekről szól.",
      "A marketingre befektetésként tekintesz, és képes vagy hosszú távú, tudatos rendszerben gondolkodni.",
    ],
    no: [
      "Olcsó félmegoldásokat keresel, amikkel el lehet maszatolni a piacon ahelyett, hogy dominálnád.",
      "Azt hiszed, hogy a marketinggel egy csettintésre pénzesőt lehet varázsolni munka nélkül.",
      "Ragaszkodsz a merev, elavult vállalati kommunikációhoz.",
      "Mindent mikromenedzselni akarsz ahelyett, hogy hagynád a rendszert működni.",
    ],
  },
  v2: {
    eyebrow: "Kvalifikáció · A szűrő",
    yes: [
      "Számokat akarsz, nem dicséretet.",
      "Hosszú távú együttműködésre nyitott vagy.",
      "A magyar piacon akarsz növekedni.",
      "A márkádat ügynek tekinted, nem mellékprojektnek.",
      "Hajlandó vagy stratégiát követni.",
    ],
    no: [
      'A "legolcsóbb csomagot" keresed.',
      "Egy hónap alatt vírusos akarsz lenni.",
      "A megjelenés fontosabb mint az üzenet.",
      "Nem akarsz beleszólni a stratégiába.",
      "A kontrollt mindenáron magadnál tartod.",
    ],
  },
};

export function Qualification({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const ref = useReveal<HTMLDivElement>();
  const yes = c.yes;
  const no = c.no;
  return (
    <section className="section" style={{ background: "var(--surface-deep)" }}>
      <div className="container" ref={ref}>
        <div className="eyebrow">
          <span className="dash"></span>
          <span className="label">{c.eyebrow}</span>
        </div>
        {version === "v1" ? (
          <h2 className="pb" style={styles.h2}>
            <span className="lime-declass">Nem</span> vagyunk valók
            <br />
            <span style={{ color: "var(--brand-accent)" }}>
              mindenkinek.
            </span>
          </h2>
        ) : (
          <h2 className="pb" style={styles.h2}>
            <span className="lime-declass">Nem</span> mindenkinek
            <br />
            vagyunk.{" "}
            <span style={{ color: "var(--brand-accent)" }}>
              Csak a komolyaknak.
            </span>
          </h2>
        )}
        <div className="q-grid">
          <QCol variant="for" title="Ez Neked Van" items={yes} />
          <QCol variant="not" title="Ez Nem Neked Van" items={no} />
        </div>
      </div>
    </section>
  );
}

function QCol({
  variant,
  title,
  items,
}: {
  variant: "for" | "not";
  title: string;
  items: string[];
}) {
  const className = variant === "for" ? "q-for-col" : "q-not-col";
  const colStyle: CSSProperties =
    variant === "for"
      ? {
          background: "var(--brand-primary)",
          position: "relative",
          overflow: "hidden",
        }
      : {
          background: "var(--surface-elevated)",
          border: "var(--border-default)",
        };
  const labelColor =
    variant === "for" ? "var(--accent-lime)" : "var(--text-tertiary)";
  const mark = variant === "for" ? "✓" : "✗";
  return (
    <div className={className} style={colStyle}>
      <div
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: 2.5,
          color: labelColor,
          textTransform: "uppercase",
          marginBottom: 24,
        }}
      >
        {title}
      </div>
      <ul style={{ listStyle: "none" }}>
        {items.map((it, i) => (
          <li key={i} style={styles.li}>
            <span
              style={{
                marginRight: 12,
                color:
                  variant === "for"
                    ? "var(--accent-lime)"
                    : "var(--text-tertiary)",
                fontWeight: 700,
              }}
            >
              {mark}
            </span>
            <span
              style={{
                color: variant === "for" ? "#fff" : "var(--text-tertiary)",
              }}
            >
              {it}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 72px)", marginBottom: 64, maxWidth: 900 },
  li: {
    fontSize: 16,
    lineHeight: 1.55,
    padding: "14px 0",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    display: "flex",
  },
};
