/* @jsx React.createElement */

function FinalCTA() {
  const ref = useReveal();
  return (
    <section id="kapcsolat" className="section" style={{ background: 'var(--gradient-hero)', textAlign: 'center', padding: '128px 0', position: 'relative', overflow: 'hidden' }}>
      <div className="hero-glow a" style={{ top: '-300px', right: '-200px' }}></div>
      <div className="container" ref={ref} style={{ maxWidth: 900, position: 'relative', zIndex: 2 }}>
        <div className="eyebrow center"><span className="dash"></span><span className="label">Itt Kezdődik</span></div>
        <h2 className="pb" style={fcStyles.h2}>
          Beszéljünk a<br /><span style={{ color: 'var(--brand-accent)' }}>márkádról.</span>
        </h2>
        <p style={fcStyles.lede}>
          15 perc. Te beszélsz, mi figyelünk. Ha nem illünk össze, megmondjuk. Ha igen — építünk valamit, ami működik.
        </p>
        <div style={fcStyles.ctas}>
          <a href="https://calendly.com/insyncmedia/discovery" target="_blank" rel="noopener" className="btn btn-primary">Foglalj 15 percet →</a>
          <a href="mailto:info@insyncmedia.eu" className="btn btn-ghost">info@insyncmedia.eu</a>
        </div>
        <div style={fcStyles.metaRow}>
          <div style={fcStyles.metaCol}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--accent-lime)', letterSpacing: 2 }}>VÁLASZIDŐ</div>
            <div style={{ fontSize: 14, color: '#fff', marginTop: 6 }}>&lt; 24 óra</div>
          </div>
          <div style={fcStyles.metaCol}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--accent-lime)', letterSpacing: 2 }}>HÍVÁS HOSSZA</div>
            <div style={{ fontSize: 14, color: '#fff', marginTop: 6 }}>15 perc</div>
          </div>
          <div style={fcStyles.metaCol}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--accent-lime)', letterSpacing: 2 }}>KÖTELEZETTSÉG</div>
            <div style={{ fontSize: 14, color: '#fff', marginTop: 6 }}>Nincs.</div>
          </div>
        </div>
      </div>
    </section>);

}

function Footer() {
  const [email, setEmail] = useState('');
  const [sub, setSub] = useState(false);
  return (
    <footer style={ftStyles.footer}>
      <div className="container">
        <div style={ftStyles.topRow}>
          <div style={{ maxWidth: 380 }}>
            <img src="assets/insync-media-white-trimmed.png" alt="INSYNC MEDIA" style={{ height: 26, marginBottom: 18 }} />
            <p className="mono" style={{ fontSize: 11, color: 'var(--text-tertiary)', lineHeight: 1.7 }}>
              STRATÉGIA · SZÁMOK · RENDSZER<br />
              KAPU A HU ↔ RO PIAC KÖZÖTT · 2023 ÓTA
            </p>
          </div>
          <div style={ftStyles.newsletter}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--accent-lime)', letterSpacing: 2.5, marginBottom: 12 }}>HASZNOS</div>
            <h3 className="pb" style={{ fontSize: 22, marginBottom: 14, color: "rgb(255, 255, 255)" }}>Havonta egy email.<br /><span style={{ color: 'rgb(59, 130, 246)' }}>Csak ami működik.</span></h3>
            <form style={ftStyles.form} onSubmit={(e) => {e.preventDefault();if (email) {setSub(true);}}}>
              <input
                type="email"
                placeholder="email@cimed.hu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={ftStyles.input}
                aria-label="Email cím" />
              
              <button type="submit" className="btn btn-lime" style={{ minWidth: 130, justifyContent: 'center' }}>
                {sub ? 'Köszi!' : 'Feliratkozom →'}
              </button>
            </form>
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-tertiary)', marginTop: 12 }}>NINCS SPAM. CSAK SZÁMOK ÉS RENDSZER.</div>
          </div>
        </div>

        <div style={ftStyles.fGrid}>
          <div>
            <div style={ftStyles.fHd}>Kapcsolat</div>
            <a href="mailto:info@insyncmedia.eu" style={ftStyles.fLink}>info@insyncmedia.eu</a>
            <a href="tel:+40759465388" style={ftStyles.fLink}>+40 759 465 388</a>
            <a href="#kapcsolat" style={ftStyles.fLink}>Foglalj hívást ↗</a>
          </div>
          <div>
            <div style={ftStyles.fHd}>Social</div>
            <a href="https://instagram.com/insyncmedia_agency" target="_blank" rel="noopener" style={ftStyles.fLink}>Instagram ↗</a>
            <a href="https://tiktok.com/@insync_media" target="_blank" rel="noopener" style={ftStyles.fLink}>TikTok ↗</a>
            <a href="#" style={ftStyles.fLink}>YouTube Shorts ↗</a>
          </div>
          <div>
            <div style={ftStyles.fHd}>Oldal</div>
            <a href="#munkak" style={ftStyles.fLink}>Munkáink</a>
            <a href="#kik-vagyunk" style={ftStyles.fLink}>Kik vagyunk</a>
            <a href="#folyamat" style={ftStyles.fLink}>Folyamat</a>
            <a href="#faq" style={ftStyles.fLink}>GY.I.K.</a>
          </div>
          <div>
            <div style={ftStyles.fHd}>Jogi</div>
            <a href="#" style={ftStyles.fLink}>Adatkezelési tájékoztató</a>
            <a href="#" style={ftStyles.fLink}>Általános Szerződési Feltételek</a>
            <a href="#" style={ftStyles.fLink}>Cookie szabályzat</a>
            <a href="#" style={ftStyles.fLink}>Impresszum</a>
          </div>
        </div>

        <div style={ftStyles.copy}>
          <span className="mono" style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>© 2026 INSYNC MEDIA · INSYNCMEDIA.EU</span>

        </div>
      </div>
    </footer>);}

const fcStyles = {
  h2: { fontSize: 'clamp(56px, 7vw, 112px)', marginBottom: 32 },
  lede: { fontSize: 18, lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: 40, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' },
  ctas: { display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' },
  metaRow: { display: 'flex', gap: 48, justifyContent: 'center', marginTop: 64, paddingTop: 32, borderTop: '0.5px solid rgba(255,255,255,0.1)', flexWrap: 'wrap' },
  metaCol: {}
};

const ftStyles = {
  footer: { background: 'var(--surface-elevated)', borderTop: 'var(--border-default)', padding: '80px 0 24px' },
  topRow: { display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, paddingBottom: 56, borderBottom: 'var(--border-default)', marginBottom: 56, alignItems: 'start' },
  newsletter: {},
  form: { display: 'flex', gap: 8, alignItems: 'center' },
  input: { flex: 1, background: 'var(--surface-deep)', border: 'var(--border-default)', borderRadius: 999, padding: '12px 20px', color: '#fff', fontFamily: 'var(--font-body)', fontSize: 14, outline: 'none', minWidth: 0 },
  fGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32, marginBottom: 56 },
  fHd: { fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--brand-accent)', marginBottom: 18 },
  fLink: { display: 'block', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: 14, padding: '5px 0' },
  copy: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: 24, borderTop: 'var(--border-default)', flexWrap: 'wrap', gap: 24 }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  ftStyles.topRow.gridTemplateColumns = '1fr';
  ftStyles.topRow.gap = 40;
  ftStyles.fGrid.gridTemplateColumns = '1fr 1fr';
  ftStyles.form.flexWrap = 'wrap';
  fcStyles.metaRow.gap = 32;
}

window.FinalCTA = FinalCTA;
window.Footer = Footer;