/* @jsx React.createElement */

function Hero() {
  const ref = useReveal();
  return (
    <section style={heroStyles.section}>
      <div className="hero-glow a"></div>
      <div className="hero-glow b"></div>
      <div className="container" style={heroStyles.grid}>
        <div ref={ref} className="reveal">
          <div className="eyebrow"><span className="dash"></span><span className="label">Short-Form Content Stratégia · 2026</span></div>
          <h1 className="pb" style={heroStyles.headline}>
            <span className="lime-declass">Nem</span> tartalmat<br />
            gyártunk.<br />
            <span style={{color: 'var(--brand-accent)'}}>Növekedést szállítunk.</span>
          </h1>
          <p style={heroStyles.lede}>
            Stratégia, ami számokat hoz. Két srác, egy közös cél: hogy a márkád eredményt hozzon. <strong style={{color: '#fff', fontWeight: 600}}>Mi vagyunk a kapu a magyar és román piac között.</strong>
          </p>
          <div style={heroStyles.ctas}>
            <a href="#kapcsolat" className="btn btn-primary">Beszéljünk →</a>
            <a href="#munkak" className="btn btn-ghost">Munkáink ↓</a>
          </div>
          <LiveCounter />
        </div>

        <PhoneCarousel />
      </div>
    </section>
  );
}

function LiveCounter() {
  const [count, setCount] = useState(7);
  useEffect(() => {
    const t = setInterval(() => {
      setCount(c => {
        const drift = Math.random();
        if (drift < 0.15) return Math.max(5, c - 1);
        if (drift > 0.85) return Math.min(11, c + 1);
        return c;
      });
    }, 4200);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
      <div className="live-counter">
        <span className="pulse"></span>
        <span className="mono" style={{ fontSize: 11, color: 'var(--accent-lime)' }}>LIVE · {count} PROJEKT FUT</span>
      </div>
      <span className="mono" style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>NOV 2026 · HU ↔ RO PIAC</span>
    </div>
  );
}

function ProofStack() {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal" style={heroStyles.proof}>
      <ProofCard featured caseLabel="CASE 01" name="Salento Pizza" stats={[{n: '3.2M', l: 'VIEWS / 90 NAP', lime: true}, {n: '+187%', l: 'FOLLOWERS'}]} />
      <ProofCard caseLabel="CASE 02" name="EurocarsCom" stats={[{n: '42', l: 'QUAL. LEADS / HÓ'}, {n: '12X', l: 'ROAS', lime: true}]} />
    </div>
  );
}

function ProofCard({ featured, caseLabel, name, stats }) {
  const bg = featured ? { background: 'var(--brand-primary)' } : { background: 'var(--surface-elevated)', border: 'var(--border-default)' };
  return (
    <a href="#munkak" style={{...heroStyles.proofCard, ...bg, textDecoration: 'none', color: '#fff'}} className="hoverable card">
      <div style={heroStyles.proofTop}>
        <span className="mono" style={{color: 'rgba(255,255,255,0.5)', fontSize: 11}}>{caseLabel}</span>
        <span className="mono" style={{color: 'rgba(255,255,255,0.5)', fontSize: 14}}>↗</span>
      </div>
      <div>
        <div style={heroStyles.proofName}>{name}</div>
        <div style={heroStyles.proofStats}>
          {stats.map((s, i) => (
            <div key={i}>
              <div className={"stat-hero" + (s.lime ? ' lime' : '')}>{s.n}</div>
              <div className="stat-label">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </a>
  );
}

const heroStyles = {
  section: { background: 'var(--gradient-hero)', padding: '160px 0 128px', position: 'relative', overflow: 'hidden' },
  grid: { display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 64, alignItems: 'center', position: 'relative', zIndex: 2 },
  headline: { fontSize: 'clamp(48px, 6vw, 88px)', marginBottom: 32 },
  lede: { fontSize: 18, lineHeight: 1.6, color: 'var(--text-secondary)', maxWidth: 520, marginBottom: 32 },
  ctas: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  proof: { display: 'grid', gridTemplateRows: '1fr 1fr', gap: 16 },
  proofCard: { borderRadius: 20, padding: 28, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 200, cursor: 'pointer' },
  proofTop: { display: 'flex', justifyContent: 'space-between', marginBottom: 12 },
  proofName: { fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600, marginBottom: 16 },
  proofStats: { display: 'flex', gap: 24 }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  heroStyles.grid = { ...heroStyles.grid, gridTemplateColumns: '1fr', gap: 48 };
  heroStyles.section.padding = '120px 0 80px';
}

window.Hero = Hero;
window.ProofStack = ProofStack;
