// Quoridor, gizli duvarlar: iki taraf önce duvarlarını gizlice dizer, sonra yalnız piyonlar yürür.
// Duvar yalnız rakibi durdurur ve rakip çarpınca görünür, sıra karşıya geçer. Kendi duvarından geçersin.
// Böylece iki tarafın duvarları birleşip yolu kapatamaz, kimse bilmeden yasak bir duvar koymuş olmaz.
// Hamleler: ilk ikisi {w: [duvarlar]} dizilişi, sonrakiler 0-80 piyon hedefi (-1 pas). Duvar kodu Quoridor ile aynı: 100+k yatay, 200+k dikey.
(() => {
  const Q = self.GAMES.quoridor, nm = Q.name, DL = [-9, 1, 9, -1], MAX = 10;
  const EDGE = new Uint8Array(81); for (let i = 0; i < 81; i++) EDGE[i] = (i < 9 ? 1 : 0) | (i % 9 === 8 ? 2 : 0) | (i > 71 ? 4 : 0) | (i % 9 === 0 ? 8 : 0);
  const START = [76, 4], GOAL = [0, 8], me = s => s.turn > 0 ? 0 : 1, rowDone = (i, q) => (q / 9 | 0) === GOAL[i];
  function put(bl, w) { const v = w >= 200, k = w % 100, a = (k >> 3) * 9 + (k & 7); if (v) { bl[a] |= 2; bl[a + 9] |= 2; bl[a + 1] |= 8; bl[a + 10] |= 8; } else { bl[a] |= 4; bl[a + 1] |= 4; bl[a + 9] |= 1; bl[a + 10] |= 1; } return bl; }
  const mask = l => l.reduce(put, EDGE.slice());
  const wallOf = (l, q, k) => l.find(w => put(new Uint8Array(81), w)[q] >> k & 1); // q karesinin k yönünü kapatan duvar
  function reach(bl, i, from) { // hedefe uzaklık, yol yoksa 255
    const d = new Uint8Array(81).fill(255), q = [from]; d[from] = 0;
    for (let h = 0; h < q.length; h++) { if (rowDone(i, q[h])) return d[q[h]]; for (let k = 0; k < 4; k++) if (!(bl[q[h]] >> k & 1)) { const x = q[h] + DL[k]; if (d[x] === 255) { d[x] = d[q[h]] + 1; q.push(x); } } }
    return 255;
  }
  const clash = (a, b) => { const k = a % 100, j = b % 100, va = a >= 200, vb = b >= 200; return k === j || va === vb && (va ? Math.abs(k - j) === 8 : Math.abs(k - j) === 1 && k >> 3 === j >> 3); };
  const okWall = w => w % 1 === 0 && w >= 100 && w < 264 && w % 100 < 64;
  // i tarafının dizilişine w eklenebilir mi: kendi duvarlarıyla çakışmasın, rakibin yolu açık kalsın
  const canAdd = (i, l, w) => okWall(w) && l.length < MAX && !l.some(x => clash(x, w)) && reach(mask([...l, w]), 1 - i, START[1 - i]) < 255;
  const valid = (i, l) => Array.isArray(l) && l.length <= MAX && l.every((w, n) => canAdd(i, l.slice(0, n), w));

  const init = () => ({hid: true, p: START.slice(), w: [MAX, MAX], L: [null, null], bl: [EDGE, EDGE], kn: [EDGE, EDGE], ok: [new Uint8Array(81), new Uint8Array(81)], sh: [[], []], turn: 1, hm: 0, bump: null});
  const phase = s => s.hm < 2; // diziliş sürüyor
  // Hedefe götüren kenarlar: [kare, yön] listesi. Bilinen duvarlara göre (kn), yani oyuncu neyi görüyorsa o.
  function ways(s) {
    const i = me(s), bl = s.kn[i], a = s.p[i], o = s.p[1 - i], out = new Map();
    for (let k = 0; k < 4; k++) {
      if (bl[a] >> k & 1) continue; const n = a + DL[k]; if (n !== o) { out.set(n, [[a, k]]); continue; }
      if (!(bl[o] >> k & 1)) out.set(o + DL[k], [[a, k], [o, k]]);
      else for (const j of [(k + 1) % 4, (k + 3) % 4]) if (!(bl[o] >> j & 1)) out.set(o + DL[j], [[a, k], [o, j]]);
    }
    return out;
  }
  function moves(s) { if (Q.over(s)) return []; if (phase(s)) return [{w: []}]; const l = [...ways(s).keys()]; return l.length ? l : [-1]; }
  function play(s, m) {
    const i = me(s), n = {...s, _m: undefined, turn: -s.turn, hm: s.hm + 1, bump: null};
    if (phase(s)) { const l = m.w.slice(); n.L = s.L.slice(); n.L[i] = l; n.w = s.w.slice(); n.w[i] = l.length; n.bl = s.bl.slice(); n.bl[1 - i] = mask(l); return n; }
    if (m === -1) return n;
    const open = s.ok[i].slice();
    for (const [q, k] of ways(s).get(m)) {
      if (s.bl[i][q] >> k & 1) { // çarptı: duvar görünür, piyon yerinde kalır
        const w = wallOf(s.L[1 - i], q, k); n.kn = s.kn.slice(); n.kn[i] = put(s.kn[i].slice(), w); n.sh = s.sh.slice(); n.sh[1 - i] = [...s.sh[1 - i], w]; n.w = s.w.slice(); n.w[1 - i]--; n.bump = {w, u: s.turn}; n.ok = s.ok.slice(); n.ok[i] = open; return n;
      }
      open[q] |= 1 << k; open[q + DL[k]] |= 1 << (k + 2) % 4;
    }
    n.p = s.p.slice(); n.p[i] = m; n.ok = s.ok.slice(); n.ok[i] = open; return n;
  }
  const key = s => [s.turn, s.hm < 2 ? s.hm : 2, s.p, (s.L[0] || []).join('.'), (s.L[1] || []).join('.'), s.sh[0].length, s.sh[1].length].join('|');
  const name = (s, m) => m === -1 ? 'pas' : m.w ? m.w.length + ' duvar' : nm(s, m) + (play(s, m).bump ? ' ✕' : '');
  // Çizim için duvarlar: eyes = duvarları tam görünen taraflar (1 beyaz, 2 siyah), çarpılanlar hep görünür
  function show(s, eyes, plan) { return [0, 1].map(i => ({i, all: plan?.i === i ? plan.l : eyes >> i & 1 ? s.L[i] || [] : s.sh[i], hit: s.sh[i]})); }

  // ---------- yapay zekâ: rakibin duvarlarını bilmez, yalnız çarptıklarını ve geçtiği yerleri kullanır
  function plan(s, i, prior) { // her karenin hedefe beklenen maliyeti (Dijkstra)
    const c = new Float64Array(81).fill(1e9), done = new Uint8Array(81); for (let x = 0; x < 9; x++) c[GOAL[i] * 9 + x] = 0;
    for (;;) { let q = -1; for (let x = 0; x < 81; x++) if (!done[x] && (q < 0 || c[x] < c[q])) q = x; if (q < 0 || c[q] >= 1e9) return c; done[q] = 1;
      for (let k = 0; k < 4; k++) if (!(s.kn[i][q] >> k & 1)) { const x = q + DL[k], v = c[q] + 1 + risk(s, i, q, k, prior); if (v < c[x]) c[x] = v; } }
  }
  const risk = (s, i, q, k, prior) => s.ok[i][q] >> k & 1 ? 0 : prior * (k % 2 ? .09 : .2) * (s.w[1 - i] / MAX) * 2.4;
  function walk(s, level, rand) {
    const l = [...ways(s)], i = me(s); if (!l.length) return -1; if (rand() < [.35, .15, .04, 0, 0][level]) return l[rand() * l.length | 0][0];
    const pr = [0, 0, .5, 1, 1][level], c = plan(s, i, pr); let best = -1, bv = 1e18;
    for (const [m, e] of l) { const v = c[m] + e.reduce((a, [q, k]) => a + risk(s, i, q, k, pr), 0) + rand() * .05; if (v < bv) { bv = v; best = m; } } return best;
  }
  function explore(i, l, rand) { // duvarları bilmeyen biri bu dizilişi kaç turda geçer
    let s = init(); s = play(play(s, {w: i ? [] : l}), {w: i ? l : []}); s = {...s, p: i ? [76, 40] : [40, 4], turn: i ? 1 : -1}; const u = s.turn; let n = 0;
    s.p[i] = rowDone(1 - i, 0) ? 80 : 0; // karşı piyon yolda durmasın
    while (!rowDone(1 - i, s.p[1 - i]) && n < 90) { s = {...play(s, walk(s, 2, rand)), turn: u}; n++; } return n;
  }
  function layout(i, level = 3, rand = Math.random, ms = 900) {
    const t0 = Date.now(), any = () => { const l = []; for (let n = 0; n < 400 && l.length < MAX; n++) { const w = (rand() < .68 ? 100 : 200) + (rand() * 64 | 0); if (canAdd(i, l, w)) l.push(w); } return l; };
    const val = l => { let a = 0; for (let n = 0; n < 4; n++) a += explore(i, l, rand); return a; };
    let best = any(), bv = val(best);
    for (let n = 0, N = [0, 8, 40, 110, 260][level]; n < N && Date.now() - t0 < ms; n++) {
      let l = best.slice(); for (let j = 0; j < 1 + rand() * 3; j++) l.splice(rand() * l.length | 0, 1);
      for (let j = 0; j < 60 && l.length < MAX; j++) { const near = l.length && rand() < .5 ? l[rand() * l.length | 0] % 100 + [1, 2, 8, 7, 9, -1, -2, -8][rand() * 8 | 0] : rand() * 64 | 0, w = (rand() < .68 ? 100 : 200) + near; if (near >= 0 && near < 64 && canAdd(i, l, w)) l.push(w); }
      const v = val(l); if (v >= bv) { best = l; bv = v; }
    }
    return best;
  }
  const choose = (s, level, rand = Math.random) => ({move: phase(s) ? {w: layout(me(s), level, rand)} : walk(s, level, rand), score: 0, depth: 0});
  // İnceleme için: bütün duvarlar bilinirken kalan yolların farkı
  function chance(s) {
    if (phase(s)) return .5; const d = [0, 1].map(i => { let q = s.p[i], n = reach(s.bl[i], i, q); return n + s.w[1 - i] * .25; });
    return Math.min(.98, Math.max(.02, 1 / (1 + Math.exp(-.3 * (d[1] - d[0] + s.turn / 2)))));
  }
  function result(s, reps) { const w = Q.over(s); return w ? {win: w, why: 'Karşı kenara ulaşıldı'} : reps >= 3 && !phase(s) ? {win: 0, why: 'Aynı konum üç kez tekrarlandı'} : null; }
  const H = {init, moves, play, key, name, result, steps: s => [...ways(s).keys()]};
  for (const f in H) { const old = Q[f]; Q[f] = f === 'init' ? o => o?.hide ? init() : old(o) : (s, ...a) => s.hid ? H[f](s, ...a) : old(s, ...a); }
  Q.hid = {phase, canAdd, valid, clash, layout, choose, chance, show, MAX};
})();
