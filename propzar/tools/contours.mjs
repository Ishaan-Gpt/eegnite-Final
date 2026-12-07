// Generates assets/img/contours.svg: deterministic topographic contour lines (a stylised Aravalli ridge).
// Run: node tools/contours.mjs  (no dependencies)
import { writeFileSync } from 'node:fs';
const W = 1600, H = 1000, NX = 160, NY = 100;
const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) ^ 0x5bd1e995; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
const smooth = t => t * t * (3 - 2 * t);
const vnoise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf; };
const fbm = (x, y) => { let v = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { v += a * vnoise(x * f, y * f); f *= 2.03; a *= .5; } return v; };
// A ridge running diagonally (south-west to north-east), like the Aravalli spur south of Gurugram
const field = (i, j) => { const x = i / NX, y = j / NY; const ridge = Math.exp(-Math.pow((y - (0.78 - x * 0.55)) * 3.2, 2));
  return ridge * 0.75 + fbm(x * 4.2 + 3, y * 2.6 + 7) * 0.55; };
const g = []; for (let j = 0; j <= NY; j++) { g[j] = []; for (let i = 0; i <= NX; i++) g[j][i] = field(i, j); }
const levels = []; for (let l = 0.42; l < 1.12; l += 0.055) levels.push(+l.toFixed(3));
const sx = W / NX, sy = H / NY, r = n => Math.round(n * 10) / 10;
const paths = levels.map((lv, k) => {
  // marching squares -> segments, then chain into polylines
  const segs = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i];
    const idx = (a > lv) * 8 + (b > lv) * 4 + (c > lv) * 2 + (d > lv);
    if (idx === 0 || idx === 15) continue;
    const t = (p, q) => (lv - p) / (q - p);
    const T = [i + t(a, b), j], R = [i + 1, j + t(b, c)], B = [i + t(d, c), j + 1], L = [i, j + t(a, d)];
    const map = { 1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 5: [[L, T], [B, R]], 6: [[T, B]], 7: [[L, T]], 8: [[L, T]], 9: [[T, B]], 10: [[T, R], [L, B]], 11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]] };
    for (const s of map[idx]) segs.push(s);
  }
  const key = p => p[0].toFixed(4) + ',' + p[1].toFixed(4);
  const ends = new Map(); segs.forEach((s, n) => { for (const e of [0, 1]) { const kk = key(s[e]); (ends.get(kk) || ends.set(kk, []).get(kk)).push(n); } });
  const used = new Uint8Array(segs.length); const lines = [];
  for (let n = 0; n < segs.length; n++) { if (used[n]) continue; used[n] = 1; const line = [segs[n][0], segs[n][1]];
    for (const dir of [1, 0]) { let grow = true; while (grow) { grow = false; const tip = dir ? line[line.length - 1] : line[0];
      for (const m of ends.get(key(tip)) || []) { if (used[m]) continue; used[m] = 1; const s = segs[m]; const other = key(s[0]) === key(tip) ? s[1] : s[0];
        dir ? line.push(other) : line.unshift(other); grow = true; break; } } }
    if (line.length > 4) lines.push(line); }
  const d = lines.map(l => 'M' + l.filter((_, q) => q % 2 === 0 || q === l.length - 1).map(p => r(p[0] * sx) + ' ' + r(p[1] * sy)).join('L')).join('');
  const major = k % 4 === 0;
  return `<path d="${d}" stroke-width="${major ? 1.3 : .7}" opacity="${major ? .9 : .55}"/>`;
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">${paths.join('')}</svg>`;
writeFileSync(new URL('../assets/img/contours.svg', import.meta.url), svg);
console.log('contours.svg', (svg.length / 1024).toFixed(1) + 'KB', levels.length, 'levels');
