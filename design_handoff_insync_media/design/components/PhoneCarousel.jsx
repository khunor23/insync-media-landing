/* @jsx React.createElement */

const PHONE_VIDEOS = [
{
  platform: 'TIKTOK',
  handle: '@salentopizza_official',
  brand: 'Salento Pizza',
  hookTop: '3 hónap.',
  hookBottom: '3.2M view.',
  caption: 'Ez történt, amikor abbahagytuk a "csak posztolok" kort.',
  bg: 'linear-gradient(160deg, #2c1410 0%, #5a2818 35%, #1a0e08 100%)',
  accent: 'rgba(220,80,40,0.45)',
  metrics: { likes: '124K', comments: '3.2K', shares: '8.4K' },
  duration: '0:14 / 0:38'
},
{
  platform: 'REELS',
  handle: '@insync_media',
  brand: 'Hunor · Founder POV',
  hookTop: '"A felszerelés',
  hookBottom: 'NEM számít."',
  caption: 'Itt jön a 3 ok, miért nem a kameráért fizetnek →',
  bg: 'linear-gradient(180deg, #0a0e1a 0%, #1a2540 50%, #0a0e1a 100%)',
  accent: 'rgba(60,90,160,0.55)',
  metrics: { likes: '48.2K', comments: '1.4K', shares: '6.8K' },
  duration: '0:08 / 0:44'
},
{
  platform: 'FB REELS',
  handle: 'Weldmaster Kft.',
  brand: 'B2B / Ipari',
  hookTop: '12X',
  hookBottom: 'ROAS.',
  caption: 'Ipari gépek, B2B, "drága klikk" piac. Mégis működik.',
  bg: 'linear-gradient(165deg, #0a1f3a 0%, #1e3a6f 50%, #050d1a 100%)',
  accent: 'rgba(74,158,255,0.5)',
  metrics: { likes: '12.8K', comments: '420', shares: '1.9K' },
  duration: '0:22 / 0:52'
},
{
  platform: 'TIKTOK',
  handle: '@eurocarscom',
  brand: 'EurocarsCom',
  hookTop: '42 lead /',
  hookBottom: 'havonta.',
  caption: 'Autókereskedés. Korábban 4-5 érdeklődő. Most: 42.',
  bg: 'linear-gradient(170deg, #1a1410 0%, #3a2418 40%, #0a0604 100%)',
  accent: 'rgba(180,140,80,0.5)',
  metrics: { likes: '67.4K', comments: '892', shares: '2.4K' },
  duration: '0:11 / 0:29'
}];


function PhoneCarousel() {
  const [idx, setIdx] = useState(0);
  const [hover, setHover] = useState(false);
  const total = PHONE_VIDEOS.length;

  const go = (delta) => setIdx((i) => (i + delta + total) % total);

  // auto-cycle
  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % total), 5500);
    return () => clearInterval(t);
  }, [hover, total]);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      style={pcStyles.stage}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}>

      <div style={pcStyles.scene}>
        {PHONE_VIDEOS.map((v, i) => {
          // position relative to current index — supports infinite carousel
          let offset = i - idx;
          // wrap to shortest path
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const abs = Math.abs(offset);
          const visible = abs <= 2;
          if (!visible) return null;

          // depth-based transforms
          const translateY = offset * 38; // vertical stagger
          const translateZ = -abs * 180; // depth
          const rotateX = offset * -8; // tilt forward/back
          const scale = 1 - abs * 0.12;
          const opacity = abs === 0 ? 1 : abs === 1 ? 0.5 : 0.18;
          const blur = abs === 0 ? 0 : abs === 1 ? 1.5 : 4;
          const zIndex = 10 - abs;

          return (
            <div
              key={i}
              style={{
                ...pcStyles.phone,
                transform: `translate(-50%, -50%) translateY(${translateY}px) translateZ(${translateZ}px) rotateX(${rotateX}deg)  scale(${scale})`,
                opacity,
                filter: `blur(${blur}px)`,
                zIndex,
                pointerEvents: abs === 0 ? 'auto' : 'none',
                transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease, filter 0.5s ease'
              }}>

              <PhoneVideo data={v} active={abs === 0} />
            </div>);

        })}
      </div>

      {/* Up arrow */}
      <button
        aria-label="Előző videó"
        onClick={() => go(-1)}
        style={{ ...pcStyles.navBtn, top: 12 }}
        className="phone-nav-btn">

        ↑
      </button>

      {/* Down arrow */}
      <button
        aria-label="Következő videó"
        onClick={() => go(1)}
        style={{ ...pcStyles.navBtn, bottom: 12 }}
        className="phone-nav-btn">

        ↓
      </button>

      {/* Index pills */}
      <div style={pcStyles.pills}>
        {PHONE_VIDEOS.map((_, i) =>
        <button
          key={i}
          aria-label={`Videó ${i + 1}`}
          onClick={() => setIdx(i)}
          style={{
            ...pcStyles.pill,
            background: i === idx ? 'var(--accent-lime)' : 'rgba(255,255,255,0.2)',
            width: i === idx ? 22 : 8
          }} />)}


      </div>

      {/* Counter */}
      <div style={pcStyles.counter}>
        <span className="mono" style={{ fontSize: 10, color: 'var(--accent-lime)', letterSpacing: 2 }}>
          {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>);

}

function PhoneVideo({ data, active }) {
  return (
    <div style={pcStyles.frame}>
      <div style={pcStyles.notch}></div>
      <div style={pcStyles.screen}>
        <div style={{ ...pcStyles.statusBar }}>
          <span className="mono" style={{ fontSize: 9, color: '#fff' }}>16:12</span>
          <span style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span style={{ fontSize: 8, color: '#fff' }}>●●●●</span>
            <span style={{ fontSize: 8, color: '#fff' }}>📶</span>
            <span style={{ fontSize: 8, color: '#fff' }}>🔋</span>
          </span>
        </div>

        {/* Platform badge */}
        <div style={pcStyles.platformRow}>
          <div style={pcStyles.platformChip}>
            <span style={{ fontSize: 10, color: '#fff', fontWeight: 700, letterSpacing: 1 }}>{data.platform}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ fontSize: 10, color: '#fff', fontWeight: 700, lineHeight: 1.2 }}>{data.handle}</div>
            <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.55)' }}>{data.brand}</div>
          </div>
        </div>

        {/* Video body */}
        <div style={{ position: 'relative', flex: 1, background: data.bg, overflow: 'hidden' }}>
          {/* radial accent */}
          <div style={{ position: 'absolute', top: '20%', left: '-10%', right: '-10%', height: '70%', background: `radial-gradient(ellipse at center, ${data.accent} 0%, transparent 60%)` }}></div>

          {/* Subject placeholder — abstract figure */}
          <div style={pcStyles.subject}>
            <svg viewBox="0 0 100 160" style={{ width: '60%', height: '70%', opacity: 0.35 }}>
              <ellipse cx="50" cy="38" rx="18" ry="22" fill="#fff" />
              <path d="M 18 160 Q 18 90, 50 80 Q 82 90, 82 160 Z" fill="#fff" />
            </svg>
          </div>

          {/* Hook */}
          <div style={{ position: 'absolute', top: 18, left: 12, right: 12, zIndex: 2 }}>
            <div style={{ display: 'inline-block', background: '#fff', color: '#000', fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 18, lineHeight: 1, padding: '4px 8px', textTransform: 'uppercase', marginBottom: 4 }}>
              {data.hookTop}
            </div>
            <div>
              <span style={{ display: 'inline-block', background: 'var(--accent-lime)', color: '#000', fontFamily: 'var(--font-heading)', fontWeight: 900, fontSize: 22, lineHeight: 1, padding: '4px 8px', textTransform: 'uppercase' }}>
                {data.hookBottom}
              </span>
            </div>
          </div>

          {/* Bottom caption */}
          <div style={{ position: 'absolute', bottom: 56, left: 12, right: 50, zIndex: 2 }}>
            <div style={{ fontSize: 10, color: '#fff', lineHeight: 1.4, marginBottom: 6 }}>
              {data.caption}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: 'rgba(255,255,255,0.85)' }}>
              <span>♪</span>
              <span style={{ fontSize: 8 }}>eredeti hang — {data.brand}</span>
            </div>
          </div>

          {/* Right action rail */}
          <div style={pcStyles.rail}>
            <RailIcon icon="♥" n={data.metrics.likes} color="#FF3B5C" active={active} />
            <RailIcon icon="💬" n={data.metrics.comments} active={active} />
            <RailIcon icon="↗" n={data.metrics.shares} active={active} />
          </div>

          {/* Progress */}
          <div style={pcStyles.progressWrap}>
            <div style={{ ...pcStyles.progressBar, width: active ? '38%' : '20%' }}></div>
          </div>
          <div style={{ position: 'absolute', bottom: 18, right: 12, zIndex: 2 }}>
            <span className="mono" style={{ fontSize: 8, color: 'rgba(255,255,255,0.7)' }}>{data.duration}</span>
          </div>
        </div>

        {/* Bottom tab bar */}
        <div style={pcStyles.tabBar}>
          {[
          { l: 'Home', a: true },
          { l: 'Discover' },
          { l: '+', plus: true },
          { l: 'Inbox' },
          { l: 'Me' }].
          map((t, i) =>
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, opacity: t.a ? 1 : 0.55 }}>
              {t.plus ?
            <span style={{ background: 'var(--accent-lime)', color: '#000', width: 24, height: 14, borderRadius: 3, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 900, lineHeight: 1 }}>+</span> :

            <span style={{ width: 14, height: 14, border: '1px solid #fff', borderRadius: 2 }}></span>
            }
              <span style={{ fontSize: 7, color: '#fff' }}>{t.l}</span>
            </div>
          )}
        </div>
      </div>
    </div>);

}

function RailIcon({ icon, n, color, active }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <span style={{ fontSize: 16, color: color || '#fff', filter: active ? 'drop-shadow(0 0 8px rgba(255,255,255,0.3))' : 'none' }}>{icon}</span>
      <span className="mono" style={{ fontSize: 7, color: '#fff', fontWeight: 600 }}>{n}</span>
    </div>);

}

const pcStyles = {
  stage: {
    position: 'relative',
    height: 560,
    width: '100%',
    perspective: 1400,
    perspectiveOrigin: 'center center'
  },
  scene: {
    position: 'absolute',
    inset: 0,
    transformStyle: 'preserve-3d'
  },
  phone: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 240,
    height: 480,
    transformStyle: 'preserve-3d',
    willChange: 'transform, opacity'
  },
  frame: {
    position: 'relative',
    width: '100%',
    height: '100%',
    background: '#0a0a0a',
    borderRadius: 32,
    border: '2px solid #1a1a1a',
    boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), inset 0 0 0 1px rgba(255,255,255,0.05)',
    overflow: 'hidden',
    padding: 4
  },
  notch: {
    position: 'absolute',
    top: 8,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 70,
    height: 18,
    background: '#000',
    borderRadius: 14,
    zIndex: 10
  },
  screen: {
    width: '100%',
    height: '100%',
    background: '#000',
    borderRadius: 28,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column'
  },
  statusBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 18px 4px',
    flexShrink: 0
  },
  platformRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '6px 12px 8px',
    borderBottom: '0.5px solid rgba(255,255,255,0.08)',
    flexShrink: 0
  },
  platformChip: {
    background: 'rgba(255,255,255,0.08)',
    border: '0.5px solid rgba(255,255,255,0.18)',
    borderRadius: 4,
    padding: '3px 6px',
    flexShrink: 0
  },
  subject: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingBottom: 80
  },
  rail: {
    position: 'absolute',
    right: 6,
    bottom: 70,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    alignItems: 'center',
    zIndex: 2
  },
  progressWrap: {
    position: 'absolute',
    bottom: 32,
    left: 12,
    right: 12,
    height: 2,
    background: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    zIndex: 2
  },
  progressBar: {
    height: '100%',
    background: 'var(--accent-lime)',
    borderRadius: 2,
    transition: 'width 4s linear'
  },
  tabBar: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '6px 8px 10px',
    background: '#0a0a0a',
    borderTop: '0.5px solid rgba(255,255,255,0.08)',
    flexShrink: 0
  },
  navBtn: {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 40,
    height: 40,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.06)',
    border: '0.5px solid rgba(255,255,255,0.18)',
    color: '#fff',
    fontSize: 18,
    fontFamily: 'var(--font-mono)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(12px)',
    zIndex: 20,
    transition: 'all 0.25s ease'
  },
  scribble: {
    position: 'absolute',
    bottom: 60,
    left: -10,
    display: 'flex',
    alignItems: 'center',
    color: '#fff',
    pointerEvents: 'none',
    zIndex: 15
  },
  scribbleText: {
    fontFamily: 'var(--font-body)',
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    fontStyle: 'italic',
    fontWeight: 400,
    letterSpacing: '0.5px'
  },
  pills: {
    position: 'absolute',
    left: '50%',
    bottom: -28,
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: 6,
    zIndex: 20
  },
  pill: {
    height: 4,
    borderRadius: 2,
    border: 0,
    cursor: 'pointer',
    padding: 0,
    transition: 'all 0.4s ease'
  },
  counter: {
    position: 'absolute',
    top: 60,
    right: -8,
    transform: 'rotate(90deg)',
    transformOrigin: 'right top',
    zIndex: 20
  }
};

if (window.matchMedia('(max-width: 880px)').matches) {
  pcStyles.stage.height = 520;
  pcStyles.phone.width = 210;
  pcStyles.phone.height = 420;
  pcStyles.scribble.bottom = 40;
}

window.PhoneCarousel = PhoneCarousel;
