import { useEffect, useRef } from 'react';

const WORDS = ['GET /orders', '200 OK', 'INNER JOIN', '<xml/>', '{ json }', '@RestController', 'Boomi', 'QIP', 'SELECT *', 'POST', 'JWT', 'Progress 4GL'];
const wrap = (v, m) => ((v % m) + m) % m;

// A live "integration network": nodes and data packets that react to the cursor.
export default function Backdrop() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const g = canvas.getContext('2d');
    const root = document.documentElement.style;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -999, y: -999 };
    let w, h, nodes, tokens, raf, mx = 0, my = 0, ripples = [];
    const resize = () => {
      const d = document.documentElement.dataset.theme === '8bit' ? 0.25 : Math.min(window.devicePixelRatio || 1, 2);
      const sameWidth = w === window.innerWidth;
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * d; canvas.height = h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      if (sameWidth) return; // phone address bar showing or hiding
      nodes = Array.from({ length: Math.min(100, Math.floor((w * h) / 13000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: Math.random() * 0.6 - 0.3, vy: Math.random() * 0.6 - 0.3, z: 0.3 + Math.random() * 0.7,
      }));
      tokens = WORDS.map((t, i) => ({ t, x: ((i * 0.37) % 1) * w, y: (i / WORDS.length) * h, z: 0.25 + Math.random() * 0.9 }));
    };
    const move = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (still) return;
      mx = (e.clientX / w) * 2 - 1; my = (e.clientY / h) * 2 - 1;
      root.setProperty('--mx', mx); root.setProperty('--my', my);
    };
    const click = (e) => ripples.push({ x: e.clientX, y: e.clientY, r: 0 });
    const dot = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const line = (a, b, c) => { g.strokeStyle = c; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); };
    const draw = (time) => {
      const scroll = still ? 0 : window.scrollY;
      g.clearRect(0, 0, w, h);
      const glow = g.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 340);
      glow.addColorStop(0, 'rgba(34,211,238,0.2)');
      glow.addColorStop(0.5, 'rgba(99,102,241,0.08)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = glow; g.fillRect(0, 0, w, h);
      tokens.forEach((k) => {
        const x = k.x - mx * 70 * k.z;
        const y = wrap(k.y - scroll * k.z * 0.7 - my * 50 * k.z, h + 40) - 20;
        const near = Math.hypot(x + 40 - mouse.x, y - mouse.y) < 120;
        g.font = `${near ? 20 : 10 + k.z * 6}px "JetBrains Mono", monospace`;
        g.fillStyle = near ? '#67e8f9' : `rgba(148,163,184,${0.08 + k.z * 0.18})`;
        g.fillText(k.t, x, y);
      });
      const pts = nodes.map((n) => {
        if (!still) { n.x = wrap(n.x + n.vx, w); n.y = wrap(n.y + n.vy, h); }
        let x = n.x, y = wrap(n.y - scroll * n.z * 0.4, h);
        const d = Math.hypot(x - mouse.x, y - mouse.y);
        if (d > 0 && d < 170) { const f = ((170 - d) / 170) * 50; x += ((x - mouse.x) / d) * f; y += ((y - mouse.y) / d) * f; }
        return { x, y, z: n.z, d };
      });
      pts.forEach((a, i) => {
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > 125) continue;
          line(a, b, `rgba(99,102,241,${(1 - d / 125) * 0.35})`);
          if (!still && (i + j) % 17 === 0) {
            const p = (time / 1400 + i * 0.13) % 1;
            dot(a.x + (b.x - a.x) * p, a.y + (b.y - a.y) * p, 2, '#22d3ee');
          }
        }
        if (a.d < 230) line(a, mouse, `rgba(34,211,238,${(1 - a.d / 230) * 0.7})`);
        dot(a.x, a.y, a.z * 2.3, a.d < 230 ? '#67e8f9' : 'rgba(148,163,184,0.45)');
      });
      ripples = ripples.filter((r) => r.r < 260);
      ripples.forEach((r) => {
        r.r += 6;
        const alpha = Math.max(0, 1 - r.r / 260);
        g.strokeStyle = `rgba(34,211,238,${alpha})`;
        g.beginPath(); g.arc(r.x, r.y, r.r, 0, 7); g.stroke();
        for (let i = 0; i < 12; i++) dot(r.x + Math.cos(i * 0.524) * r.r * 0.75, r.y + Math.sin(i * 0.524) * r.r * 0.75, 2.5, `rgba(165,180,252,${alpha})`);
      });
      raf = requestAnimationFrame(draw);
    };
    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', click);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', click);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
