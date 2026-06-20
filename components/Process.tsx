"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

type Step = { n: string; title: string; dur: string; body: string };
type ProcessCopy = {
  eyebrow: string;
  intro: string;
  steps: Step[];
};

const COPY: Record<Version, ProcessCopy> = {
  v1: {
    eyebrow: "Folyamat · Hogyan dolgozunk",
    intro:
      "Pontosan tudod, mit kapsz, mikor, és miért. Nincs mellébeszélés, csak egy letisztult, működő rendszer.",
    steps: [
      {
        n: "01",
        title: "Discovery Call",
        dur: "15 PERC",
        body: "Te beszélsz, mi figyelünk. Megnézzük, tudunk-e értéket teremteni. Ha nem, kerek perec megmondjuk, és nem raboljuk az idődet.",
      },
      {
        n: "02",
        title: "Stratégia",
        dur: "7 — 10 NAP",
        body: "Brand voice, hook-keretek, persona-tárgyalás, content-naptár. Minden döntésnek számszerű indoka van. Te jóváhagyod, mi megcsináljuk.",
      },
      {
        n: "03",
        title: "Forgatás",
        dur: "HAVI 1×",
        body: "Egy összevont nap, 12–16 videóra elég anyag. Zavartalan fókusszal rögzítünk mindent a kampányhoz. Nincs kapkodás, csak céltudatos munka.",
      },
      {
        n: "04",
        title: "Disztribúció",
        dur: "4 CSATORNA",
        body: "TikTok, IG Reels, FB Reels, YT Shorts. Kiszórjuk a tartalmat oda, ahol a figyelem van.",
      },
      {
        n: "05",
        title: "Objektív Mérés",
        dur: "HETI · HAVI",
        body: "Az adatok nem hazudnak. Heti dashboard, havi riport. Ami működik, azt skálázzuk. Ami nem, azt haladéktalanul levágjuk.",
      },
    ],
  },
  v2: {
    eyebrow: "Folyamat · Hogyan dolgozunk",
    intro:
      'A folyamatunk nem titok. Pontosan tudod, mi mikor történik, ki a felelős, és mit kapsz. Ez a "prémium szolgáltatás" — kiszámíthatóság, nem felhajtás.',
    steps: [
      {
        n: "01",
        title: "Discovery Call",
        dur: "15 PERC",
        body: "Te beszélsz, mi figyelünk. Megértjük a márkát, a piacot, a vásárlót. Ha nem illünk össze, az első hívás után megmondjuk. Ha igen — innen indul a rendszer.",
      },
      {
        n: "02",
        title: "Stratégia",
        dur: "7 — 10 NAP",
        body: "Brand voice, hook-keretek, persona-tárgyalás, content-naptár. Minden döntésnek számszerű indoka van. Te jóváhagyod, mi szállítjuk.",
      },
      {
        n: "03",
        title: "Forgatás",
        dur: "HAVI 1×",
        body: "Egy összevont nap, 12 videóra elég anyag. Mi készülünk, te jössz, mi vágjuk. Nincs improvizáció — a stratégia szerint forgatunk.",
      },
      {
        n: "04",
        title: "Megjelenés",
        dur: "4 CSATORNA",
        body: "TikTok, IG Reels, FB Reels, YouTube Shorts. Csatornaspecifikus optimalizálás. Heti minimum 3 megjelenés, mind mérhető.",
      },
      {
        n: "05",
        title: "Mérés & Iteráció",
        dur: "HETI · HAVI",
        body: "Heti dashboard, havi riport. Mi mutatja a CTR-t, a ROAS-t, a hook completion rate-jét. Iterálunk arra, ami működik.",
      },
    ],
  },
};

export function Process({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section
      id="folyamat"
      className="section"
      style={{
        background: "var(--surface-elevated)",
        borderTop: "var(--border-default)",
        borderBottom: "var(--border-default)",
      }}
    >
      <div className="container" ref={ref}>
        <div className="prc-head">
          <div>
            <div className="eyebrow">
              <span className="dash"></span>
              <span className="label">{c.eyebrow}</span>
            </div>
            {version === "v1" ? (
              <h2 className="pb" style={styles.h2}>
                Agilitás és precizitás.
                <br />
                <span style={{ color: "var(--brand-accent)" }}>
                  Felesleges körök nélkül.
                </span>
              </h2>
            ) : (
              <h2 className="pb" style={styles.h2}>
                Öt lépés.
                <br />
                <span style={{ color: "var(--brand-accent)" }}>
                  Egy rendszer.
                </span>
              </h2>
            )}
          </div>
          <p style={styles.intro}>{c.intro}</p>
        </div>

        <div style={styles.steps}>
          {c.steps.map((s) => (
            <div key={s.n} className="prc-step">
              <div className="proc-num">{s.n}</div>
              <div style={styles.stepBody}>
                <div
                  className="mono"
                  style={{
                    fontSize: 10,
                    color: "var(--accent-lime)",
                    letterSpacing: 2,
                    marginBottom: 8,
                  }}
                >
                  {s.dur}
                </div>
                <h3 className="pb" style={styles.stepTitle}>
                  {s.title}
                </h3>
                <p style={styles.stepText}>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 72px)" },
  intro: {
    fontSize: 16,
    lineHeight: 1.65,
    color: "var(--text-secondary)",
    maxWidth: 460,
  },
  steps: { display: "flex", flexDirection: "column", gap: 0 },
  stepBody: { paddingTop: 12 },
  stepTitle: { fontSize: 32, marginBottom: 12, color: "#fff" },
  stepText: {
    fontSize: 15,
    lineHeight: 1.6,
    color: "var(--text-secondary)",
    maxWidth: 640,
  },
};
