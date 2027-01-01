// Reversi. ±1 taş, siyah (-1) başlar. Hamle: kare no, -1 = pas.
(self.GAMES ||= {}).reversi = (() => {
  let seed = 4412907;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
  const Z = Array.from({length: 130}, rnd), Z2 = Array.from({length: 130}, rnd);
  const RAY = Array.from({length: 64}, (_, i) => [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]].map(([r, c]) => {
    const o = []; let y = (i >> 3) + r, x = (i & 7) + c; while (y >= 0 && y < 8 && x >= 0 && x < 8) { o.push(y * 8 + x); y += r; x += c; } return o;
  }).filter(r => r.length > 1));
  const P = [120,-22,18,6,6,18,-22,120,-22,-45,-4,-4,-4,-4,-45,-22,18,-4,12,3,3,12,-4,18,6,-4,3,3,3,3,-4,6,6,-4,3,3,3,3,-4,6,18,-4,12,3,3,12,-4,18,-22,-45,-4,-4,-4,-4,-45,-22,120,-22,18,6,6,18,-22,120];
  function init() { const b = new Int8Array(64); b[27] = b[36] = 1; b[28] = b[35] = -1; return {b, turn: -1, hm: 0, n: 4}; }
  const can = (b, i, u) => {
    if (b[i]) return false;
    for (const r of RAY[i]) { if (b[r[0]] !== -u) continue; for (let k = 1; k < r.length; k++) { const v = b[r[k]]; if (v === u) return true; if (!v) break; } }
    return false;
  };
  const list = (b, u) => { const o = []; for (let i = 0; i < 64; i++) if (can(b, i, u)) o.push(i); return o; };
  function flips(s, i) {
    const o = [], u = s.turn, b = s.b;
    for (const r of RAY[i]) { let k = 0; while (k < r.length && b[r[k]] === -u) k++; if (k && k < r.length && b[r[k]] === u) for (let j = 0; j < k; j++) o.push(r[j]); }
    return o;
  }
  function moves(s) { const o = list(s.b, s.turn); return o.length || !list(s.b, -s.turn).length ? o : [-1]; }
  function play(s, m) {
    if (m < 0) return {b: s.b, turn: -s.turn, hm: 0, n: s.n};
    const b = s.b.slice(); for (const q of flips(s, m)) b[q] = s.turn; b[m] = s.turn; return {b, turn: -s.turn, hm: 0, n: s.n + 1};
  }
  const diff = b => { let d = 0; for (let i = 0; i < 64; i++) d += b[i]; return d; };
  const count = s => { let w = 0, k = 0; for (const p of s.b) p > 0 ? w++ : p < 0 && k++; return [w, k]; };
  function key(s) { let a = s.turn < 0 ? Z[129] : 0, c = 0; for (let i = 0; i < 64; i++) if (s.b[i]) { const k = i + (s.b[i] > 0 ? 64 : 0); a ^= Z[k]; c ^= Z2[k]; } return (a >>> 0) * 1048576 + (c >>> 12); }
  function result(s) {
    if (moves(s).length) return null;
    const [w, k] = count(s); return {win: Math.sign(w - k), why: `Beyaz ${w}, siyah ${k} taş`};
  }
  const terminal = s => { const d = diff(s.b) * s.turn; return d ? Math.sign(d) * 5e4 + d * 100 : 0; };
  function evaluate(s) {
    if (s.n === 64) return terminal(s);
    const b = s.b, u = s.turn; let v = 0, front = 0;
    for (let i = 0; i < 64; i++) if (b[i]) {
      const p = b[i] * u; let w = P[i];
      // köşe alındıysa yanındaki kareler artık tehlikeli değil
      if (w < -10) { const c = (i >> 3 < 4 ? 0 : 56) + ((i & 7) < 4 ? 0 : 7); if (b[c]) w = b[c] === b[i] ? 25 : 0; }
      v += p * w;
      for (const r of RAY[i]) if (!b[r[0]]) { front += p; break; }
    }
    const a = list(b, u).length, o = list(b, -u).length;
    v += 90 * (a - o) / (a + o + 1) + (a - o) * 7 - front * 6;
    if (s.n > 50) v += diff(b) * u * (s.n - 50) * 2;
    return Math.round(v);
  }
  const sq = i => i < 0 ? 'pas' : 'abcdefgh'[i & 7] + ((i >> 3) + 1); // Othello yazımı: a1 sol üst
  return {init, moves, pseudo: moves, play, key, result, evaluate, terminal, count, flips, left: s => 65 - s.n,
    order: (s, m) => m < 0 ? 0 : P[m] > 100 ? 9e5 : 1000 + P[m], noisy: () => false, id: m => m, from: () => -1, to: m => m, path: m => [m], name: (s, m) => sq(m)};
})();
