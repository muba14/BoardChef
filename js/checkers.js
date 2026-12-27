// Dama: Türk daması (düz) ve klasik dama (çapraz, 12 taş).
// Taşlar: ±1 taş, ±2 dama. Hamle: {f: çıkış, p: basılan kareler, x: alınan taşlar}
(self.GAMES ||= {}).checkers = (() => {
  let seed = 777123;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
  const Z = Array.from({length: 5 * 64}, rnd), Z2 = Array.from({length: 5 * 64}, rnd), ZT = rnd();
  const ON = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;

  function init(o = {}) {
    const tr = o.variant !== 'classic', b = new Int8Array(64);
    for (let i = 0; i < 64; i++) {
      const r = i >> 3, c = i & 7;
      if (tr) { if (r === 1 || r === 2) b[i] = -1; if (r === 5 || r === 6) b[i] = 1; }
      else if (r + c & 1) { if (r < 3) b[i] = -1; if (r > 4) b[i] = 1; }
    }
    return {b, turn: 1, tr, hm: 0};
  }
  const dirs = (s, p) => {
    const f = p > 0 ? -1 : 1, k = Math.abs(p) === 2;
    if (s.tr) return k ? [[f,0],[0,-1],[0,1],[-f,0]] : [[f,0],[0,-1],[0,1]];
    return k ? [[f,-1],[f,1],[-f,-1],[-f,1]] : [[f,-1],[f,1]];
  };

  function jumps(s, f) {
    const p = s.b[f], b = s.b.slice(), out = [], ds = dirs(s, p), fly = s.tr && Math.abs(p) === 2;
    b[f] = 0;
    const go = (q, path, taken, lr, lc) => {
      let any = false;
      for (const [r, c] of ds) {
        if (fly && r === -lr && c === -lc) continue; // Türk damasında 180° dönüş yok
        let y = (q >> 3) + r, x = (q & 7) + c;
        if (fly) while (ON(y, x) && !b[y * 8 + x]) { y += r; x += c; }
        if (!ON(y, x)) continue;
        const v = y * 8 + x, e = b[v];
        if (e * p >= 0 || e === 9) continue;
        y += r; x += c;
        while (ON(y, x) && !b[y * 8 + x]) {
          any = true;
          const l = y * 8 + x;
          b[v] = s.tr ? 0 : e; // Türk damasında alınan taş hemen kalkar
          const block = !s.tr && taken.includes(v);
          if (!block) go(l, [...path, l], [...taken, v], r, c);
          b[v] = e;
          if (!fly) break;
          y += r; x += c;
        }
      }
      if (path.length && (!any || !s.tr)) {
        // klasikte aynı taş iki kez alınamaz: devam yoksa bitir
        if (s.tr || !more(q, taken)) out.push({f, p: path, x: taken});
      }
    };
    const more = (q, taken) => ds.some(([r, c]) => {
      const y = (q >> 3) + r, x = (q & 7) + c;
      return ON(y + r, x + c) && b[y * 8 + x] * p < 0 && !taken.includes(y * 8 + x) && !b[(y + r) * 8 + x + c];
    });
    go(f, [], [], 0, 0);
    return out;
  }

  function moves(s) {
    const caps = [], out = [];
    for (let f = 0; f < 64; f++) if (s.b[f] * s.turn > 0) caps.push(...jumps(s, f));
    if (caps.length) {
      if (!s.tr) return caps;
      const mx = Math.max(...caps.map(m => m.x.length)); // en çok taşı alan hamle zorunlu
      return caps.filter(m => m.x.length === mx);
    }
    for (let f = 0; f < 64; f++) {
      const p = s.b[f]; if (p * s.turn <= 0) continue;
      const fly = s.tr && Math.abs(p) === 2;
      for (const [r, c] of dirs(s, p)) {
        let y = (f >> 3) + r, x = (f & 7) + c;
        while (ON(y, x) && !s.b[y * 8 + x]) { out.push({f, p: [y * 8 + x], x: []}); if (!fly) break; y += r; x += c; }
      }
    }
    return out;
  }
  function play(s, m) {
    const b = s.b.slice(), t = m.p[m.p.length - 1], p = b[m.f];
    b[m.f] = 0; for (const q of m.x) b[q] = 0;
    b[t] = Math.abs(p) === 1 && t >> 3 === (p > 0 ? 0 : 7) ? 2 * p : p;
    return {b, turn: -s.turn, tr: s.tr, hm: m.x.length || Math.abs(p) === 1 ? 0 : s.hm + 1};
  }
  function key(s) {
    let a = s.turn < 0 ? ZT : 0, c = 0;
    for (let i = 0; i < 64; i++) if (s.b[i]) { const k = (s.b[i] + 2) * 64 + i; a ^= Z[k]; c ^= Z2[k]; }
    return (a >>> 0) * 1048576 + (c >>> 12);
  }
  function result(s, reps) {
    const n = s.b.some(p => p * s.turn > 0);
    if (!n) return {win: -s.turn, why: 'Bütün taşlar alındı'};
    if (!moves(s).length) return {win: -s.turn, why: 'Oynayacak hamle kalmadı'};
    if (reps >= 3) return {win: 0, why: 'Aynı konum üç kez tekrarlandı'};
    if (s.hm >= 80) return {win: 0, why: '40 hamledir taş alınmadı'};
    return null;
  }
  function evaluate(s) {
    let v = 0, w = 0, l = 0; const K = s.tr ? 480 : 165;
    for (let i = 0; i < 64; i++) {
      const p = s.b[i]; if (!p) continue;
      const r = i >> 3, c = i & 7, u = p > 0 ? 1 : -1, adv = p > 0 ? 7 - r : r;
      let a = 0;
      if (p === u) {
        a = 100 + (s.tr ? adv * 3 + (adv > 4 ? (adv - 4) * 8 : 0) : adv * 2 + (adv > 4 ? (adv - 4) * 5 : 0));
        if (!s.tr && adv === 0) a += 9;
        if (c > 1 && c < 6) a += 4;
        // yan yana duran taşlar birbirini korur
        if (c < 7 && s.tr && s.b[i + 1] * u > 0) a += 3;
      } else a = K + (s.tr ? 0 : 6 - Math.abs(r * 2 - 7) / 2 - Math.abs(c * 2 - 7) / 2);
      v += u * a; if (p > 0) w += a; else l += a;
    }
    v += v / (w + l) * 160; // öndeyken taş değişimini teşvik et
    return Math.round(v * s.turn) + 3;
  }
  const sq = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));
  return {init, moves, pseudo: moves, play, key, result, evaluate, noMovesLose: true,
    order: (s, m) => m.x.length * 1e5, noisy: m => m.x.length > 0,
    name: (s, m) => m.x.length ? [m.f, ...m.p].map(sq).join('x') : sq(m.f) + '-' + sq(m.p[0]),
    from: m => m.f, to: m => m.p[m.p.length - 1], path: m => m.p, id: m => m.f + ':' + m.p.join('.') + ':' + m.x.join('.')};
})();
