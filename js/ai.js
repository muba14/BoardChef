// Oyunların ortak yapay zekâsı (tavla ve Hex kendi dosyasında): kademeli derinleşen alfa-beta araması.
self.AI = (() => {
  const LEVELS = [
    {depth: 1, ms: 300, noise: 140, slip: .3},
    {depth: 2, ms: 500, noise: 55, slip: .1},
    {depth: 3, ms: 900, noise: 18, slip: 0},
    {depth: 5, ms: 1200, noise: 0, slip: 0},
    {depth: 60, ms: 2800, noise: 0, slip: 0}];
  const MATE = 1e6, STOP = {};

  function think(game, s, {level = 2, history = [], ms, ply = 99, rand = Math.random, dice, full} = {}) {
    const G = self.GAMES[game]; if (s.hid) return G.hid.choose(s, level, rand); if (G.choose) return G.choose(s, dice, level, rand, ms);
    const L = LEVELS[level], start = Date.now();
    const limit = start + Math.min(L.ms, ms ?? 1e9), tt = new Map(), hist = new Map(), kill = [];
    const seen = new Set(history); let nodes = 0;
    const path = [];

    function quiet(s, a, b, ply) {
      if (!(++nodes & 511) && Date.now() > limit) throw STOP;
      if (game !== 'chess') {
        // Damada alma zorunlu: alma sürdükçe aramaya devam et
        if (game === 'checkers') {
          const ms = G.moves(s); if (!ms.length) return ply - MATE;
          if (ms[0].x.length && ply < 40) { let best = -MATE; for (const m of ms) { const v = -quiet(G.play(s, m), -b, -a, ply + 1); if (v > best) best = v; if (v > a) a = v; if (a >= b) break; } return best; }
        }
        return G.evaluate(s);
      }
      let best = G.evaluate(s); if (best >= b) return best; if (best > a) a = best;
      const ms = G.pseudo(s, true); const sc = ms.map(m => G.order(s, m));
      for (let i = 0; i < ms.length; i++) {
        pick(ms, sc, i); const n = G.play(s, ms[i]); if (G.illegal(n)) continue;
        const v = -quiet(n, -b, -a, ply + 1); if (v > best) best = v; if (v > a) a = v; if (a >= b) break;
      }
      return best;
    }
    function pick(ms, sc, i) {
      let k = i; for (let j = i + 1; j < ms.length; j++) if (sc[j] > sc[k]) k = j;
      if (k !== i) { let t = ms[i]; ms[i] = ms[k]; ms[k] = t; t = sc[i]; sc[i] = sc[k]; sc[k] = t; }
    }
    function scoreMoves(s, ms, best, ply) {
      const k = kill[ply];
      return ms.map(m => { const id = G.id(m); return id === best ? 1e9 : G.order(s, m) || (id === k ? 8e5 : hist.get(id) || 0); });
    }
    function search(s, d, a, b, ply, nul) {
      if (!(++nodes & 511) && Date.now() > limit) throw STOP;
      if (G.over) { const w = G.over(s); if (w) return w === s.turn ? MATE - ply : ply - MATE; }
      const k = G.key(s);
      if (ply && (seen.has(k) || path.includes(k))) return 0;
      if (s.hm && game !== 'quoridor' && s.hm >= (game === 'chess' ? 100 : 80)) return 0;
      const chk = game === 'chess' ? G.inCheck(s) : G.forced ? G.forced(s) > 0 : false; if (chk) d++;
      if (d <= 0) return quiet(s, a, b, ply);
      const e = tt.get(k); let tm;
      if (e) {
        tm = e.m;
        if (e.d >= d && ply) { let v = e.v; if (v > MATE - 500) v -= ply; else if (v < 500 - MATE) v += ply;
          if (e.f === 0 || e.f === 1 && v >= b || e.f === 2 && v <= a) return v; }
      }
      if (game === 'chess' && nul && !chk && d >= 3 && b < MATE - 500 && G.canPass(s) && G.evaluate(s) >= b) {
        const v = -search(G.pass(s), d - 3, -b, 1 - b, ply + 1, false); if (v >= b) return v;
      }
      const ms = G.pseudo(s), sc = scoreMoves(s, ms, tm, ply), a0 = a; let best = -Infinity, bm, n = 0;
      path.push(k);
      for (let i = 0; i < ms.length; i++) {
        pick(ms, sc, i); const m = ms[i], c = G.play(s, m); if (G.illegal && G.illegal(c)) continue;
        n++; let v; const loud = G.noisy(m);
        if (n === 1) v = -search(c, d - 1, -b, -a, ply + 1, true);
        else {
          const r = n > 4 && d > 2 && !loud && !chk ? (n > 14 ? 2 : 1) : 0;
          v = -search(c, d - 1 - r, -a - 1, -a, ply + 1, true);
          if (v > a && (r || v < b)) v = -search(c, d - 1, -b, -a, ply + 1, true);
        }
        if (v > best) { best = v; bm = G.id(m); }
        if (v > a) a = v;
        if (a >= b) { if (!loud) { kill[ply] = G.id(m); hist.set(G.id(m), Math.min(7e5, (hist.get(G.id(m)) || 0) + d * d)); } break; }
      }
      path.pop();
      if (!n) return G.terminal ? G.terminal(s) : chk || G.noMovesLose ? ply - MATE : 0;
      if (tt.size > 6e5) tt.clear();
      let v = best; if (v > MATE - 500) v += ply; else if (v < 500 - MATE) v -= ply;
      tt.set(k, {d, v, m: bm, f: best >= b ? 1 : best <= a0 ? 2 : 0});
      return best;
    }

    const legal = new Set(G.moves(s).map(G.id));
    let root = G.pseudo(s).filter(m => legal.has(G.id(m)));
    if (!root.length) return null;
    if (root.length === 1 && !full) return {move: root[0], depth: 0, nodes: 0, score: 0};
    if (G.force && level > 1) { const f = G.force(s, [0, 0, 1, 5, 12][level]); if (f >= 0) return {move: f, depth: 0, nodes, score: MATE}; }
    let list = root.map(m => ({m, v: G.order(s, m)})).sort((x, y) => y.v - x.v), done = 0;
    // Açılışta güçlü seviyeler de hep aynı hamleyi oynamasın
    const opening = ply < 4 && level > 2, noise = opening ? 14 : L.noise, exact = noise > 0, max = Math.min(opening ? 4 : L.depth, G.left ? G.left(s) : 99);
    const k0 = G.key(s);
    try {
      for (let d = 1; d <= max; d++) {
        const cur = []; let a = -Infinity;
        path.length = 0; path.push(k0);
        for (const {m} of list) {
          const c = G.play(s, m); let v;
          try {
            if (exact || !cur.length) v = -search(c, d - 1, -MATE * 2, exact ? MATE * 2 : -a === Infinity ? MATE * 2 : -a, 1, true);
            else { v = -search(c, d - 1, -a - 1, -a, 1, true); if (v > a) v = -search(c, d - 1, -MATE * 2, -a, 1, true); }
          } catch (x) {
            // Süre doldu: bu derinlikte daha iyi bir hamle bulunduysa onu öne al
            if (x === STOP && cur.length && !exact) { cur.sort((p, q) => q.v - p.v); const w = cur[0]; list = [w, ...list.filter(z => z.m !== w.m)]; }
            throw x;
          }
          cur.push({m, v: !exact && v <= a ? -Infinity : v}); if (v > a) a = v;
        }
        cur.sort((x, y) => y.v - x.v); list = cur; done = d;
        if (Math.abs(list[0].v) > MATE - 500 || !exact && Date.now() - start > (limit - start) * .55) break;
      }
    } catch (x) { if (x !== STOP) throw x; }
    let best = list[0];
    if (exact && done && Math.abs(best.v) < MATE - 500) {
      if (rand() < L.slip) best = list[Math.floor(rand() * Math.min(5, list.length))];
      else { let bv = -Infinity; for (const x of list) { const v = x.v + rand() * noise; if (v > bv) { bv = v; best = x; } } }
    }
    return {move: best.m, depth: done, nodes, score: best.v, ms: Date.now() - start};
  }

  // ---------- konum değerlendirme: beyazın kazanma ihtimali ve en iyi hamle
  // Eğimler, yapay zekânın kendisiyle oynadığı maçlarda skorun sonucu ne kadar bildirdiğinden hesaplandı.
  const SLOPE = {chess: .003, turkish: .004, classic: .0105, quoridor: .0019, reversi: .0053, gomoku: .0025};
  const round = x => Math.round(x * 1000) / 1000;
  function analyze(game, s, {ms = 220, history = [], move} = {}) { // move: tavlada o turda oynanan
    const G = self.GAMES[game], white = p => round(s.turn > 0 ? p : 1 - p);
    if (game === 'tavla') {
      const o = {p: white(G.probs(G.mine(s), G.opp(s))[0])}; if (!move) return o;
      const val = t => G.after(t), l = G.turns(s, move.d), v = l.map(t => val(t.s)), best = Math.max(...v), me = val(G.apply(s, move.m));
      return {...o, b: {d: move.d, m: l[v.indexOf(best)].m}, l: Math.max(0, Math.round((best - me) * 500 - 10) / 10), f: l.length < 2 ? 1 : 0};
    }
    if (s.hid) return {p: round(G.hid.chance(s)), b: null, f: 1}; // gizli duvarlarda hamle puanlanmaz
    const f = G.moves(s).length < 2 ? 1 : 0;
    if (game === 'hex') {
      if (s.swap && !s.n) return {p: .5, b: null, f: 1}; // devralma varken ilk taşın değeri ikinci hamlede belli olur
      const r = G.choose({...s, swap: false}, 0, 4, Math.random, ms), w = Math.min(1, Math.max(0, .5 + (r.score - .5) * 1.5)), swap = s.swap && s.n === 1 && w < .5;
      return {p: white(swap ? 1 - w : w), b: swap ? -2 : r.move, f};
    }
    const r = think(game, s, {level: 4, history, ms, full: true}); if (!r) return {p: .5, b: null, f: 1};
    const k = SLOPE[game === 'checkers' ? s.tr ? 'turkish' : 'classic' : game], v = r.score;
    return {p: white(v > MATE - 500 ? 1 : v < 500 - MATE ? 0 : Math.min(.99, Math.max(.01, 1 / (1 + Math.exp(-k * v))))), b: r.move, f};
  }
  return {think, analyze, LEVELS};
})();
