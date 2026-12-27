// Quoridor: 9x9 tahta, oyuncu başına 10 duvar.
// Hamle: 0-80 piyon hedefi, 100+k yatay duvar, 200+k dikey duvar (k = satır*8+sütun, duvarın orta noktası)
(self.GAMES ||= {}).quoridor = (() => {
  let seed = 990017;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
  const Z = Array.from({length: 512}, rnd), Z2 = Array.from({length: 512}, rnd);
  const DL = [-9, 1, 9, -1]; // yukarı, sağ, aşağı, sol — maske bitleri 1 2 4 8
  const EDGE = new Uint8Array(81);
  for (let i = 0; i < 81; i++) EDGE[i] = (i < 9 ? 1 : 0) | (i % 9 === 8 ? 2 : 0) | (i > 71 ? 4 : 0) | (i % 9 === 0 ? 8 : 0);

  const Q = new Uint8Array(81);
  function field(bl, goalRow) { // hedef sıraya uzaklıklar
    const d = new Uint8Array(81).fill(255); let h = 0, t = 0;
    for (let c = 0; c < 9; c++) { d[goalRow * 9 + c] = 0; Q[t++] = goalRow * 9 + c; }
    while (h < t) { const q = Q[h++], m = bl[q], n = d[q] + 1; for (let k = 0; k < 4; k++) if (!(m >> k & 1)) { const x = q + DL[k]; if (d[x] === 255) { d[x] = n; Q[t++] = x; } } }
    return d;
  }
  function init() {
    const bl = EDGE.slice();
    return {p: [76, 4], w: [10, 10], H: new Uint8Array(64), V: new Uint8Array(64), bl, d: [field(bl, 0), field(bl, 8)], turn: 1, hm: 0};
  }
  const me = s => s.turn > 0 ? 0 : 1;

  function steps(s) {
    const a = s.p[me(s)], o = s.p[1 - me(s)], out = [];
    for (let k = 0; k < 4; k++) {
      if (s.bl[a] >> k & 1) continue;
      const n = a + DL[k];
      if (n !== o) { out.push(n); continue; }
      if (!(s.bl[o] >> k & 1)) out.push(o + DL[k]); // üstünden atla
      else for (const j of [(k + 1) % 4, (k + 3) % 4]) if (!(s.bl[o] >> j & 1)) out.push(o + DL[j]); // çapraz geç
    }
    return out;
  }
  const fits = (s, v, k) => { // v: dikey mi
    if (s.H[k] || s.V[k]) return false;
    const r = k >> 3, c = k & 7;
    return v ? !(r > 0 && s.V[k - 8] || r < 7 && s.V[k + 8]) : !(c > 0 && s.H[k - 1] || c < 7 && s.H[k + 1]);
  };
  function play(s, m) {
    const i = me(s), n = {p: s.p, w: s.w, H: s.H, V: s.V, bl: s.bl, d: s.d, turn: -s.turn, hm: s.hm + 1};
    if (m < 100) { n.p = i ? [s.p[0], m] : [m, s.p[1]]; return n; }
    const v = m >= 200, k = m % 100, a = (k >> 3) * 9 + (k & 7), bl = s.bl.slice();
    n.w = i ? [s.w[0], s.w[1] - 1] : [s.w[0] - 1, s.w[1]];
    if (v) { n.V = s.V.slice(); n.V[k] = i + 1; bl[a] |= 2; bl[a + 9] |= 2; bl[a + 1] |= 8; bl[a + 10] |= 8; }
    else { n.H = s.H.slice(); n.H[k] = i + 1; bl[a] |= 4; bl[a + 1] |= 4; bl[a + 9] |= 1; bl[a + 10] |= 1; }
    n.bl = bl; n.d = [field(bl, 0), field(bl, 8)];
    return n;
  }
  const illegal = s => s.d[0][s.p[0]] === 255 || s.d[1][s.p[1]] === 255; // iki tarafın da yolu açık kalmalı
  const over = s => s.p[0] < 9 ? 1 : s.p[1] > 71 ? -1 : 0;

  function moves(s) {
    if (over(s)) return [];
    const out = steps(s);
    if (s.w[me(s)]) for (let k = 0; k < 64; k++) for (const v of [0, 1]) if (fits(s, v, k)) { const m = (v ? 200 : 100) + k; if (!illegal(play(s, m))) out.push(m); }
    return out;
  }
  // Yapay zekâ bütün duvarlara değil, işe yarama ihtimali olanlara bakar
  function pseudo(s) {
    const i = me(s), out = steps(s); if (!s.w[i]) return out;
    const set = new Set(), add = (v, r, c) => { if (r >= 0 && r < 8 && c >= 0 && c < 8 && fits(s, v, r * 8 + c)) set.add((v ? 200 : 100) + r * 8 + c); };
    const edge = (q, k) => { const r = q / 9 | 0, c = q % 9;
      if (k === 0) { add(0, r - 1, c); add(0, r - 1, c - 1); } else if (k === 2) { add(0, r, c); add(0, r, c - 1); }
      else if (k === 1) { add(1, r, c); add(1, r - 1, c); } else { add(1, r, c - 1); add(1, r - 1, c - 1); } };
    const d = s.d[1 - i]; let q = s.p[1 - i];
    for (let n = 0; n < 7 && d[q]; n++) for (let k = 0, f = 0; k < 4; k++) if (!(s.bl[q] >> k & 1) && d[q + DL[k]] < d[q]) { edge(q, k); if (!f) f = q + DL[k]; if (k === 3 || !hasMore(s, d, q, k)) { q = f; break; } }
    for (let k = 0; k < 4; k++) if (!(s.bl[s.p[1 - i]] >> k & 1)) edge(s.p[1 - i], k);
    return out.concat([...set]);
  }
  const hasMore = (s, d, q, k) => { for (let j = k + 1; j < 4; j++) if (!(s.bl[q] >> j & 1) && d[q + DL[j]] < d[q]) return true; return false; };

  function evaluate(s) {
    const i = me(s), a = s.d[i][s.p[i]], o = s.d[1 - i][s.p[1 - i]], wa = s.w[i], wo = s.w[1 - i];
    let v = (o - a) * 100 + 50 + (wa - wo) * 38;
    if (!wo && a <= o) v += 900 - a * 10; // rakibin duvarı bitti ve yarışta öndeyiz
    if (!wa && o < a) v -= 900 - o * 10;
    return v + (Math.abs(s.p[1 - i] % 9 - 4) - Math.abs(s.p[i] % 9 - 4)) * 3;
  }
  function key(s) {
    let a = s.turn < 0 ? Z[511] : 0, c = 0; const x = k => { a ^= Z[k]; c ^= Z2[k]; };
    x(s.p[0]); x(100 + s.p[1]); x(490 + s.w[0]);
    for (let k = 0; k < 64; k++) { if (s.H[k]) x(200 + k); if (s.V[k]) x(300 + k); }
    return (a >>> 0) * 1048576 + (c >>> 12);
  }
  function result(s, reps) {
    const w = over(s); if (w) return {win: w, why: 'Karşı kenara ulaşıldı'};
    if (reps >= 3) return {win: 0, why: 'Aynı konum üç kez tekrarlandı'};
    if (!moves(s).length) return {win: 0, why: 'Oynayacak hamle kalmadı'};
    return null;
  }
  return {init, moves, pseudo, play, illegal, over, evaluate, key, result, steps, fits,
    order: (s, m) => m < 100 ? (s.d[me(s)][m] < s.d[me(s)][s.p[me(s)]] ? 5e5 : 0) : 10,
    noisy: () => false, id: m => m, from: () => -1, to: m => m, path: m => [m],
    name: (s, m) => m < 100 ? 'abcdefghi'[m % 9] + (9 - (m / 9 | 0)) : 'abcdefgh'[m % 100 & 7] + (8 - (m % 100 >> 3)) + (m < 200 ? 'h' : 'v')};
})();
