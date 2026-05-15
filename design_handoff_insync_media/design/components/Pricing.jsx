/* @jsx React.createElement */

function Pricing() {
  const ref = useReveal();
  return (
    <section id="csomagok" className="section" style={{ background: 'var(--surface-deep)' }}>
      <div className="container" ref={ref}>
        <div style={prStyles.head}>
          <div>
            <div className="eyebrow"><span className="dash"></span><span className="label">Hogyan Dolgozunk Együtt</span></div>
            <h2 className="pb" style={prStyles.h2}>Egy csomag.<br /><span style={{color:'var(--brand-accent)'}}>Mindenre, ami kell.</span></h2>
          </div>
          <p style={prStyles.intro}>
            Nem hirdetünk árlistát. Minden márkának más a piaca, más a kohorsza, más a célja. Az árazást a discovery hívás után kapod — átlátható, korrekt, és csak akkor, ha mindketten azt érezzük, megéri.
          </p>
        </div>

        <div className="card gradient-strip" style={prStyles.card}>
          <div style={prStyles.cardGrid}>
            <div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 14 }}>FULL SHORT-FORM SYSTEM</div>
              <h3 className="pb" style={{ fontSize: 'clamp(32px, 3.6vw, 44px)', marginBottom: 24 }}>Stratégia + Rendszer<br />+ Eredmény</h3>
              <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-secondary)', marginBottom: 32, maxWidth: 520 }}>
                Komplex short-form rendszer. Stratégia, gyártás, kampánymenedzsment, mérés. Magyar és román piacra szabva.
              </p>

              <div style={prStyles.cols}>
                <PCol title="Amit Kapsz" items={[
                  '12 short videó / hó',
                  '48 megjelenés (TikTok / IG / FB / YT)',
                  'Hirdetés-optimalizált felépítés',
                  'Tartalomnaptár + brand stratégia',
                  'Havi eredményriport'
                ]} />
                <PCol title="Bónusz" blue items={[
                  'TikTok kampánymenedzsment',
                  'Ad-creative szettek',
                  'Heti 1 stratégia call',
                  'Founder-led credibility design'
                ]} />
              </div>

              <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="#kapcsolat" className="btn btn-primary">Beszéljünk →</a>
                <a href="#faq" className="btn btn-ghost">GY.I.K.</a>
              </div>
            </div>

            <div style={prStyles.priceBlock}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 24 }}>EGYEDI ÁRAJÁNLAT</div>
              <div className="pb" style={prStyles.bigType}>
                Kapsz<br />
                <span style={{ color: 'var(--brand-accent)' }}>egy</span><br />
                ajánlatot.
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55, marginTop: 24, marginBottom: 24 }}>
                Discovery hívás után, a te piacodra szabva. Nincs sablonár — mert nincs sablonpiac sem.
              </p>
              <div style={prStyles.bonusBox}>
                <span style={prStyles.bonusTag}>Bónusz</span>
                <span style={{ fontSize: 13, color: '#fff' }}>Első hónap stratégia: free</span>
              </div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 24, lineHeight: 1.7 }}>
                MIN. 3 HÓ ELKÖTELEZETTSÉG<br />HAVI ELSZÁMOLÁS · KORREKT<br />WIN-WIN · VAGY NINCS DEAL
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PCol({ title, items, blue }) {
  return (
    <div>
      <div style={prStyles.colHd}>{title}</div>
      <ul style={{ listStyle: 'none' }}>
        {items.map((it, i) => (
          <li key={i} style={prStyles.li}>
            <span style={{ color: blue ? 'var(--brand-accent)' : '#fff', marginRight: 10 }}>▸</span>
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const prStyles = {
  head: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'end', marginBottom: 48 },
  h2: { fontSize: 'clamp(40px, 5vw, 64px)' },
  intro: { fontSize: 16, lineHeight: 1.65, color: 'var(--text-secondary)', maxWidth: 460 },
  card: { padding: 48 },
  cardGrid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 48, alignItems: 'start' },
  cols: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 },
  colHd: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--brand-accent)', paddingBottom: 8, borderBottom: 'var(--border-default)', marginBottom: 12 },
  li: { padding: '8px 0', display: 'flex' },
  priceBlock: { background: 'var(--surface-deep)', border: 'var(--border-default)', borderRadius: 16, padding: 32 },
  bigType: { fontSize: 'clamp(40px, 4vw, 56px)', lineHeight: 0.95 },
  bonusBox: { background: 'rgba(30,64,175,0.15)', border: '1px solid var(--brand-deep)', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10 },
  bonusTag: { background: 'var(--brand-primary)', color: '#fff', fontFamily: 'var(--font-body)', fontWeight: 900, fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', padding: '4px 8px', borderRadius: 6 }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  prStyles.head.gridTemplateColumns = '1fr';
  prStyles.head.gap = 24;
  prStyles.cardGrid.gridTemplateColumns = '1fr';
  prStyles.card.padding = 24;
  prStyles.cols.gridTemplateColumns = '1fr';
}

window.Pricing = Pricing;
