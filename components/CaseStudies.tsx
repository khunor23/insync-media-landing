"use client";

import { useState, type CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

const SALENTO_BULLET_3 = {
  v1: "Helyi mikro-influencer barter rendszer (win-win)",
  v2: "Helyi mikro-influencer együttműködések, mérhető terjedés",
};

type CaseStat = { n: string; l: string; lime?: boolean };
type CaseData = {
  id: string;
  label: string;
  industry: string;
  headline: string;
  summary: string;
  stats: CaseStat[];
  bullets: string[];
  quote: string;
};

const CASES: CaseData[] = [
  {
    id: "eurocars",
    label: "EurocarsCom",
    industry: "AUTÓKERESKEDELEM",
    headline: "Premium autókból\nkvalifikált leadek.",
    summary:
      "A klasszikus autókereskedői kommunikáció statikus képeken áll. Mi narratívát építettünk: minden videó egy konkrét vásárlási döntést támogat, és minden végén kvalifikáló űrlap.",
    stats: [
      { n: "12X", l: "ROAS", lime: true },
      { n: "42", l: "QUAL. LEADS / HÓ" },
      { n: "8.4%", l: "CTR (IG)" },
      { n: "€187", l: "CPL" },
    ],
    bullets: [
      "Hook-stratégia: első 1.5 mp-ben árintervallum + state",
      "TikTok + IG Reels + FB Reels szinkronizált megjelenés",
      "Lead form embed minden CTA-n, naponta szűrve",
      "Heti A/B tesztelt kreatív szettek (3 variáció)",
    ],
    quote:
      "A számokat eddig nem értettem. Most látom, melyik videó hozza a vevőt — és nem a legszebb az.",
  },
  {
    id: "weldmaster",
    label: "Weldmaster",
    industry: "IPARI / B2B",
    headline: "Hegesztés, ami\nfent megáll a feedben.",
    summary:
      'B2B ipari termék rövid videós piacon — szinte mindenki hülyeségnek tartja. Mi megmutattuk, hogy a beszerző is scrollozik: a precizitás, a folyamat, a "satisfying" vágás eladja az 50 ezer eurós gépet is.',
    stats: [
      { n: "1.8M", l: "VIEWS / 6 HÓ", lime: true },
      { n: "+312%", l: "WEBOLDAL TRAFIK" },
      { n: "94%", l: "COMPLETION (IG)" },
      { n: "17", l: "B2B DEMÓ / HÓ" },
    ],
    bullets: [
      "Process-pornó formátum: tiszta vágás, mono számok",
      "LinkedIn cross-post stratégia (B2B csatornafejlesztés)",
      "Esetenkénti deep-dive: termék × konkrét munkafolyamat",
      "Mérnök-bemutatkozó sorozat (founder-led credibility)",
    ],
    quote:
      "Soha nem hittem volna, hogy a hegesztőgépemről 1.8 millió ember nézi a videót. És még jönnek is a megrendelések.",
  },
  {
    id: "salento",
    label: "Salento Pizza",
    industry: "F&B / GASZTRO",
    headline: "Egy pizzéria. Három\nhónap. 3.2M view.",
    summary:
      "Helyi pizzéria 800 követővel. Nem volt sztori, nem volt arculat, nem volt rendszer. Mi felépítettük a brand hangját, beállítottuk a heti shootingot és megírtuk a content-naptárat — három hónap alatt regionális ikon lett.",
    stats: [
      { n: "3.2M", l: "VIEWS / 90 NAP", lime: true },
      { n: "+187%", l: "FOLLOWERS" },
      { n: "+62%", l: "BEVÉTEL" },
      { n: "4.9", l: "GOOGLE REVIEW" },
    ],
    bullets: [
      "Heti 1 forgatás, 12 short videó / hó kimenet",
      "Founder-arc + signature pizza × persona-vágás",
      "Helyi mikro-influencer barter rendszer (win-win)",
      "Storytelling: minden videónak van egy konkrét tanulsága",
    ],
    quote:
      "Eddig én voltam, aki posztolt amikor ráértem. Most rendszer van. És már nem én csinálom — pénzt termel helyettem.",
  },
];

export function CaseStudies({ version = "v1" }: { version?: Version }) {
  const [active, setActive] = useState(0);
  const ref = useReveal<HTMLDivElement>();
  const base = CASES[active];
  const c =
    base.id === "salento"
      ? {
          ...base,
          bullets: base.bullets.map((b, i) =>
            i === 2 ? SALENTO_BULLET_3[version] : b,
          ),
        }
      : base;
  return (
    <section
      id="munkak"
      className="section"
      style={{ background: "var(--surface-deep)", position: "relative" }}
    >
      <div className="container" ref={ref}>
        <div className="cs-head">
          <div>
            <div className="eyebrow">
              <span className="dash"></span>
              <span className="label">Esettanulmányok · 2025—2026</span>
            </div>
            <h2 className="pb" style={styles.h2}>
              Számok,
              <br />
              <span style={{ color: "var(--brand-accent)" }}>
                nem ígéretek.
              </span>
            </h2>
          </div>
          <p style={styles.intro}>
            Három márka, három iparág, három különböző rendszer. Egy dolog
            közös: minden számot mi mértünk és minden számot a stratégia hozott
            — nem a véletlen.
          </p>
        </div>

        <div className="cs-tabs-row">
          <div className="cs-tabs">
            {CASES.map((cs, i) => (
              <button
                key={cs.id}
                className={"cs-tab" + (i === active ? " active" : "")}
                onClick={() => setActive(i)}
              >
                <span className="num">0{i + 1}</span>
                {cs.label}
              </button>
            ))}
          </div>
          <span
            className="mono hide-mobile"
            style={{ fontSize: 11, color: "var(--text-tertiary)" }}
          >
            {`[ ${(active + 1).toString().padStart(2, "0")} / 03 ]`}
          </span>
        </div>

        <div key={c.id} style={{ position: "relative" }}>
          <div className="card gradient-strip cs-card">
            <div className="cs-card-grid">
              <div>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  color: "var(--text-tertiary)",
                  marginBottom: 14,
                }}
              >
                {c.industry} · CASE 0{active + 1}
              </div>
              <h3 className="pb" style={styles.cTitle}>
                {c.headline}
              </h3>
              <p style={styles.cSummary}>{c.summary}</p>
              <div style={styles.bulletsHd}>Mit Csináltunk</div>
              <ul style={{ listStyle: "none" }}>
                {c.bullets.map((b, i) => (
                  <li key={i} style={styles.bullet}>
                    <span
                      style={{
                        color: "var(--brand-accent)",
                        marginRight: 12,
                      }}
                    >
                      ▸
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <blockquote style={styles.quote}>
                <span
                  style={{
                    color: "var(--accent-lime)",
                    fontFamily: "var(--font-heading)",
                    fontWeight: 900,
                    fontSize: 28,
                    lineHeight: 0.6,
                    marginRight: 8,
                    verticalAlign: "top",
                  }}
                >
                  &ldquo;
                </span>
                {c.quote}
              </blockquote>
            </div>
            <div style={styles.statsCol}>
              <div
                className="mono"
                style={{
                  fontSize: 11,
                  color: "var(--text-tertiary)",
                  marginBottom: 20,
                }}
              >
                EREDMÉNYEK · MÉRT ADAT
              </div>
              <div style={styles.statsGrid}>
                {c.stats.map((s, i) => (
                  <div key={i} style={styles.statTile}>
                    <div
                      className={"stat-hero" + (s.lime ? " lime" : "")}
                      style={{ fontSize: 40 }}
                    >
                      {s.n}
                    </div>
                    <div className="stat-label">{s.l}</div>
                  </div>
                ))}
              </div>
              <div style={styles.deltaRow}>
                <span
                  className="mono"
                  style={{
                    fontSize: 10,
                    color: "var(--text-tertiary)",
                  }}
                >
                  MÉRÉSI IDŐSZAK
                </span>
                <span
                  className="mono"
                  style={{ fontSize: 10, color: "#fff" }}
                >
                  ↗ 90 NAP / KOHORSZ
                </span>
              </div>
            </div>
          </div>
        </div>
        <img
          src="/rocket.png"
          alt=""
          aria-hidden
          style={{
            position: "absolute",
            bottom: -40,
            right: -40,
            width: 200,
            height: "auto",
            transform: "rotate(45deg)",
            transformOrigin: "center",
            pointerEvents: "none",
            opacity: 0.95,
            zIndex: 2,
            filter: "drop-shadow(0 12px 32px rgba(59,130,246,0.35))",
          }}
        />
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 72px)" },
  intro: {
    fontSize: 17,
    lineHeight: 1.65,
    color: "var(--text-secondary)",
    maxWidth: 520,
  },
  cTitle: {
    fontSize: "clamp(32px, 3.6vw, 48px)",
    marginBottom: 24,
    whiteSpace: "pre-line",
  },
  cSummary: {
    fontSize: 16,
    lineHeight: 1.65,
    color: "var(--text-secondary)",
    marginBottom: 32,
    maxWidth: 520,
  },
  bulletsHd: {
    fontFamily: "var(--font-body)",
    fontWeight: 700,
    fontSize: 11,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: "var(--brand-accent)",
    marginBottom: 14,
    paddingBottom: 8,
    borderBottom: "var(--border-default)",
  },
  bullet: {
    padding: "8px 0",
    display: "flex",
    fontSize: 14.5,
    color: "rgba(255,255,255,0.85)",
    lineHeight: 1.55,
  },
  quote: {
    fontSize: 15,
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    borderLeft: "2px solid var(--accent-lime)",
    paddingLeft: 18,
    marginTop: 28,
    fontStyle: "normal",
  },
  statsCol: {
    background: "var(--surface-deep)",
    border: "var(--border-default)",
    borderRadius: 16,
    padding: 32,
  },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 },
  statTile: {
    padding: "12px 0",
    borderTop: "1px solid rgba(255,255,255,0.06)",
  },
  deltaRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 28,
    paddingTop: 16,
    borderTop: "var(--border-default)",
  },
};
