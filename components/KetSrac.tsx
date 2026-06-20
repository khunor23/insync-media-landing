"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

const COPY = {
  v1: {
    eyebrow: "Két Srác · Két Tulajdonos",
    lede1:
      "Nincs ügynökségi színjáték, nincs felfújt csapat. Mi vagyunk azok, akikkel beszélsz, és mi vagyunk azok, akik felügyelik a munkát — ha kell, el is végezzük.",
    lede2:
      "Két nyelv, két piac, egy rendszer. Mi vagyunk a kapu a magyar és román piac között — magyarul gondolkodunk, románul is működünk.",
    metaLabel: "PIACOK",
    metaValue: "HU ↔ RO",
  },
  v2: {
    eyebrow: "Az InSYNC Erő",
    lede1:
      "Az InSYNC egy kőkeményen fókuszált csapat. Rendszert és letisztultságot viszünk a céged kommunikációs káoszába — sallang és üres ígéretek nélkül.",
    lede2:
      "Objektíven elemezzük a piacodat, majd határozott, nyers erővel és precizitással csapunk le a lehetőségekre. Proaktív partnerek vagyunk: nem várunk az utasításra. Látjuk a pályát, összerakjuk a stratégiát, és kíméletlenül végigvisszük.",
    metaLabel: "PIACOK",
    metaValue: "HU ↔ RO",
  },
};

function PortraitGlyph({ initials, alt }: { initials: string; alt: string }) {
  return (
    <svg
      viewBox="0 0 240 280"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={alt}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <defs>
        <linearGradient id={"pg-" + initials} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1a1a" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <filter id={"gr-" + initials}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.08 0" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
      </defs>
      <rect width="240" height="280" fill={`url(#pg-${initials})`} />
      <path
        d="M0,280 Q0,190 60,178 Q120,170 180,178 Q240,190 240,280 Z"
        fill="#2a2a2a"
      />
      <rect x="100" y="150" width="40" height="40" fill="#3a3a3a" />
      <ellipse cx="120" cy="110" rx="56" ry="68" fill="#4a4a4a" />
      <path
        d="M64,90 Q64,52 120,46 Q176,52 176,90 L176,108 Q150,82 120,82 Q90,82 64,108 Z"
        fill="#2c2c2c"
      />
      <path
        d="M120,42 Q170,46 176,108 L176,72 Q150,52 120,52 Q90,52 64,72 L64,108 Q70,46 120,42 Z"
        fill="rgba(255,255,255,0.06)"
      />
      <path
        d="M120,42 Q120,178 120,178 L64,178 Q64,108 64,72 Q90,46 120,42 Z"
        fill="rgba(0,0,0,0.35)"
      />
      <text
        x="120"
        y="266"
        textAnchor="middle"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9"
        letterSpacing="2"
        fill="rgba(204,255,0,0.7)"
      >
        {initials}
      </text>
      <rect
        width="240"
        height="280"
        filter={`url(#gr-${initials})`}
        opacity="0.5"
      />
    </svg>
  );
}

export function KetSrac({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      id="kik-vagyunk"
      className="section"
      style={{
        background: "var(--brand-primary)",
        padding: "96px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(204,255,0,0.05) 0%, transparent 60%)",
        }}
      ></div>
      <div className="container ks-grid" ref={ref}>
        <div>
          <div className="eyebrow on-blue">
            <span
              className="dash"
              style={{ background: "var(--accent-lime)" }}
            ></span>
            <span className="label">{c.eyebrow}</span>
          </div>
          {version === "v1" ? (
            <h2 className="pb" style={styles.h2}>
              Hunor
              <br />
              &amp;{" "}
              <span style={{ color: "var(--accent-lime)" }}>Tamás.</span>
            </h2>
          ) : (
            <h2 className="pb" style={styles.h2}>
              Stratégia.
              <br />
              Rendszer.
              <br />
              <span style={{ color: "var(--accent-lime)" }}>Tudatosság.</span>
            </h2>
          )}
          <p style={styles.lede}>{c.lede1}</p>
          <p style={styles.lede}>{c.lede2}</p>
          <div style={styles.metaRow}>
            <div>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--accent-lime)",
                  letterSpacing: 2,
                }}
              >
                {c.metaLabel}
              </div>
              <div style={{ color: "#fff", fontSize: 14, marginTop: 6 }}>
                {c.metaValue}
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
                NYELV
              </div>
              <div style={{ color: "#fff", fontSize: 14, marginTop: 6 }}>
                Magyar · English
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
                SINCE
              </div>
              <div style={{ color: "#fff", fontSize: 14, marginTop: 6 }}>
                2023
              </div>
            </div>
          </div>
        </div>

        <div style={styles.profileWrap}>
          <ProfileCard
            initials="HK"
            name="Kádár Hunor-Attila"
            role="ALAPÍTÓ · STRATÉGIA"
            bio="A számok megszállottja. 7+ év marketing, 200+ kampány."
          />
          <ProfileCard
            initials="KT"
            name="Kiss Tamás"
            role="GYÁRTÁS · KREATÍV IRÁNY"
            bio="Hook-mérnök. Vágás, narratíva, minden ami a feedben megáll."
          />
        </div>
      </div>
    </section>
  );
}

function ProfileCard({
  initials,
  name,
  role,
  bio,
}: {
  initials: string;
  name: string;
  role: string;
  bio: string;
}) {
  return (
    <div style={styles.profile}>
      <div style={styles.portrait}>
        <PortraitGlyph initials={initials} alt={name} />
      </div>
      <div style={{ flex: 1 }}>
        <div
          className="mono"
          style={{
            fontSize: 10,
            color: "var(--accent-lime)",
            letterSpacing: 2,
            marginBottom: 6,
          }}
        >
          {role}
        </div>
        <div
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: 18,
            color: "#fff",
            marginBottom: 6,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.5,
          }}
        >
          {bio}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: {
    fontSize: "clamp(48px, 6vw, 96px)",
    marginBottom: 32,
    color: "#fff",
  },
  lede: {
    fontSize: 17,
    lineHeight: 1.65,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 16,
    maxWidth: 500,
  },
  metaRow: {
    display: "flex",
    gap: 48,
    marginTop: 32,
    paddingTop: 24,
    borderTop: "1px solid rgba(255,255,255,0.15)",
  },
  profileWrap: { display: "flex", flexDirection: "column", gap: 16 },
  profile: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    background: "rgba(0,0,0,0.25)",
    padding: 20,
    borderRadius: 16,
    border: "1px solid rgba(255,255,255,0.1)",
  },
  portrait: {
    width: 88,
    height: 102,
    borderRadius: 12,
    overflow: "hidden",
    flexShrink: 0,
    background: "#0A0A0A",
  },
};
