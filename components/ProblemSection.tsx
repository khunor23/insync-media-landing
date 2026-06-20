"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";
import type { Version } from "./Hero";

type Col = { num: string; title: string; body: string };

const COPY: Record<
  Version,
  { eyebrow: string; cols: Col[] }
> = {
  v1: {
    eyebrow: "A Probléma",
    cols: [
      {
        num: "01",
        title: "Az első másodperc törvénye.",
        body: "A végtelen görgetés korát éljük. Az első másodpercben dől el minden. Ha a hook nem rántja be a nézőt, a tartalmad kuka. Mi nem azért forgatunk, hogy a logód szépen mutasson. Azért csináljuk, hogy határozottan és ellentmondást nem tűrően kisajátítsuk a piacod figyelmét.",
      },
      {
        num: "02",
        title: "Rendszer az üres nézettség felett.",
        body: "Sokan a milliós megtekintéseknek tapsolnak, miközben a kassza üres marad. Mi a tudatosságban hiszünk. A tartalom behozza a figyelmet, a mögé felépített értékesítési stratégia pedig lezárja az eladást. Nem a hype-ot kergetjük; üzletet építünk.",
      },
      {
        num: "03",
        title: "Két piac, egy stratégia.",
        body: "Erdélyből indulva pontosan értjük a magyar és a román piac kulturális kódjait. Anyanyelvi szinten, tudatos jelenléttel és dupla növekedési potenciállal építjük a márkádat.",
      },
    ],
  },
  v2: {
    eyebrow: "A Valóság",
    cols: [
      {
        num: "01",
        title: "Az első másodperc törvénye",
        body: "A végtelen görgetés korát éljük. Az első másodpercben dől el minden. Ha a hook nem rántja be a nézőt, a tartalmad kuka. Mi nem azért forgatunk, hogy a logód szépen mutasson. Azért csináljuk, hogy határozottan és ellentmondást nem tűrően kisajátítsuk a piacod figyelmét.",
      },
      {
        num: "02",
        title: "Rendszer az üres nézettség felett",
        body: "Sokan a milliós megtekintéseknek tapsolnak, miközben a kassza üres marad. Mi a tudatosságban hiszünk. A tartalom behozza a figyelmet, a mögé felépített értékesítési stratégia pedig lezárja az eladást. Nem a hype-ot kergetjük; üzletet építünk.",
      },
      {
        num: "03",
        title: "Két piac, egy stratégia",
        body: "Erdélyből indulva pontosan értjük a magyar és a román piac kulturális kódjait. Anyanyelvi szinten, tudatos jelenléttel és dupla növekedési potenciállal építjük a márkádat.",
      },
    ],
  },
};

export function ProblemSection({ version = "v1" }: { version?: Version }) {
  const c = COPY[version];
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="section" style={{ background: "var(--surface-deep)" }}>
      <div ref={ref} className="container reveal">
        <div className="eyebrow">
          <span className="dash"></span>
          <span className="label">{c.eyebrow}</span>
        </div>
        {version === "v1" ? (
          <h2 className="pb" style={styles.h2v2}>
            A <span className="lime-declass">figyelem</span> a legdrágább valuta.
            <br />
            <span style={{ color: "var(--brand-accent)" }}>
              De mit érsz vele, ha nincs mögötte stratégia?
            </span>
          </h2>
        ) : (
          <h2 className="pb" style={styles.h2v2}>
            A figyelem a legdrágább valuta.
            <br />
            <span style={{ color: "var(--brand-accent)" }}>
              De mit érsz vele, ha{" "}
              <span className="lime-declass">nincs</span> mögötte stratégia?
            </span>
          </h2>
        )}
        <div className="problem-grid">
          {c.cols.map((col) => (
            <ProblemCol
              key={col.num}
              num={col.num}
              title={col.title}
              body={col.body}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemCol({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div style={styles.col}>
      <div
        className="mono"
        style={{
          fontSize: 11,
          color: "var(--text-tertiary)",
          marginBottom: 24,
        }}
      >{`[ ${num} / 03 ]`}</div>
      <h3 className="pb" style={styles.colTitle}>
        {title}
      </h3>
      <p style={styles.colBody}>{body}</p>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  h2: { fontSize: "clamp(40px, 5vw, 72px)", marginBottom: 64, maxWidth: 900 },
  h2v2: {
    fontSize: "clamp(34px, 4.5vw, 60px)",
    marginBottom: 64,
    maxWidth: 980,
    lineHeight: 1.05,
  },
  col: { padding: "32px 0", borderTop: "1px solid var(--surface-subtle)" },
  colTitle: { fontSize: 24, marginBottom: 14, lineHeight: 1.05 },
  colBody: { fontSize: 15, lineHeight: 1.6, color: "var(--text-secondary)" },
};
