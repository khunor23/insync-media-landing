/* @jsx React.createElement */

function QuoteSection() {
  const ref = useReveal();
  return (
    <section className="section" style={{ background: 'var(--surface-deep)', padding: '64px 0' }}>
      <div className="container" ref={ref} style={{ maxWidth: 1100 }}>
        <div className="card gradient-strip" style={qsStyles.card}>
          <div>
            <div style={qsStyles.mark}>"</div>
            <p style={qsStyles.body}>
              Egy csere akkor korrekt, ha legalább tisztességes vagy bőséges. Win-win, vagy nincs deal.
            </p>
            <div style={qsStyles.auth}>
              <div style={qsStyles.av}>HK</div>
              <div>
                <div style={{ fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 16, color: '#fff' }}>Kádár Hunor-Attila</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>FOUNDER · INSYNC MEDIA</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const qsStyles = {
  card: { padding: '48px 56px' },
  grid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 48, alignItems: 'start' },
  mark: { fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 96, color: 'var(--accent-lime)', lineHeight: 0.6, marginBottom: 8 },
  body: { fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 24, lineHeight: 1.45, marginBottom: 32, color: '#fff' },
  auth: { display: 'flex', alignItems: 'center', gap: 14 },
  av: { width: 44, height: 44, borderRadius: '50%', background: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 14, color: '#fff' },
  right: { paddingTop: 12 }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  qsStyles.grid.gridTemplateColumns = '1fr';
  qsStyles.grid.gap = 32;
  qsStyles.card.padding = '32px 28px';
  qsStyles.body.fontSize = 19;
}

window.QuoteSection = QuoteSection;
