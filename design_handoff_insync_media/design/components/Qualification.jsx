/* @jsx React.createElement */

function Qualification() {
  const ref = useReveal();
  const yes = [
    'Számokat akarsz, nem dicséretet.',
    'Hosszú távú együttműködésre nyitott vagy.',
    'A magyar vagy román piacon növekszel.',
    'A márkádat ügynek tekinted, nem mellékprojektnek.',
    'Hajlandó vagy stratégiát követni.'
  ];
  const no = [
    'A "legolcsóbb csomagot" keresed.',
    'Egy hónap alatt vírusos akarsz lenni.',
    'Cinematic stúdió-minőséget vársz.',
    'Nem akarsz beleszólni a stratégiába.',
    'A kontrollt mindenáron magadnál tartod.'
  ];
  return (
    <section className="section" style={{ background: 'var(--surface-deep)' }}>
      <div className="container" ref={ref}>
        <div className="eyebrow"><span className="dash"></span><span className="label">Kvalifikáció · Win-Win Vagy Nincs Deal</span></div>
        <h2 className="pb" style={qStyles.h2}>
          <span className="lime-declass">Nem</span> mindenkinek<br />
          vagyunk. <span style={{color: 'var(--brand-accent)'}}>Csak a komolyaknak.</span>
        </h2>
        <div style={qStyles.grid}>
          <QCol variant="for" title="Ez Neked Van" items={yes} />
          <QCol variant="not" title="Ez Nem Neked Van" items={no} />
        </div>
      </div>
    </section>
  );
}

function QCol({ variant, title, items }) {
  const styleSet = variant === 'for' ? qStyles.forCol : qStyles.notCol;
  const labelColor = variant === 'for' ? 'var(--accent-lime)' : 'var(--text-tertiary)';
  const mark = variant === 'for' ? '✓' : '✗';
  return (
    <div style={styleSet}>
      <div className="mono" style={{ fontSize: 11, letterSpacing: 2.5, color: labelColor, textTransform: 'uppercase', marginBottom: 24 }}>{title}</div>
      <ul style={{ listStyle: 'none' }}>
        {items.map((it, i) => (
          <li key={i} style={qStyles.li}>
            <span style={{ marginRight: 12, color: variant === 'for' ? 'var(--accent-lime)' : 'var(--text-tertiary)', fontWeight: 700 }}>{mark}</span>
            <span style={{ color: variant === 'for' ? '#fff' : 'var(--text-tertiary)' }}>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const qStyles = {
  h2: { fontSize: 'clamp(40px, 5vw, 72px)', marginBottom: 64, maxWidth: 900 },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 },
  forCol: { background: 'var(--brand-primary)', padding: '40px 44px', borderRadius: 24, position: 'relative', overflow: 'hidden' },
  notCol: { background: 'var(--surface-elevated)', border: 'var(--border-default)', padding: '40px 44px', borderRadius: 24 },
  li: { fontSize: 16, lineHeight: 1.55, padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex' }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  qStyles.grid.gridTemplateColumns = '1fr';
  qStyles.forCol.padding = '28px 24px';
  qStyles.notCol.padding = '28px 24px';
}

window.Qualification = Qualification;
