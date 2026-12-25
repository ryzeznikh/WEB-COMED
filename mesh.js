/* Mesh segitiga hiasan pada pembuka Home: mengalir kiri ke kanan, bentuknya
   berubah perlahan, diwarnai "kedalaman" acak beserta garis konturnya.
   Bukan data batimetri asli.                                               */
window.ComedMesh = function (canvas) {
  'use strict';
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const SPEED = 14;                                  // piksel per detik
  let W = 0, H = 0, cell = 80, raf = 0, visible = true, last = 0, time = 0;

  // bilangan acak tetap per titik; indeks kolom terus bertambah sehingga pola tidak berulang
  const hash = (i, j, k) => {
    let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(k, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1103515245);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  const smooth = t => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j);
    const a = hash(i, j, 9), b = hash(i + 1, j, 9), c = hash(i, j + 1, 9), d = hash(i + 1, j + 1, 9);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  const STOPS = [[4,18,43],[8,36,79],[12,62,112],[15,98,140],[34,142,168]];
  const colour = d => {
    const s = Math.min(.999, Math.max(0, d)) * (STOPS.length - 1), i = s | 0, f = s - i;
    const c = STOPS[i].map((v, k) => Math.round(v + (STOPS[i + 1][k] - v) * f));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  };
  const LEVELS = [.30, .40, .50, .60, .70];

  function resize() {
    const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    W = r.width; H = r.height; cell = W < 700 ? 58 : 78;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function vertex(i, j, shift) {
    const a = hash(i, j, 1) * 6.283, b = hash(i, j, 2) * 6.283;
    const bx = i * cell + (j & 1 ? cell / 2 : 0), by = j * cell * .86;
    const x = bx + shift + ((hash(i, j, 3) - .5) * .42 + Math.sin(time * (.21 + hash(i, j, 5) * .17) + a) * .2) * cell;
    const y = by + ((hash(i, j, 4) - .5) * .42 + Math.cos(time * (.17 + hash(i, j, 6) * .19) + b) * .2) * cell;
    // kedalaman menempel pada mesh (koordinat bx) dan berubah pelan terhadap waktu
    const d = noise(bx / 340 + time * .012, by / 260) * .72 + noise(bx / 130 + 40, by / 130 - time * .025) * .28;
    return { x, y, d };
  }

  function draw() {
    if (!W) return;
    const shift = time * SPEED;
    const first = Math.floor(-shift / cell) - 2, cols = Math.ceil(W / cell) + 5, rows = Math.ceil(H / (cell * .86)) + 3;
    const grid = [];
    for (let j = 0; j < rows; j++) {
      grid[j] = [];
      for (let i = 0; i < cols; i++) grid[j][i] = vertex(first + i, j - 1, shift);
    }
    const tris = [];
    for (let j = 0; j < rows - 1; j++) {
      const odd = (j - 1) & 1;
      for (let i = 0; i < cols - 1; i++) {
        const a = grid[j][i], b = grid[j][i + 1], c = grid[j + 1][i], d = grid[j + 1][i + 1];
        if (odd) tris.push([a, b, d], [a, d, c]); else tris.push([a, b, c], [b, d, c]);
      }
    }
    ctx.lineJoin = 'round';
    for (const t of tris) {
      ctx.beginPath(); ctx.moveTo(t[0].x, t[0].y); ctx.lineTo(t[1].x, t[1].y); ctx.lineTo(t[2].x, t[2].y); ctx.closePath();
      ctx.fillStyle = colour((t[0].d + t[1].d + t[2].d) / 3); ctx.fill();
      ctx.lineWidth = .8; ctx.strokeStyle = 'rgba(143,211,246,.17)'; ctx.stroke();
    }
    // garis kontur: interpolasi linear di setiap segitiga
    LEVELS.forEach((lv, n) => {
      ctx.beginPath();
      for (const t of tris) {
        const p = [];
        for (let e = 0; e < 3; e++) {
          const a = t[e], b = t[(e + 1) % 3];
          if ((a.d < lv) !== (b.d < lv)) {
            const f = (lv - a.d) / (b.d - a.d);
            p.push(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f);
          }
        }
        if (p.length === 4) { ctx.moveTo(p[0], p[1]); ctx.lineTo(p[2], p[3]); }
      }
      ctx.lineWidth = 1.3;
      ctx.strokeStyle = n === 2 ? 'rgba(255,197,49,.55)' : 'rgba(168,224,250,.42)';
      ctx.stroke();
    });
  }

  function frame(now) {
    raf = 0;
    if (!visible || document.hidden || still.matches) return;
    time += Math.min(.05, (now - (last || now)) / 1000); last = now;
    draw();
    raf = requestAnimationFrame(frame);
  }
  const start = () => { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(e => { visible = e[0].isIntersecting; if (visible) start(); });
  const ro = new ResizeObserver(resize);
  io.observe(canvas); ro.observe(canvas);
  document.addEventListener('visibilitychange', start);
  still.addEventListener('change', start);
  resize(); start();

  return function destroy() {
    cancelAnimationFrame(raf); visible = false; io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', start);
    still.removeEventListener('change', start);
  };
};
