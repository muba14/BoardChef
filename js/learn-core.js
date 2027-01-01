// Derslerdeki ve maçlardaki yazılı hamleleri oyun konumlarına çevirir.
self.LearnCore = (() => {
  const G = self.GAMES, A = 'abcdefghijklmno';
  function idx(g, q) {
    if (g === 'tavla') return +q;
    const c = A.indexOf(q[0]), r = +q.slice(1);
    return g === 'gomoku' ? (15 - r) * 15 + c : g === 'quoridor' ? (9 - r) * 9 + c : g === 'reversi' ? (r - 1) * 8 + c : g === 'hex' ? (r - 1) * 11 + c : (8 - r) * 8 + c;
  }
  const num = n => { const r = n - 1 >> 2, k = (n - 1) % 4; return 63 - (r * 8 + (r % 2 ? 2 * k : 2 * k + 1)); }; // dama yazımındaki 1-32
  function start(g, it) {
    const E = G[g], P = it.pos;
    if (!P) return E.init({variant: it.v || 'turkish', n: 11});
    if (g === 'chess') return E.fromFEN(P);
    if (g === 'tavla') { const s = E.init(), f = o => { const a = new Int8Array(26); for (const k in o) a[k] = o[k]; return a; }; return {...s, w: f(P.w), k: f(P.k), turn: it.turn || 1}; }
    const sec = Object.fromEntries(P.split(' ').map(x => [x[0], x.slice(2).split(',')]));
    let s = E.init({variant: it.v || 'turkish', n: 11});
    if (g === 'checkers' || g === 'reversi') {
      s.b = new Int8Array(64); for (const [k, u] of [['w', 1], ['b', -1]]) for (const q of sec[k] || []) s.b[idx(g, q.replace('K', ''))] = q[0] === 'K' ? 2 * u : u;
      s.turn = it.turn || 1; s.n = s.b.reduce((n, p) => n + !!p, 0); return s;
    }
    if (g === 'quoridor') {
      for (const [k, base] of [['h', 100], ['v', 200]]) (sec[k] || []).forEach((q, i) => { s.turn = i % 2 ? -1 : 1; s = E.play(s, base + (8 - q[1]) * 8 + A.indexOf(q[0])); });
      return {...s, p: [idx(g, sec.w[0]), idx(g, sec.b[0])], turn: it.turn || 1};
    }
    for (const [k, u] of [['b', -1], ['w', 1]]) for (const q of sec[k] || []) { s.turn = u; s = E.play(s, idx(g, q)); }
    return {...s, turn: it.turn || -1};
  }
  function parse(g, s, t) {
    const E = G[g];
    if (g === 'chess') { const f = idx(g, t.slice(0, 2)), o = idx(g, t.slice(2, 4)), p = t[4] ? ' nbrq'.indexOf(t[4]) + 1 : 0; return E.moves(s).find(m => E.from(m) === f && E.to(m) === o && E.promo(m) === p); }
    if (g === 'checkers') {
      const p = /^\d/.test(t) ? t.split(/[-x]/).map(n => num(+n)) : t.match(/../g).map(q => idx(g, q)), e = p[p.length - 1];
      return E.moves(s).find(m => m.f === p[0] && E.to(m) === e && (p.length < 3 || p.slice(1).every((q, i) => q === m.p[i])));
    }
    if (g === 'tavla') { const [d, m] = t.split(':'); return {d: [+d[0], +d[1]], m: m ? m.split(',').map(x => x.split('/').map(Number)) : []}; }
    if (g === 'reversi' && t === 'pas') return -1;
    return E.moves(s).find(m => E.name(s, m) === t);
  }
  function build(g, it) {
    let s = start(g, it); const mv = [];
    for (const t of (it.pre || '').split(' ').filter(Boolean)) s = G[g].play(s, parse(g, s, t));
    const st = [s];
    for (const t of (it.mv || '').split(' ').filter(Boolean)) {
      const m = parse(g, s, t); if (m === undefined) throw Error(`${g} "${it.t}": ${t} oynanamaz`);
      if (g === 'tavla') { let x = s, l = G.tavla.expand(m.d); for (const y of m.m) { if (!G.tavla.steps(x, l).some(z => z[0] === y[0] && z[1] === y[1])) throw Error(`tavla "${it.t}": ${t} oynanamaz`); x = G.tavla.step(x, ...y); l = G.tavla.drop(l, y[1]); } if (G.tavla.steps(x, l).length) throw Error(`tavla "${it.t}": ${t} eksik`); }
      mv.push(m); st.push(s = G[g].play(s, m));
    }
    const zone = {}; for (const k in it.z || {}) for (const q of it.z[k].split(' ')) zone[idx(g, q)] = k;
    return {st, mv, zone};
  }
  return {idx, build};
})();
