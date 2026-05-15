/* @jsx React.createElement */

function ProblemSection() {
  const ref = useReveal();
  return (
    <section className="section" style={{ background: 'var(--surface-deep)' }}>
      <div ref={ref} className="container reveal">
        <div className="eyebrow"><span className="dash"></span><span className="label">A Probléma</span></div>
        <h2 className="pb" style={pStyles.h2}>
          A felszerelés <span className="lime-declass">nem</span> számít.<br />
          <span style={{color: 'var(--brand-accent)'}}>A stratégia igen.</span>
        </h2>
        <div style={pStyles.grid}>
          <ProblemCol num="01" title="A scrollozás brutális" body="Az első 1.5 másodpercben dől el minden. Ha a hook nem áll meg a hüvelykujj alatt, a videód nem létezik. Mi a hookkal kezdjük, nem a logóval." />
          <ProblemCol num="02" title="A számok nem hazudnak" body="Senki sem azért fizet, hogy szép legyen. Azért fizet, mert működik. Mi a CTR-t és a ROAS-t mutatjuk, nem a B-rollt és a kameramozgást." />
          <ProblemCol num="03" title="A rendszer nyer" body="Egy vírusos videó szerencse. Százhúsz heti megjelenés rendszer. Mi a rendszert építjük, nem a szerencsét — és kipróbált keretek között dolgozunk." />
        </div>
      </div>
    </section>
  );
}

function ProblemCol({ num, title, body }) {
  return (
    <div style={pStyles.col}>
      <div className="mono" style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 24 }}>{`[ ${num} / 03 ]`}</div>
      <h3 className="pb" style={pStyles.colTitle}>{title}</h3>
      <p style={pStyles.colBody}>{body}</p>
    </div>
  );
}

const pStyles = {
  h2: { fontSize: 'clamp(40px, 5vw, 72px)', marginBottom: 64, maxWidth: 900 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 },
  col: { padding: '32px 0', borderTop: '1px solid var(--surface-subtle)' },
  colTitle: { fontSize: 24, marginBottom: 14, lineHeight: 1.05 },
  colBody: { fontSize: 15, lineHeight: 1.6, color: 'var(--text-secondary)' }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  pStyles.grid = { ...pStyles.grid, gridTemplateColumns: '1fr', gap: 0 };
}

window.ProblemSection = ProblemSection;
