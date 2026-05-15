/* @jsx React.createElement */
const { useState, useEffect, useRef } = React;

/* ============================================================
   useReveal — IntersectionObserver helper for fade-in-up
   ============================================================ */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { el.classList.add('in'); io.unobserve(el); } });
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
window.useReveal = useReveal;

/* ============================================================
   Nav — sticky with scroll-state, hamburger on mobile
   ============================================================ */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links = [
    { href: '#munkak', label: 'Munkáink' },
    { href: '#kik-vagyunk', label: 'Kik vagyunk' },
    { href: '#folyamat', label: 'Folyamat' },
    { href: '#kapcsolat', label: 'Kapcsolat' }
  ];
  return (
    <nav className={'nav-root' + (scrolled ? ' scrolled' : '')}>
      <div className="container" style={navStyles.row}>
        <a href="#" style={navStyles.brand} aria-label="INSYNC MEDIA — home">
          <img src="assets/insync-media-white-trimmed.png" alt="INSYNC MEDIA" style={navStyles.logo} />
        </a>
        <div style={navStyles.links} className="hide-mobile">
          {links.map(l => <a key={l.href} href={l.href} style={navStyles.link} onMouseEnter={(e)=>e.target.style.color='#fff'} onMouseLeave={(e)=>e.target.style.color='rgba(255,255,255,0.65)'}>{l.label}</a>)}
        </div>
        <a href="#kapcsolat" className="btn btn-primary hide-mobile">Beszéljünk →</a>
        <button className="show-mobile" onClick={()=>setMobileOpen(true)} style={navStyles.hamb} aria-label="Menü">
          <span style={navStyles.hambBar}></span>
          <span style={navStyles.hambBar}></span>
          <span style={navStyles.hambBar}></span>
        </button>
      </div>
      {mobileOpen && (
        <div style={navStyles.mobileSheet}>
          <div style={navStyles.mobileTop}>
            <img src="assets/insync-media-white-trimmed.png" alt="INSYNC MEDIA" style={navStyles.logo} />
            <button onClick={()=>setMobileOpen(false)} style={navStyles.close} aria-label="Bezárás">✕</button>
          </div>
          <div style={navStyles.mobileLinks}>
            {links.map(l => (
              <a key={l.href} href={l.href} style={navStyles.mobileLink} onClick={()=>setMobileOpen(false)}>
                <span className="mono" style={{ color: 'var(--text-tertiary)', fontSize: 11, marginRight: 16 }}>0{links.indexOf(l)+1}</span>
                {l.label}
              </a>
            ))}
          </div>
          <div style={{ padding: 24 }}>
            <a href="#kapcsolat" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={()=>setMobileOpen(false)}>Beszéljünk →</a>
          </div>
        </div>
      )}
    </nav>
  );
}

const navStyles = {
  row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 32px' },
  brand: { color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center' },
  logo: { height: 24, width: 'auto', display: 'block' },
  links: { display: 'flex', gap: 32 },
  link: { color: 'rgba(255,255,255,0.65)', textDecoration: 'none', fontSize: 14, fontWeight: 500, transition: 'color 200ms' },
  hamb: { background: 'transparent', border: 'none', cursor: 'pointer', padding: 8, display: 'flex', flexDirection: 'column', gap: 5 },
  hambBar: { display: 'block', width: 22, height: 1.5, background: '#fff' },
  mobileSheet: { position: 'fixed', inset: 0, background: 'var(--surface-deep)', zIndex: 200, display: 'flex', flexDirection: 'column' },
  mobileTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', borderBottom: 'var(--border-default)' },
  close: { background: 'transparent', border: 'none', color: '#fff', fontSize: 22, cursor: 'pointer' },
  mobileLinks: { flex: 1, padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: 4 },
  mobileLink: { fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 32, letterSpacing: '-0.03em', textTransform: 'uppercase', color: '#fff', textDecoration: 'none', padding: '14px 0', borderBottom: '0.5px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'baseline' }
};

window.Nav = Nav;
