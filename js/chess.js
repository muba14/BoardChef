// Satranç kuralları ve değerlendirmesi.
// Kare 0 = a8, 63 = h1. Beyaz taşlar +, siyah taşlar -. 1 piyon 2 at 3 fil 4 kale 5 vezir 6 şah
(self.GAMES ||= {}).chess = (() => {
  const N = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
  const D = [[-1,-1],[-1,1],[1,-1],[1,1]], O = [[-1,0],[1,0],[0,-1],[0,1]], A = [...D, ...O];
  const table = dirs => Array.from({length: 64}, (_, s) => dirs.map(([r, c]) => {
    const out = []; let y = (s >> 3) + r, x = (s & 7) + c;
    while (y >= 0 && y < 8 && x >= 0 && x < 8) { out.push(y * 8 + x); y += r; x += c; }
    return out;
  }));
  const step = t => t.map(rays => rays.filter(r => r.length).map(r => r[0]));
  const RD = table(D), RO = table(O), RA = table(A), SN = step(table(N)), SK = step(RA);

  // Zobrist anahtarları (tekrar kontrolü ve arama tablosu için)
  let seed = 20261227;
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; return seed | 0; };
  const Z = Array.from({length: 13 * 64}, rnd), Z2 = Array.from({length: 13 * 64}, rnd);
  const ZC = Array.from({length: 16}, rnd), ZE = Array.from({length: 65}, rnd), ZT = rnd();

  const VAL = [0, 100, 320, 330, 500, 900, 0];
  const PST = [null,
    [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]];
  const KEND = [-50,-40,-30,-20,-20,-30,-40,-50,-30,-20,-10,0,0,-10,-20,-30,-30,-10,20,30,30,20,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,30,40,40,30,-10,-30,-30,-10,20,30,30,20,-10,-30,-30,-30,0,0,0,0,-30,-30,-50,-30,-30,-30,-30,-30,-30,-50];
  const PASS = [0, 90, 60, 35, 20, 10, 5, 0];

  const enc = (f, t, p = 0, x = 0) => f | t << 6 | p << 12 | x << 15; // x: 1 geçerken alma, 2 rok, 4 taş alma
  const from = m => m & 63, to = m => m >> 6 & 63, promo = m => m >> 12 & 7;

  function hashAll(s) {
    let a = 0, c = 0;
    for (let i = 0; i < 64; i++) if (s.b[i]) { const k = (s.b[i] + 6) * 64 + i; a ^= Z[k]; c ^= Z2[k]; }
    s.pa = a; s.pc = c;
  }
  const key = s => ((s.pa ^ ZC[s.cr] ^ ZE[s.ep + 1] ^ (s.turn < 0 ? ZT : 0)) >>> 0) * 1048576 + (s.pc >>> 12);

  function fromFEN(fen) {
    const [p, t, c, e, h] = fen.split(' '), b = new Int8Array(64); let i = 0;
    for (const ch of p) {
      if (ch === '/') continue;
      if (ch > '0' && ch < '9') { i += +ch; continue; }
      const v = ' pnbrqk'.indexOf(ch.toLowerCase()); b[i++] = ch === ch.toLowerCase() ? -v : v;
    }
    const s = {b, turn: t === 'w' ? 1 : -1, cr: 0, ep: -1, hm: +h || 0, kw: b.indexOf(6), kb: b.indexOf(-6)};
    'KQkq'.split('').forEach((x, j) => { if (c.includes(x)) s.cr |= 1 << j; });
    if (e && e !== '-') s.ep = (8 - e[1]) * 8 + e.charCodeAt(0) - 97;
    hashAll(s); return s;
  }
  const init = () => fromFEN('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');

  function attacked(b, q, by) {
    for (const t of SN[q]) if (b[t] === 2 * by) return true;
    for (const t of SK[q]) if (b[t] === 6 * by) return true;
    const x = q & 7, pr = q + 8 * by;
    if (pr >= 0 && pr < 64) { if (x > 0 && b[pr - 1] === by) return true; if (x < 7 && b[pr + 1] === by) return true; }
    for (const [rays, v] of [[RD[q], 3], [RO[q], 4]])
      for (const ray of rays) for (const t of ray) {
        const p = b[t]; if (!p) continue;
        if (p === v * by || p === 5 * by) return true;
        break;
      }
    return false;
  }
  const inCheck = s => attacked(s.b, s.turn > 0 ? s.kw : s.kb, -s.turn);
  const illegal = s => attacked(s.b, s.turn > 0 ? s.kb : s.kw, s.turn); // hamleyi yapan şahını açıkta mı bıraktı

  function pseudo(s, capsOnly) {
    const {b, turn: u} = s, out = [];
    const pawn = (f, t, x) => {
      if (t < 8 || t > 55) { out.push(enc(f, t, 5, x)); if (!capsOnly) out.push(enc(f, t, 2, x), enc(f, t, 4, x), enc(f, t, 3, x)); }
      else out.push(enc(f, t, 0, x));
    };
    for (let f = 0; f < 64; f++) {
      const p = b[f] * u; if (p <= 0) continue;
      if (p === 1) {
        const a = f - 8 * u, x = f & 7;
        if (!b[a]) {
          if (!capsOnly || a < 8 || a > 55) pawn(f, a, 0);
          if (!capsOnly && f >> 3 === (u > 0 ? 6 : 1) && !b[a - 8 * u]) out.push(enc(f, a - 8 * u));
        }
        if (x > 0) { if (b[a - 1] * u < 0) pawn(f, a - 1, 4); else if (a - 1 === s.ep) out.push(enc(f, a - 1, 0, 5)); }
        if (x < 7) { if (b[a + 1] * u < 0) pawn(f, a + 1, 4); else if (a + 1 === s.ep) out.push(enc(f, a + 1, 0, 5)); }
      } else if (p === 2 || p === 6) {
        for (const t of p === 2 ? SN[f] : SK[f]) { const q = b[t] * u; if (q < 0) out.push(enc(f, t, 0, 4)); else if (!q && !capsOnly) out.push(enc(f, t)); }
      } else {
        for (const ray of p === 3 ? RD[f] : p === 4 ? RO[f] : RA[f]) for (const t of ray) {
          const q = b[t] * u;
          if (!q) { if (!capsOnly) out.push(enc(f, t)); continue; }
          if (q < 0) out.push(enc(f, t, 0, 4));
          break;
        }
      }
    }
    if (!capsOnly) {
      const k = u > 0 ? 60 : 4, cr = u > 0 ? s.cr & 3 : s.cr >> 2;
      if (cr && b[k] === 6 * u && !attacked(b, k, -u)) {
        if (cr & 1 && !b[k + 1] && !b[k + 2] && !attacked(b, k + 1, -u)) out.push(enc(k, k + 2, 0, 2));
        if (cr & 2 && !b[k - 1] && !b[k - 2] && !b[k - 3] && !attacked(b, k - 1, -u)) out.push(enc(k, k - 2, 0, 2));
      }
    }
    return out;
  }
  const LOSE = new Uint8Array(64).fill(15); LOSE[60] = 12; LOSE[63] = 14; LOSE[56] = 13; LOSE[4] = 3; LOSE[7] = 11; LOSE[0] = 7;

  function play(s, m) {
    const b = s.b.slice(), f = from(m), t = to(m), u = s.turn, p = b[f], fl = m >> 15, cap = b[t];
    let {pa, pc, kw, kb} = s;
    const tog = (v, q) => { const k = (v + 6) * 64 + q; pa ^= Z[k]; pc ^= Z2[k]; };
    tog(p, f); b[f] = 0; if (cap) tog(cap, t);
    b[t] = promo(m) ? promo(m) * u : p; tog(b[t], t);
    if (fl & 1) { tog(-u, t + 8 * u); b[t + 8 * u] = 0; }
    if (fl & 2) { const [a, c] = t > f ? [f + 3, f + 1] : [f - 4, f - 1]; tog(4 * u, a); tog(4 * u, c); b[a] = 0; b[c] = 4 * u; }
    if (p === 6) kw = t; else if (p === -6) kb = t;
    const pw = p === u;
    let ep = -1;
    if (pw && Math.abs(t - f) === 16) { const x = t & 7; if (x > 0 && b[t - 1] === -u || x < 7 && b[t + 1] === -u) ep = (f + t) / 2; }
    return {b, turn: -u, cr: s.cr & LOSE[f] & LOSE[t], ep, hm: pw || cap ? 0 : s.hm + 1, kw, kb, pa, pc};
  }
  const pass = s => ({...s, turn: -s.turn, ep: -1});
  const moves = s => pseudo(s).filter(m => !illegal(play(s, m)));

  function result(s, reps) {
    if (!moves(s).length) return inCheck(s) ? {win: -s.turn, why: 'Şah mat'} : {win: 0, why: 'Pat'};
    if (reps >= 3) return {win: 0, why: 'Aynı konum üç kez tekrarlandı'};
    if (s.hm >= 100) return {win: 0, why: '50 hamle kuralı'};
    const rest = [...s.b].map((p, i) => [Math.abs(p), i]).filter(([p]) => p && p !== 6);
    const col = i => (i >> 3) + (i & 7) & 1;
    if (!rest.length || rest.length === 1 && rest[0][0] < 4 && rest[0][0] > 1 ||
        rest.every(([p]) => p === 3) && new Set(rest.map(([, i]) => col(i))).size === 1) return {win: 0, why: 'Mat edecek taş kalmadı'};
    return null;
  }

  const fw = new Int8Array(10), fb = new Int8Array(10), mostW = new Int8Array(10), mostB = new Int8Array(10);
  function evaluate(s) {
    const b = s.b; let v = 0, mat = 0, bw = 0, bb = 0;
    fw.fill(0); fb.fill(0); mostW.fill(9); mostB.fill(-1);
    for (let i = 0; i < 64; i++) {
      const p = b[i]; if (!p) continue;
      if (p > 0) {
        if (p < 6) { v += VAL[p] + PST[p][i]; if (p > 1) mat += VAL[p]; }
        if (p === 1) { const x = (i & 7) + 1; fw[x]++; if (i >> 3 > mostW[x] || mostW[x] === 9) mostW[x] = i >> 3; } else if (p === 3) bw++;
      } else {
        const q = -p, j = i ^ 56;
        if (q < 6) { v -= VAL[q] + PST[q][j]; if (q > 1) mat += VAL[q]; }
        if (q === 1) { const x = (i & 7) + 1; fb[x]++; if (mostB[x] === -1) mostB[x] = i >> 3; } else if (q === 3) bb++;
      }
    }
    if (bw > 1) v += 30; if (bb > 1) v -= 30;
    const eg = Math.max(0, 1 - mat / 5000), pb = 1 + eg;
    for (let i = 0; i < 64; i++) {
      const p = b[i]; if (!p) continue; const x = (i & 7) + 1, y = i >> 3;
      if (p === 1) {
        if (!fw[x - 1] && !fw[x + 1]) v -= 12; if (fw[x] > 1) v -= 8;
        let ok = true; for (let k = x - 1; k < x + 2; k++) if (k > 0 && k < 9 && fb[k] && mostB[k] < y) ok = false;
        if (ok) v += PASS[y] * pb;
      } else if (p === -1) {
        if (!fb[x - 1] && !fb[x + 1]) v += 12; if (fb[x] > 1) v += 8;
        let ok = true; for (let k = x - 1; k < x + 2; k++) if (k > 0 && k < 9 && fw[k] && mostW[k] > y) ok = false;
        if (ok) v -= PASS[7 - y] * pb;
      } else if (p === 4) { if (!fw[x]) v += fb[x] ? 10 : 20; }
      else if (p === -4) { if (!fb[x]) v -= fw[x] ? 10 : 20; }
    }
    const kj = s.kb ^ 56;
    v += (PST[6][s.kw] - PST[6][kj]) * (1 - eg) + (KEND[s.kw] - KEND[kj]) * eg;
    // Şah önündeki piyon kalkanı
    if (eg < .6) for (let d = -1; d < 2; d++) {
      const a = (s.kw & 7) + d, c = (s.kb & 7) + d;
      if (a >= 0 && a < 8 && !fw[a + 1]) v -= 14; if (c >= 0 && c < 8 && !fb[c + 1]) v += 14;
    }
    // Kazanan taraf kazanç sonlarında şahı köşeye sıkıştırsın
    if (mat < 1600 && Math.abs(v) > 350) {
      const w = v > 0, l = w ? s.kb : s.kw, k = w ? s.kw : s.kb;
      const cen = Math.max(3 - (l >> 3), (l >> 3) - 4) + Math.max(3 - (l & 7), (l & 7) - 4);
      const dst = Math.abs((l >> 3) - (k >> 3)) + Math.abs((l & 7) - (k & 7));
      v += (w ? 1 : -1) * (cen * 10 + (14 - dst) * 4);
    }
    return Math.round(v * s.turn) + 8;
  }
  const order = (s, m) => m >> 15 & 4 ? 1e6 + 10 * (VAL[Math.abs(s.b[to(m)])] || 100) - Math.abs(s.b[from(m)]) * 10 + promo(m) * 100 : promo(m) ? 9e5 + promo(m) : 0;

  const sq = i => 'abcdefgh'[i & 7] + (8 - (i >> 3)), L = ['', '', 'A', 'F', 'K', 'V', 'Ş'];
  function name(s, m) { // Türkçe cebirsel yazım
    const f = from(m), t = to(m), p = Math.abs(s.b[f]), x = m >> 15 & 4; let r;
    if (m >> 15 & 2) r = t > f ? 'O-O' : 'O-O-O';
    else if (p === 1) r = (x ? 'abcdefgh'[f & 7] + 'x' : '') + sq(t) + (promo(m) ? '=' + L[promo(m)] : '');
    else {
      const o = moves(s).filter(n => to(n) === t && from(n) !== f && s.b[from(n)] === s.b[f]).map(from);
      const d = !o.length ? '' : o.every(q => (q & 7) !== (f & 7)) ? sq(f)[0] : o.every(q => q >> 3 !== f >> 3) ? sq(f)[1] : sq(f);
      r = L[p] + d + (x ? 'x' : '') + sq(t);
    }
    const n = play(s, m); return r + (inCheck(n) ? (moves(n).length ? '+' : '#') : '');
  }
  return {init, fromFEN, moves, pseudo, play, illegal, inCheck, pass, result, evaluate, order, key, name, from, to, promo,
    noisy: m => m >> 15 & 4 || promo(m), path: m => [to(m)], id: m => m,
    canPass: s => { let n = 0; for (const p of s.b) if (p * s.turn > 1 && p * s.turn < 6) n++; return n > 1; }};
})();
