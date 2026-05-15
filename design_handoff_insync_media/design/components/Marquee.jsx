/* @jsx React.createElement */

function Marquee() {
  const items = [
    { num: '3.2M', label: 'VIEWS / 90 NAP' },
    { num: '+187%', label: 'FOLLOWERS' },
    { num: '12X', label: 'ROAS' },
    { num: '42', label: 'QUAL. LEADS / HÓ' },
    { num: '94%', label: 'COMPLETION RATE' },
    { num: '1.5s', label: 'HOOK WINDOW' }
  ];
  // duplicate for seamless loop
  const loop = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {loop.map((it, i) => (
          <div key={i} className="marquee-item">
            <span className="mono-num">{it.num}</span>
            <span>{it.label}</span>
            <span className="dot"></span>
          </div>
        ))}
      </div>
    </div>
  );
}

window.Marquee = Marquee;
