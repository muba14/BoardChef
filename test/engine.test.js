// node test/engine.test.js
const fs = require('fs'), path = require('path'), assert = require('assert'); globalThis.self = globalThis;
for (const f of ['chess', 'checkers', 'quoridor', 'reversi', 'gomoku', 'hex', 'tavla-net', 'tavla', 'ai']) (0, eval)(fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8'));
const {chess: C, checkers: D, quoridor: Q, reversi: R, gomoku: M, tavla: T} = GAMES;
const perft = (G, s, d) => d ? G.moves(s).reduce((n, m) => n + perft(G, G.play(s, m), d - 1), 0) : 1;

// Satranç: bilinen perft sayıları
for (const [fen, d, n] of [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 4, 197281],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379]]) assert.equal(perft(C, C.fromFEN(fen), d), n, fen);
{ // artımlı anahtar tutarlı mı
  let s = C.init(); for (let i = 0; i < 80; i++) { const m = C.moves(s); if (!m.length) break; s = C.play(s, m[i * 7 % m.length]); const {pa, pc} = s; let k = C.key(s); const t = {...s}; assert.equal(C.key(t), k); }
}
// Klasik dama: bilinen perft (İngiliz daması)
[7, 49, 302, 1469, 7361, 36768, 179740].forEach((n, i) => assert.equal(perft(D, D.init({variant: 'classic'}), i + 1), n));

// Türk daması
const put = o => { const b = new Int8Array(64); for (const k in o) b[(8 - k[1]) * 8 + k.charCodeAt(0) - 97] = o[k]; return {b, turn: 1, tr: true, hm: 0}; };
const nm = s => D.moves(s).map(m => D.name(s, m)).sort();
assert.equal(D.moves(D.init()).length, 8);
assert.deepEqual(nm(put({d4: 1, h8: -1})), ['d4-c4', 'd4-d5', 'd4-e4']);
assert.deepEqual(nm(put({d4: 1, d5: -1, d7: -1, a4: 1, b4: -1})), ['d4xd6xd8']);            // en çok alan zorunlu
assert.deepEqual(nm(put({a1: 2, a4: -1, h8: -1})), ['a1xa5', 'a1xa6', 'a1xa7', 'a1xa8']);     // dama uzaktan alır
assert.deepEqual(nm(put({d4: 1, d3: -1, h8: -1})).includes('d4xd2'), false);                    // geri almak yok
{ const s = put({d7: 1, h2: -1}), n = D.play(s, D.moves(s).find(m => m.p[0] === 3)); assert.equal(n.b[3], 2); }

// Quoridor
let q = Q.init(); assert.equal(Q.moves(q).length, 3 + 128);
q = {...q, p: [40, 31]}; assert.deepEqual(Q.steps(q).sort((a, b) => a - b), [22, 39, 41, 49]); // düz atlama
q = Q.play({...q, turn: -1}, 100 + 2 * 8 + 4); q = {...q, turn: 1};
assert.deepEqual(Q.steps(q).sort((a, b) => a - b), [30, 32, 39, 41, 49]);                      // çapraz geçiş
{ let s = Q.init(); for (const m of [124, 126, 128 + 0]) if (Q.moves(s).includes(m)) s = Q.play(s, m); 
  for (let g = 0; g < 20; g++) { let s = Q.init(), n = 0; while (!Q.over(s) && n++ < 200) { const m = Q.moves(s); assert(m.length); s = Q.play(s, m[Math.random() * m.length | 0]); assert(!Q.illegal(s)); } } }

// Yapay zekâ: tek ve iki hamlede mat
for (const [f, w] of [['6k1/5ppp/8/8/8/8/8/R3K3 w - - 0 1', 'Ka8#'], ['r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1', 'Vxf7#']]) {
  const s = C.fromFEN(f); assert.equal(C.name(s, AI.think('chess', s, {level: 3}).move), w); }
{ const s = C.fromFEN('kbK5/pp6/1P6/8/8/8/8/R7 w - - 0 1'); assert.equal(C.name(s, AI.think('chess', s, {level: 4}).move), 'Ka6'); }

// Reversi: bilinen perft
[4, 12, 56, 244, 1396, 8200, 55092].forEach((n, i) => assert.equal(perft(R, R.init(), i + 1), n));

// Gomoku: dizi, artımlı sayaçlar, dördü kapatma
{ let s = M.init(); for (const m of [112, 0, 113, 1, 114, 2, 115]) s = M.play(s, m);
  assert([111, 116].includes(AI.think('gomoku', s, {level: 0}).move)); s = M.play(s, 3); s = M.play(s, 116);
  assert.equal(M.result(s).win, -1); assert.equal(M.result(s).line.length, 5); }
{ let s = M.init(); for (const m of [112, 0, 113, 30, 114, 60]) s = M.play(s, m); // açık üç: kazanır
  let n = 0; while (!M.result(s) && n++ < 9) s = M.play(s, AI.think('gomoku', s, {level: 4}).move); assert.equal(M.result(s)?.win, -1); }

// Tavla
const tv = (me, op) => { const a = new Int8Array(26), b = new Int8Array(26); for (const k in me) a[k] = me[k]; for (const k in op) b[k] = op[k]; return {w: a, k: b, turn: 1, hm: 0}; };
assert.equal(T.turns(T.init(), [3, 1]).length, 16); assert.equal(T.pips(T.init(), 1), 167);
{ // kırık pul önce girer, kapalı kapıya giremez
  const s = tv({25: 1, 6: 14}, {5: 2, 6: 2, 24: 11}); assert.deepEqual(T.steps(s, [5, 6]), []); assert.deepEqual(T.steps(s, [5, 4]), [[25, 4]]); }
{ // tek zar oynanabiliyorsa büyük olan
  const s = tv({24: 1, 0: 14}, {12: 2, 0: 13}); assert.deepEqual(T.steps(s, [6, 5]), [[24, 6]]); }
{ // toplama: büyük zarla en uzaktaki pul çıkar, geride pul varken çıkamaz
  assert.deepEqual(T.steps(tv({4: 2, 2: 1, 0: 12}, {20: 15}), [6, 6, 6, 6]), [[4, 6]]); assert.equal(T.steps(tv({4: 1, 7: 1, 0: 13}, {24: 15}), [4]).some(x => x[0] === 4), false); }
{ const s = T.step(tv({8: 1, 0: 14}, {20: 1, 0: 14}), 8, 3); assert.equal(s.k[25], 1); assert(s.hit); } // kırma
for (let g = 0; g < 60; g++) { let s = T.init(), n = 0, r; while (!(r = T.result(s)) && n++ < 1000) { const d = T.roll(), l = T.turns(s, d), m = l[Math.random() * l.length | 0]; // adım adım yol da aynı turlara izin vermeli
    let t = s, left = T.expand(d); for (const [f, x] of m.m) { assert(T.steps(t, left).some(y => y[0] === f && y[1] === x)); t = T.step(t, f, x); left = T.drop(left, x); } assert.equal(T.steps(t, left).length, 0);
    s = T.play(s, {d, m: m.m}); for (const a of [s.w, s.k]) assert.equal(a.reduce((x, y) => x + y), 15); } assert(r); }

// Hex
{ const X = GAMES.hex; let s = X.init({n: 7, swap: true}); assert.equal(X.moves(s).length, 49); s = X.play(s, 9); assert(X.moves(s).includes(-2));
  const w = X.play(s, -2); assert.equal(w.b[9], 0); assert.equal(w.b[15], 1); assert.equal(w.turn, -1);
  for (let g = 0; g < 200; g++) { let t = X.init({n: 9}), l = [...Array(81).keys()].sort(() => Math.random() - .5), r; for (const m of l) { t = X.play(t, m); if (r = X.result(t)) break; } assert(r, 'Hex berabere bitemez'); assert.equal(X.path(t, -r.win), null); }
  let t = X.init({n: 7}); for (const m of [3, 0, 10, 1, 17, 2, 24, 4, 31, 5]) t = X.play(t, m); // iki taş kala kazanır
  for (let i = 0; i < 15 && !X.result(t); i++) { t = X.play(t, AI.think('hex', t, {level: 2}).move); if (!X.result(t)) t = X.play(t, X.moves(t)[0]); } assert.equal(X.result(t).win, -1); }

console.log('kurallar ✓');
if (process.argv[2] === 'mac') { // seviyeler gerçekten sıralı mı
  for (const g of (process.argv[3] || 'chess,checkers,classic,quoridor,reversi,gomoku').split(',')) for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4]]) {
    const name = g === 'classic' ? 'checkers' : g, G = GAMES[name], N = 6; let sc = 0;
    for (let i = 0; i < N; i++) {
      let s = G.init({variant: g === 'classic' ? 'classic' : 'turkish'}), h = [], r, ply = 0; const hi = i % 2 ? 1 : -1;
      while (ply < 220) { const k = G.key(s); h.push(k); r = G.result(s, h.filter(x => x === k).length); if (r) break;
        s = G.play(s, AI.think(name, s, {level: s.turn === hi ? b : a, history: h, ply, ms: 120}).move); ply++; }
      sc += !r || !r.win ? .5 : r.win === hi ? 1 : 0;
    }
    console.log(g, `seviye ${b + 1} - seviye ${a + 1}:`, sc, '/', N);
  }
}
{ for (const g of ['chess', 'checkers', 'quoridor', 'reversi']) { const r = AI.think(g, GAMES[g].init(), {level: 4}); console.log(g, 'derinlik', r.depth, 'düğüm', r.nodes, r.ms + 'ms'); } }
{ // tavla seviyeleri: el başına ortalama puan
  const N = process.argv[2] === 'mac' ? 400 : 6; for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4]]) { let p = 0, ms = 0, n = 0; const K = b === 4 ? N / 4 : N;
    for (let g = 0; g < K; g++) { let s = T.init(), r; const hi = g % 2 ? 1 : -1; while (!(r = T.result(s))) { const t = Date.now(); s = T.play(s, T.choose(s, T.roll(), s.turn === hi ? b : a).move); ms = Math.max(ms, Date.now() - t); } p += r.win === hi ? r.pts : -r.pts; }
    console.log('tavla seviye', b + 1, '-', a + 1, ':', (p / K).toFixed(2), 'en uzun', ms + 'ms'); } }
{ // dersler ve şampiyona maçları: her hamle kurallara uymalı, sonuç tutmalı
  for (const f of ['learn-core', 'learn-data', 'matches']) (0, eval)(fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8')); let n = 0;
  for (const g in LEARN) for (const k in LEARN[g]) for (const it of LEARN[g][k]) { const b = LearnCore.build(g, it); for (const p in it.n || {}) assert(+p <= b.mv.length, it.t); n++; }
  for (const g in LEARN) assert(MATCHES[g]?.length && PLAYERS[g]?.length, g);
  for (const g in MATCHES) for (const it of MATCHES[g]) { const b = LearnCore.build(g, it), r = GAMES[g].result(b.st[b.st.length - 1], 1); if (r) assert.equal(r.win, it.r, it.t); for (const p in it.n) assert(+p <= b.mv.length, it.t); n++; }
  console.log('dersler ve maçlar ✓', n);
}
