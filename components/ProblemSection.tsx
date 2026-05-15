"use client";

import type { CSSProperties } from "react";
import { useReveal } from "@/hooks/useReveal";

export function ProblemSection() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="section" style={{ background: "var(--surface-deep)" }}>
      <div ref={ref} className="container reveal">
        <div className="eyebrow">
          <span className="dash"></span>
          <span className="label">A Probléma</span>
        </div>
        <h2 className="pb" style={styles.h2}>
          A felszerelés <span className="lime-declass">nem</span> számít.
          <br />
          <span style={{ color: "var(--brand-accent)" }}>
            A stratégia igen.
          </span>
        </h2>
        <div className="problem-grid">
          <ProblemCol
            num="01"
            title="A scrollozás brutális"
            body="Az első 1.5 másodpercben dől el minden. Ha a hook nem áll meg a hüvelykujj alatt, a videód nem létezik. Mi a hookkal kezdjük, nem a logóval."
          />
          <ProblemCol
            num="02"
            title="A számok nem hazudnak"
            body="Senki sem azért fizet, hogy szép legyen. Azért fizet, mert működik. Mi a CTR-t és a ROAS-t mutatjuk, nem a B-rollt és a kameramozgást."
          />
          <ProblemCol
            num="03"
            title="A rendszer nyer"
            body="Egy vírusos videó szerencse. Százhúsz heti megjelenés rendszer. Mi a rendszert építjük, nem a szerencsét — és kipróbált keretek között dolgozunk."
          />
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
  col: { padding: "32px 0", borderTop: "1px solid var(--surface-subtle)" },
  colTitle: { fontSize: 24, marginBottom: 14, lineHeight: 1.05 },
  colBody: { fontSize: 15, lineHeight: 1.6, color: "var(--text-secondary)" },
};
