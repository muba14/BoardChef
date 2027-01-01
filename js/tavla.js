// Tavla. Her oyuncunun dizisi kendi gözünden: [0] toplanan, [1..24] evine uzaklık, [25] kırık.
// w: beyaz, k: siyah. Tur: {d: [zar, zar], m: [[nereden, zar], ...]}
(self.GAMES ||= {}).tavla = (() => {
  const setup = () => { const a = new Int8Array(26); a[24] = 2; a[13] = 5; a[8] = 3; a[6] = 5; return a; };
  const init = (o = {}) => ({w: setup(), k: setup(), turn: o.first || 1, hm: 0});
  const mine = s => s.turn > 0 ? s.w : s.k, opp = s => s.turn > 0 ? s.k : s.w;
  const to = (f, d) => Math.max(0, f - d);
  function can(a, o, f, d) {
    if (a[f] < 1 || a[25] && f !== 25) return false;
    const t = f - d; if (t > 0) return o[25 - t] < 2;
    for (let i = 7; i < 26; i++) if (a[i]) return false;
    if (t < 0) for (let i = f + 1; i < 7; i++) if (a[i]) return false;
    return true;
  }
  function step(s, f, d) { // tek pul oynat, sıra değişmez
    const a = mine(s).slice(), o = opp(s).slice(), t = to(f, d); a[f]--; a[t]++;
    let hit = false; if (t && o[25 - t] === 1) { o[25 - t] = 0; o[25]++; hit = true; }
    return {w: s.turn > 0 ? a : o, k: s.turn > 0 ? o : a, turn: s.turn, hm: 0, hit};
  }
  const singles = (s, dice) => { const o = [], a = mine(s), b = opp(s); for (const d of new Set(dice)) for (let f = 25; f; f--) if (can(a, b, f, d)) o.push([f, d]); return o; };
  const drop = (dice, d) => { const i = dice.indexOf(d); return dice.filter((_, j) => j !== i); };
  const expand = ([a, b]) => a === b ? [a, a, a, a] : [a, b];
  function most(s, dice) { let best = 0; for (const [f, d] of singles(s, dice)) { best = Math.max(best, 1 + most(step(s, f, d), drop(dice, d))); if (best === dice.length) break; } return best; }
  // Kalan zarlarla oynanabilecek adımlar: en çok zarı kullanmak zorunlu, tek zar oynanabiliyorsa büyüğü
  function steps(s, dice) {
    const l = singles(s, dice); if (!l.length) return l;
    const n = most(s, dice); let ok = l.filter(([f, d]) => 1 + most(step(s, f, d), drop(dice, d)) === n);
    if (n === 1 && dice.length === 2 && dice[0] !== dice[1]) { const h = Math.max(...dice), b = ok.filter(x => x[1] === h); if (b.length) ok = b; }
    return ok;
  }
  const apply = (s, m) => m.reduce((t, [f, d]) => step(t, f, d), s);
  function play(s, m) { const t = apply(s, m.m); return {w: t.w, k: t.k, turn: -s.turn, hm: 0}; }
  function turns(s, dice) { // farklı sonuç veren bütün turlar
    const all = expand(dice), seen = new Map(), n = most(s, all); if (!n) return [{m: [], s}];
    const dbl = dice[0] === dice[1], hi = Math.max(...dice);
    const go = (t, left, m, lim) => {
      if (m.length === n) { if (n === 1 && !dbl && m[0][1] !== hi && singles(s, [hi]).length) return; const k = t.w.join() + t.k.join(); if (!seen.has(k)) seen.set(k, {m, s: t}); return; }
      for (const [f, d] of singles(t, left)) if (!dbl || f <= lim) go(step(t, f, d), drop(left, d), [...m, [f, d]], f);
    };
    go(s, all, [], 25); return [...seen.values()];
  }
  function result(s) {
    const w = s.w[0] === 15 ? 1 : s.k[0] === 15 ? -1 : 0; if (!w) return null;
    const mars = !(w > 0 ? s.k : s.w)[0]; return {win: w, pts: mars ? 2 : 1, why: mars ? 'Mars! Kaybeden hiç pul toplayamadı' : 'Bütün pullar toplandı'};
  }
  const pips = (s, u) => (u > 0 ? s.w : s.k).reduce((n, c, i) => n + c * i, 0);

  // ---------- yapay zekâ: kendi kendine oynayarak eğitilmiş küçük sinir ağı
  let net; const IN = 196;
  function load() { const {h, q, w} = self.TAVLA_NET, f = Float32Array.from(w, x => x / q); return {h, w: f.subarray(0, IN * h), bh: f.subarray(IN * h, IN * h + h), v: f.subarray(IN * h + h, IN * h + 4 * h), bo: f.subarray(IN * h + 4 * h)}; }
  const z = new Float32Array(64);
  function probs(me, op) { // zar atacak oyuncunun gözünden: kazanma, marsla kazanma, mars olma
    net ||= load(); const {h, w, bh, v, bo} = net; for (let j = 0; j < h; j++) z[j] = bh[j];
    const add = (i, x) => { const k = i * h; for (let j = 0; j < h; j++) z[j] += w[k + j] * x; };
    for (let p = 0; p < 2; p++) { const a = p ? op : me, o = p * 98; for (let i = 1; i < 25; i++) { const c = a[i], k = o + (i - 1) * 4; if (!c) continue; if (c === 1) add(k, 1); else { add(k + 1, 1); if (c > 2) add(k + 2, 1); if (c > 3) add(k + 3, (c - 3) / 2); } } if (a[25]) add(o + 96, a[25] / 2); if (a[0]) add(o + 97, a[0] / 15); }
    let A = bo[0], B = bo[1], C = bo[2]; for (let j = 0; j < h; j++) { const x = 1 / (1 + Math.exp(-z[j])); A += x * v[j * 3]; B += x * v[j * 3 + 1]; C += x * v[j * 3 + 2]; }
    const g = x => 1 / (1 + Math.exp(-x)); return [g(A), g(B), g(C)];
  }
  const equity = (me, op) => { const [a, b, c] = probs(me, op); return 2 * a - 1 + b - c; };
  const after = t => { const a = mine(t), o = opp(t); return a[0] === 15 ? (o[0] ? 1 : 2) : -equity(o, a); }; // oynayanın gözünden
  function choose(s, dice, level, rand = Math.random) {
    let l = turns(s, dice).map(t => ({m: t.m, s: t.s, v: after(t.s)})).sort((a, b) => b.v - a.v);
    const noise = [.9, .35, .12, 0, 0][level], done = m => ({move: {d: dice, m: m.m}, score: m.v});
    if (l.length === 1 || l[0].v >= 1 && mine(l[0].s)[0] === 15) return done(l[0]);
    if (noise) { for (const x of l) x.v += (rand() - .5) * noise; l.sort((a, b) => b.v - a.v); }
    if (level === 4) { // rakibin 21 zarının hepsine en iyi cevabını hesaba kat
      const t0 = Date.now(); l = l.slice(0, 8);
      for (const x of l) {
        if (Date.now() - t0 > 2200) { x.v -= 9; continue; }
        let v = 0; const t = {w: x.s.w, k: x.s.k, turn: -s.turn};
        for (let a = 1; a < 7; a++) for (let b = a; b < 7; b++) { let best = -9; for (const r of turns(t, [a, b])) { const e = after(r.s); if (e > best) best = e; } v -= best * (a === b ? 1 : 2) / 36; }
        x.v = v;
      }
      l.sort((a, b) => b.v - a.v);
    }
    return done(l[0]);
  }
  const roll = () => { const o = [], b = new Uint8Array(1); while (o.length < 2) { crypto.getRandomValues(b); if (b[0] < 252) o.push(b[0] % 6 + 1); } return o.sort((x, y) => y - x); };
  const nm = (f, d) => (f === 25 ? 'bar' : f) + '/' + (to(f, d) || 'çık');
  function name(s, m) { let t = s; const o = []; for (const [f, d] of m.m) { t = step(t, f, d); o.push(nm(f, d) + (t.hit ? '*' : '')); } return m.d.join('-') + ': ' + (o.join(' ') || 'pas'); }
  return {init, play, apply, step, steps, singles, turns, expand, drop, to, result, pips, choose, probs, after, roll, name, mine, opp,
    key: s => s.w.join() + '|' + s.k.join() + s.turn, moves: () => [0], noisy: () => false};
})();
