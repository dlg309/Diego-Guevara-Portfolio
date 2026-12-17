// Interactive Canvas 2D hologram beside the Work, Experience and Background
// page titles. Ported from Diego's approved header study. Each page picks its
// variant by name; drawing happens outside React so no frame re-renders.
import { useEffect, useRef } from 'react';

const { sin, cos, PI, sqrt } = Math;
const T = PI * 2;
const WIDTH = 360;
const HEIGHT = 180;

const holoTitles = { crystal: 'Crystal Core', signal: 'Signal Sphere', orbital: 'Orbital Clock' };

let geometry;
function getGeometry() {
  if (geometry) return geometry;
  const shell = n => Array.from({ length: n }, (_, i) => {
    const y = (i + .5) * 2 / n - 1, r = sqrt(1 - y * y);
    return [r * cos(i * 2.39996), y, r * sin(i * 2.39996)];
  });
  const nodes = shell(96), dust = shell(620), edges = [];
  nodes.forEach((p, i) => nodes.slice(0, i).forEach((q, j) => { if (Math.hypot(...q.map((x, k) => x - p[k])) < .435) edges.push([i, j]); }));
  const phi = (1 + sqrt(5)) / 2, ico = [];
  for (const x of [-1, 1]) for (const y of [-phi, phi]) ico.push([0, x, y], [x, y, 0], [y, 0, x]);
  const tri = [];
  const close = (p, q) => Math.hypot(...p.map((x, i) => x - q[i])) < 2.01;
  ico.forEach((a, i) => ico.forEach((b, j) => ico.forEach((c, k) => { if (i < j && j < k && close(a, b) && close(a, c) && close(b, c)) tri.push([a, b, c]); })));
  geometry = { nodes, dust, edges, tri };
  return geometry;
}

function drawFrame(g, type, angle, tilt) {
  const { nodes, dust, edges, tri } = getGeometry();
  const a = angle, b = .32 + tilt * .021 + .18 * sin(a * .7);
  g.clearRect(0, 0, WIDTH, HEIGHT);
  g.save();
  g.translate(WIDTH / 2, HEIGHT / 2);
  g.globalCompositeOperation = 'lighter';
  const project = (x, y, z, u = a, v = b) => {
    const X = x * cos(u) + z * sin(u), Z = z * cos(u) - x * sin(u), Y = y * cos(v) - Z * sin(v), d = Z * cos(v) + y * sin(v), s = 480 / (480 - d);
    return [X * s, Y * s, d];
  };
  const line = (ps, k = .4, w = .75, fill = 0) => {
    g.beginPath();
    for (const p of ps) g.lineTo(p[0], p[1]);
    g.lineWidth = w; g.strokeStyle = 'rgba(123,189,255,' + k + ')'; g.stroke();
    if (fill) { g.fillStyle = 'rgba(56,131,232,' + fill + ')'; g.fill(); }
  };
  const dot = ([x, y], r, k) => { g.beginPath(); g.arc(x, y, r, 0, T); g.fillStyle = 'rgba(145,207,255,' + k + ')'; g.fill(); };
  const loop = (fn, k, w, n = 96) => line(Array.from({ length: n + 1 }, (_, i) => fn(i * T / n)), k, w);
  const glow = r => {
    const m = g.createRadialGradient(0, 0, 0, 0, 0, r);
    m.addColorStop(0, '#609eff70'); m.addColorStop(.35, '#368aff24'); m.addColorStop(1, '#368aff00');
    g.fillStyle = m; g.fillRect(-r, -r, r * 2, r * 2);
  };
  if (type === 'signal') {
    glow(62);
    const pts = nodes.map(p => project(...p.map(x => x * 64)));
    for (const [i, j] of edges) line([pts[i], pts[j]], .26 + pts[i][2] * .0027, .7);
    pts.forEach((p, i) => dot(p, 1.2 + p[2] * .009 + (i % 9 === 0 ? .8 : 0), .58 + p[2] * .005));
    for (let j = 0; j < 4; j++) loop(t => project(27 * cos(t), 27 * sin(t), 0, j * 1.1 - a, b + j), .34);
    dust.forEach(([x, y, z], i) => { if (i % 4 === 0) dot(project(16 * x, 16 * y, 16 * z, -a), .85, .55); });
    for (let i = 0; i < 6; i++) {
      const t = (a * .8 + i / 6) % 1, [p, q] = edges[i * 37].map(j => pts[j]);
      dot(p.map((x, j) => x + (q[j] - x) * t), 2, .95);
    }
  }
  if (type === 'orbital') {
    glow(48);
    for (let j = 0; j < 5; j++) {
      const r = 32 + 10 * j, fn = t => project(r * cos(t), r * sin(t), 0, a * .7 + j * .74, b + j * .82);
      loop(fn, .62, .95);
      dot(fn(a * (1 + j * .3) + j), 2.3, 1);
      if (j % 2 === 0) for (let i = 0; i < 60; i++) { const p = fn(i * T / 60); line([p, p.map(x => x * (i % 5 ? 1.035 : 1.09))], .55); }
    }
    dot([0, 0], 4, .9);
  }
  if (type === 'crystal') {
    glow(50);
    for (let j = 0; j < 2; j++) tri.forEach((face, i) => {
      const d = j ? 13 : 28, h = j ? 0 : .12 + .16 * (1 + sin(a * 2 + i * 4));
      const ps = face.map(p => project(...p.map((x, k) => d * (x + h * (face[0][k] + face[1][k] + face[2][k]) / 3)), j ? -a : a, b));
      line([...ps, ps[0]], .41 + .003 * ps[0][2], .95, .04 + .07 * (1 + sin(i * 7 + a)));
      if (!j) dot(ps[0], 1.25, .69);
    });
  }
  g.restore();
}

export default function HoloCanvas({ variant }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const g = c?.getContext('2d');
    if (!g) return undefined;
    const title = holoTitles[variant];
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1), 2);
    c.width = WIDTH * dpr; c.height = HEIGHT * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let angle = variant === 'signal' ? .32 : 1.62, velocity = 0, tilt = 0;
    let drag = false, prev = 0, paused = reduce.matches, visible = false, last = 0, id = 0;
    let sx = 0, sy = 0, moved = false, pointer = null;
    const draw = () => drawFrame(g, variant, angle, tilt);
    const start = () => { if (!id && visible && !paused && !drag && !document.hidden) id = requestAnimationFrame(tick); };
    function tick(now) {
      id = 0;
      if (!visible || paused || drag || document.hidden) return;
      if (now - last >= 32) {
        const dt = Math.min((now - last) / 1000, .06);
        angle += (.31 + velocity) * dt;
        velocity *= Math.exp(-3.2 * dt);
        tilt *= Math.exp(-2 * dt);
        last = now;
        draw();
      }
      start();
    }
    const setPaused = value => {
      paused = value;
      c.setAttribute('aria-pressed', String(value));
      c.setAttribute('aria-label', `${value ? 'Resume' : 'Pause'} ${title}. Drag or use arrow keys to rotate.`);
      start();
    };
    setPaused(paused);
    draw();

    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; start(); });
    observer.observe(c);
    const onVisibility = () => start();
    const onReduce = event => { if (event.matches) velocity = 0; setPaused(event.matches); };
    const onDown = event => {
      if (!event.isPrimary) return;
      drag = true; pointer = event.pointerId; prev = sx = event.clientX; sy = event.clientY; moved = false; velocity = 0;
      c.setPointerCapture(event.pointerId);
    };
    const onMove = event => {
      if (!drag || event.pointerId !== pointer) return;
      const d = event.clientX - prev;
      prev = event.clientX;
      if (Math.abs(event.clientX - sx) + Math.abs(event.clientY - sy) > 4) moved = true;
      angle += d * .023;
      tilt = Math.max(-45, Math.min(35, sy - event.clientY));
      velocity = reduce.matches ? 0 : Math.max(-6, Math.min(6, d * .75));
      draw();
    };
    const onUp = event => {
      if (!drag || event.pointerId !== pointer) return;
      drag = false; pointer = null;
      if (!moved) setPaused(!paused);
      start();
    };
    const onCancel = () => { drag = false; pointer = null; start(); };
    const onKey = event => {
      if (!['ArrowRight', 'ArrowLeft', ' ', 'Enter'].includes(event.key)) return;
      event.preventDefault();
      if (event.key.startsWith('Arrow')) { angle += event.key === 'ArrowRight' ? .35 : -.35; draw(); }
      else setPaused(!paused);
    };
    document.addEventListener('visibilitychange', onVisibility);
    reduce.addEventListener('change', onReduce);
    c.addEventListener('pointerdown', onDown);
    c.addEventListener('pointermove', onMove);
    c.addEventListener('pointerup', onUp);
    c.addEventListener('pointercancel', onCancel);
    c.addEventListener('lostpointercapture', onCancel);
    c.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(id); id = 0;
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', onReduce);
      c.removeEventListener('pointerdown', onDown);
      c.removeEventListener('pointermove', onMove);
      c.removeEventListener('pointerup', onUp);
      c.removeEventListener('pointercancel', onCancel);
      c.removeEventListener('lostpointercapture', onCancel);
      c.removeEventListener('keydown', onKey);
    };
  }, [variant]);
  return <canvas ref={ref} className="page-hero__holo" data-holo={variant} width={WIDTH * 2} height={HEIGHT * 2} tabIndex={0} role="button" aria-pressed="false" aria-label={`Pause ${holoTitles[variant]}. Drag or use arrow keys to rotate.`} />;
}
