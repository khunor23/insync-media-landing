/* @jsx React.createElement */

const STEPS = [
  {
    n: '01',
    title: 'Discovery Call',
    dur: '15 PERC',
    body: 'Te beszélsz, mi figyelünk. Megértjük a márkát, a piacot, a vásárlót. Ha nem illünk össze, megmondjuk — kávét fizetünk.'
  },
  {
    n: '02',
    title: 'Stratégia',
    dur: '7 — 10 NAP',
    body: 'Brand voice, hook-keretek, persona-tárgyalás, content-naptár. Minden döntésnek számszerű indoka van. Te jóváhagyod, mi szállítjuk.'
  },
  {
    n: '03',
    title: 'Forgatás',
    dur: 'HAVI 1×',
    body: 'Egy összevont nap, 12 videóra elég anyag. Mi készülünk, te jössz, mi vágjuk. Nincs improvizáció — a stratégia szerint forgatunk.'
  },
  {
    n: '04',
    title: 'Megjelenés',
    dur: '4 CSATORNA',
    body: 'TikTok, IG Reels, FB Reels, YouTube Shorts. Csatornaspecifikus optimalizálás. Heti minimum 3 megjelenés, mind mérhető.'
  },
  {
    n: '05',
    title: 'Mérés & Iteráció',
    dur: 'HETI · HAVI',
    body: 'Heti dashboard, havi riport. Mi mutatja a CTR-t, a ROAS-t, a hook completion rate-jét. Iterálunk arra, ami működik.'
  }
];

function Process() {
  const ref = useReveal();
  return (
    <section id="folyamat" className="section" style={{ background: 'var(--surface-elevated)', borderTop: 'var(--border-default)', borderBottom: 'var(--border-default)' }}>
      <div className="container" ref={ref}>
        <div style={prcStyles.head}>
          <div>
            <div className="eyebrow"><span className="dash"></span><span className="label">Folyamat · Hogyan dolgozunk</span></div>
            <h2 className="pb" style={prcStyles.h2}>
              Öt lépés.<br />
              <span style={{color:'var(--brand-accent)'}}>Egy rendszer.</span>
            </h2>
          </div>
          <p style={prcStyles.intro}>
            A folyamatunk nem titok. Pontosan tudod, mi mikor történik, ki a felelős, és mit kapsz. Ez a "prémium szolgáltatás" — kiszámíthatóság, nem felhajtás.
          </p>
        </div>

        <div style={prcStyles.steps}>
          {STEPS.map((s, i) => (
            <div key={s.n} style={prcStyles.step}>
              <div className="proc-num">{s.n}</div>
              <div style={prcStyles.stepBody}>
                <div className="mono" style={{ fontSize: 10, color: 'var(--accent-lime)', letterSpacing: 2, marginBottom: 8 }}>{s.dur}</div>
                <h3 className="pb" style={prcStyles.stepTitle}>{s.title}</h3>
                <p style={prcStyles.stepText}>{s.body}</p>
              </div>
              {i < STEPS.length - 1 && <div style={prcStyles.connector}></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const prcStyles = {
  head: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'end', marginBottom: 64 },
  h2: { fontSize: 'clamp(40px, 5vw, 72px)' },
  intro: { fontSize: 16, lineHeight: 1.65, color: 'var(--text-secondary)', maxWidth: 460 },
  steps: { display: 'flex', flexDirection: 'column', gap: 0 },
  step: { display: 'grid', gridTemplateColumns: '180px 1fr', gap: 48, padding: '32px 0', borderTop: 'var(--border-default)', position: 'relative', alignItems: 'start' },
  stepBody: { paddingTop: 12 },
  stepTitle: { fontSize: 32, marginBottom: 12, color: '#fff' },
  stepText: { fontSize: 15, lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: 640 },
  connector: { display: 'none' }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  prcStyles.head.gridTemplateColumns = '1fr';
  prcStyles.head.gap = 24;
  prcStyles.step.gridTemplateColumns = '80px 1fr';
  prcStyles.step.gap = 24;
}

window.Process = Process;
