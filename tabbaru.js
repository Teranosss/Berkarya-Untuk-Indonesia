/* ── tabbaru.js — animated grass generator ── */

(function () {
  const wrap = document.getElementById('grassWrap');
  if (!wrap) return;

  const colors = ['#4a7c3f', '#5e9e52', '#3a6230', '#6ab85c', '#2f5226', '#7acc68', '#3d6e35'];

  // dense enough to cover full width — 1 blade per ~6px at 1920px wide
  const totalBlades = 320;

  for (let i = 0; i < totalBlades; i++) {
    const blade = document.createElement('div');
    blade.classList.add('blade');

    const left   = (i / totalBlades) * 101 - 0.5;  // 0% to ~100.5% — full coverage
    const height = 18 + Math.random() * 38;          // 18–56px — small blades
    const width  = 2  + Math.random() * 3;           // 2–5px wide
    const color  = colors[Math.floor(Math.random() * colors.length)];
    const delay  = (Math.random() * 3).toFixed(2);
    const dur    = (1.8 + Math.random() * 2).toFixed(2);
    const lean   = (-10 + Math.random() * 20).toFixed(1); // natural random lean

    blade.style.cssText = `
      left: ${left}%;
      height: ${height}px;
      width: ${width}px;
      background: ${color};
      animation-duration: ${dur}s;
      animation-delay: -${delay}s;
      transform: rotate(${lean}deg);
      opacity: ${0.65 + Math.random() * 0.35};
    `;

    wrap.appendChild(blade);
  }
})();
