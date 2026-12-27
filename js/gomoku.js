// Gomoku: 15x15, beş ya da daha uzun dizi kazanır. Siyah (-1) başlar. Hamle: kare no.
(self.GAMES ||= {}).gomoku = (() => {
  const N = 15, A = N * N; let seed = 5520131;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
  const Z = Array.from({length: 2 * A + 1}, rnd), Z2 = Array.from({length: 2 * A + 1}, rnd);
  // Bütün beşli pencereler; konum değeri pencere sayaçlarından artımlı hesaplanır
  const WIN = [], AT = Array.from({length: A}, () => []);
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [y, x] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
    const R = r + 4 * y, C = c + 4 * x; if (R >= N || C < 0 || C >= N) continue;
    const w = [0, 1, 2, 3, 4].map(k => (r + k * y) * N + c + k * x); for (const q of w) AT[q].push(WIN.length); WIN.push(w);
  }
  const W = [0, 1, 12, 90, 700, 0], NEAR = Array.from({length: A}, (_, i) => { const o = []; for (let y = -2; y < 3; y++) for (let x = -2; x < 3; x++) { const r = (i / N | 0) + y, c = i % N + x; if ((y || x) && r >= 0 && r < N && c >= 0 && c < N && (Math.max(Math.abs(x), Math.abs(y)) < 2 || !x || !y || Math.abs(x) === Math.abs(y))) o.push(r * N + c); } return o; });
  // cw / cb: pencerelerdeki beyaz / siyah taş sayısı, sw / sb: toplam değer, f4: tek renkli dörtlü pencere sayısı
  function init() { return {b: new Int8Array(A), turn: -1, hm: 0, n: 0, cw: new Uint8Array(WIN.length), cb: new Uint8Array(WIN.length), sw: 0, sb: 0, fw: 0, fb: 0, won: 0, ka: 0, kb: 0}; }
  function play(s, m) {
    const u = s.turn, b = s.b.slice(); b[m] = u;
    const mine = (u > 0 ? s.cw : s.cb).slice(), opp = u > 0 ? s.cb : s.cw;
    let sm = u > 0 ? s.sw : s.sb, so = u > 0 ? s.sb : s.sw, fm = u > 0 ? s.fw : s.fb, fo = u > 0 ? s.fb : s.fw, won = 0;
    for (const w of AT[m]) {
      const a = mine[w]++, o = opp[w];
      if (!o) { sm += W[a + 1] - W[a]; if (a === 4) { won = u; fm--; } else if (a === 3) fm++; }
      else if (!a) { so -= W[o]; if (o === 4) fo--; }
    }
    const k = m + (u > 0 ? A : 0), n = {b, turn: -u, hm: 0, n: s.n + 1, won, ka: s.ka ^ Z[k], kb: s.kb ^ Z2[k]};
    if (u > 0) { n.cw = mine; n.cb = opp; n.sw = sm; n.sb = so; n.fw = fm; n.fb = fo; } else { n.cb = mine; n.cw = opp; n.sb = sm; n.sw = so; n.fb = fm; n.fw = fo; }
    return n;
  }
  const key = s => ((s.ka ^ (s.turn < 0 ? Z[2 * A] : 0)) >>> 0) * 1048576 + (s.kb >>> 12);
  const empties = s => { const o = []; for (let i = 0; i < A; i++) if (!s.b[i]) o.push(i); return o; };
  const moves = s => s.won ? [] : empties(s);
  const gaps = (s, mine, opp, n) => { const o = new Set(); for (let w = 0; w < WIN.length; w++) if (mine[w] === n && !opp[w]) for (const q of WIN[w]) if (!s.b[q]) o.add(q); return [...o]; };
  const sides = s => s.turn > 0 ? [s.cw, s.cb, s.fw, s.fb] : [s.cb, s.cw, s.fb, s.fw];
  function worth(s, q, mine, opp) { let v = 0; for (const w of AT[q]) { const a = mine[w], o = opp[w]; if (!o) v += (W[a + 1] || 9e4) - W[a] + 1; else if (!a) v += ((W[o + 1] || 5e4) - W[o]) * .8; } return v; }
  function pseudo(s) {
    if (s.won) return []; if (!s.n) return [A >> 1];
    const [m, o, fm, fo] = sides(s);
    if (fm) return gaps(s, m, o, 4).slice(0, 1); // beşi tamamla
    if (fo) return gaps(s, o, m, 4);             // dördü kapat
    const seen = new Uint8Array(A), l = [];
    for (let i = 0; i < A; i++) if (s.b[i]) for (const q of NEAR[i]) if (!s.b[q] && !seen[q]) { seen[q] = 1; l.push([worth(s, q, m, o), q]); }
    if (!l.length) return empties(s);
    return l.sort((x, y) => y[0] - x[0]).slice(0, 16).map(x => x[1]);
  }
  // Sürekli dört yaparak kazanma var mı: ilk hamleyi döndürür, yoksa -1
  function force(s, d) {
    const [m, o, fm, fo] = sides(s);
    if (fm) return gaps(s, m, o, 4)[0];
    if (!d) return -1;
    let c = gaps(s, m, o, 3); if (fo) { const g = gaps(s, o, m, 4); if (g.length > 1) return -1; c = c.filter(q => q === g[0]); }
    for (const q of c) {
      const n = play(s, q), [om, oo, ofm] = sides(n); if (ofm) continue;
      const g = gaps(n, oo, om, 4); if (g.length > 1) return q;
      if (g.length && force(play(n, g[0]), d - 1) >= 0) return q;
    }
    return -1;
  }
  function evaluate(s) {
    const w = s.turn > 0, me = w ? s.sw : s.sb, op = w ? s.sb : s.sw, fm = w ? s.fw : s.fb, fo = w ? s.fb : s.fw;
    if (fm) return 9e4;
    if (!fo && me > 250 && force(s, 2) >= 0) return 8e4;
    return Math.round(me * 1.25 - op);
  }
  function result(s) {
    if (s.won) { let line = []; const c = s.won > 0 ? s.cw : s.cb; for (let w = 0; w < WIN.length; w++) if (c[w] === 5) line.push(...WIN[w]); return {win: s.won, why: 'Beş taş dizildi', line: [...new Set(line)]}; }
    return s.n === A ? {win: 0, why: 'Tahta doldu'} : null;
  }
  return {init, moves, pseudo, play, key, result, evaluate, force, over: s => s.won, terminal: () => 0,
    forced: s => s.turn > 0 ? s.fb : s.fw, order: (s, m) => { const [a, o] = sides(s); return worth(s, m, a, o); },
    noisy: () => false, id: m => m, from: () => -1, to: m => m, path: m => [m], name: (s, m) => 'abcdefghijklmno'[m % N] + (N - (m / N | 0))};
})();
