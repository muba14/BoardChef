// Maçı kısa bir koda çevirir. Kod linkin sonuna eklenir, sunucuya hiçbir şey gönderilmez.
self.Share = (() => {
  const LIST = ['chess', 'checkers', 'tavla', 'quoridor', 'reversi', 'gomoku', 'hex'], WHY = [, 'Oyun terk edildi', 'Süre bitti'], HOME = 'https://muba14.github.io/BoardChef/';
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const pack = b => { let o = ''; for (let i = 0; i < b.length; i += 3) { const n = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0); o += AB[n >> 18] + AB[n >> 12 & 63] + (i + 1 < b.length ? AB[n >> 6 & 63] : '') + (i + 2 < b.length ? AB[n & 63] : ''); } return o; };
  const unpack = t => { const o = []; let n = 0, k = 0; for (const c of t) { const v = AB.indexOf(c); if (v < 0) throw Error('kod'); n = (n << 6 | v) & 0xffff; k += 6; if (k >= 8) { k -= 8; o.push(n >> k & 255); } } return o; };
  const sum = b => b.reduce((h, x) => (h * 31 + x) % 65521, 7), key = (G, m) => String(G.id ? G.id(m) : m);
  const sorted = (G, s) => G.moves(s).map(m => [key(G, m), m]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0);

  function encode(x) { // x: {g, vs, level, variant, me, first, opt, to, st, mv, end}
    const G = self.GAMES[x.g], e = x.end, why = Math.max(0, WHY.indexOf(e?.why));
    const b = [16 | LIST.indexOf(x.g), (x.vs === 'ai' ? 1 : 0) | (x.me > 0 ? 2 : 0) | (x.first > 0 ? 4 : 0) | (x.g === 'hex' && x.opt.swap ? 8 : 0) | (x.variant === 'classic' ? 16 : 0) | x.level << 5,
      x.g === 'hex' ? x.st[0].N : x.st[0].hid ? 1 : 0, (!e ? 0 : e.win > 0 ? 1 : e.win < 0 ? 2 : 3) | why << 2];
    x.mv.forEach((m, i) => {
      if (x.g === 'tavla') b.push(m.d[0] - 1 + 6 * (m.d[1] - 1) + 36 * m.m.length, ...m.m.map(([f, d]) => (f - 1) * 6 + d - 1));
      else if (m.w) b.push(m.w.length, ...m.w.map(w => (w / 100 | 0) * 64 - 64 + w % 100)); // gizli diziliş
      else { const k = key(G, m); b.push(sorted(G, x.st[i]).findIndex(y => y[0] === k)); }
    });
    const h = sum(b); return pack([...b, h >> 8, h & 255]);
  }
  function decode(t) {
    const b = unpack(t), h = b.splice(-2); if (b.length < 4 || b[0] >> 4 !== 1 || sum(b) !== (h[0] << 8 | h[1])) throw Error('kod');
    const g = LIST[b[0] & 15], G = self.GAMES[g], f = b[1], first = f & 4 ? 1 : -1, variant = f & 16 ? 'classic' : 'turkish', opt = {variant, n: b[2] || 11, swap: !!(f & 8), hide: g === 'quoridor' && b[2] === 1};
    const st = [G.init({...opt, first})], mv = [];
    for (let i = 4; i < b.length;) {
      const s = st[st.length - 1]; let m;
      if (g === 'tavla') {
        const v = b[i++], d = [v % 6 + 1, (v % 36 / 6 | 0) + 1], n = v / 36 | 0; m = {d, m: b.slice(i, i += n).map(x => [(x / 6 | 0) + 1, x % 6 + 1])};
        let t = s, l = G.expand(d); for (const [f, d] of m.m) { if (!G.steps(t, l).some(y => y[0] === f && y[1] === d)) throw Error('hamle'); t = G.step(t, f, d); l = G.drop(l, d); }
      } else if (s.hid && G.hid.phase(s)) { const n = b[i++]; m = {w: b.slice(i, i += n).map(x => (x >> 6) * 100 + 100 + (x & 63))}; if (m.w.length !== n || !G.hid.valid(s.turn > 0 ? 0 : 1, m.w)) throw Error('hamle');
      } else { m = sorted(G, s)[b[i++]]?.[1]; if (m === undefined) throw Error('hamle'); }
      mv.push(m); st.push(G.play(s, m));
    }
    const s = st[st.length - 1], w = b[3] & 3, why = WHY[b[3] >> 2]; let end = null;
    if (w) { const k = G.key(s); end = why ? {win: w === 1 ? 1 : -1, why} : G.result(s, st.filter(x => G.key(x) === k).length); if (!end) throw Error('sonuç'); }
    return {g, vs: f & 1 ? 'ai' : 'two', level: f >> 5, variant, me: f & 2 ? 1 : -1, first, opt, st, mv, end};
  }
  // Artifact ya da dosyadan açıldıysa link yayındaki siteye gitsin
  const base = () => /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname) ? location.origin + location.pathname : HOME, link = code => base() + '#mac-' + code;
  return {encode, decode, link, base, HOME};
})();
