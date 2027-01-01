// Maç incelemesi: konumları sırayla ayrı bir iş parçacığında değerlendirir, hamlelerin doğruluğunu hesaplar.
// Hedef: {g, st, mv, end, an}. an[i] = {p: beyazın kazanma ihtimali, b: en iyi hamle, l: kayıp (yalnız tavla), f: tek seçenek}
self.Analysis = (() => {
  const G = self.GAMES; let wk = null, no = false, job = 0, T = null;
  const last = t => t.mv.length;
  const miss = (t, i) => !t.an[i] || t.g === 'tavla' && i < last(t) && t.an[i].l == null;
  function next(t) { // önce son konum (canlı çubuk), sonra eksikler
    if (!t.rev && miss(t, last(t))) return last(t);
    for (let i = 0; i <= last(t); i++) if (miss(t, i)) return i; return -1;
  }
  function stop() { job++; T = null; if (wk) { wk.terminate(); wk = null; } }
  function watch(t, cb) { // aynı maç izleniyorsa iş parçacığını yeniden kurma
    if (T?.t === t) { T.cb = cb; if (!T.busy) step(); return; }
    stop(); t.an ||= []; T = {t, cb, busy: false}; step();
  }
  function step() {
    const me = T, t = me.t, i = next(t); if (i < 0) { me.cb(true); return; }
    const s = t.st[i], r = i === last(t) && t.end;
    if (r) { t.an[i] = {p: r.win > 0 ? 1 : r.win < 0 ? 0 : .5, l: 0}; return step(); }
    const id = ++job, K = G[t.g].key, opts = {ms: t.rev ? 160 : 220, history: t.st.slice(0, i).map(K), move: t.g === 'tavla' ? t.mv[i] : undefined}; me.busy = true;
    const done = a => { if (T !== me || id !== job) return; me.busy = false; if (t.st[i] === s) t.an[i] = a; me.cb(false); if (T === me && !me.busy) step(); };
    const main = () => setTimeout(() => { if (T === me && id === job) done(AI.analyze(t.g, s, opts)); }, 30);
    if (no) return main();
    try {
      if (!wk) wk = new Worker('js/worker.js');
      wk.onmessage = ({data}) => { if (data.id === id) done(data.res); };
      wk.onerror = () => { no = true; wk = null; if (T === me && id === job) main(); };
      wk.postMessage({id, op: 'analyze', game: t.g, state: {...s, _m: undefined}, opts});
    } catch { no = true; main(); }
  }
  // Geri alınca fazlalıkları at
  function cut(t) { if (!t.an) return; t.an.length = Math.min(t.an.length, t.st.length); const a = t.an[t.st.length - 1]; if (a) t.an[t.st.length - 1] = t.g === 'tavla' ? {p: a.p} : a; }

  const acc = loss => Math.max(0, Math.min(100, 103.1668 * Math.exp(-.04354 * loss) - 3.1669));
  const MARKS = [[20, 'Büyük hata', '??'], [10, 'Hata', '?'], [5, 'Kusur', '?!'], [0, 'İyi', '']];
  const same = (g, a, b) => a != null && b != null && (G[g].id ? G[g].id(a) === G[g].id(b) : a === b);
  function move(t, i) { // i. hamlenin notu; değerlendirme bitmediyse null
    const a = t.an?.[i], z = t.an?.[i + 1]; if (!a || !z || i >= t.mv.length) return null; const u = t.st[i].turn;
    if (t.g === 'tavla' && a.l == null) return null;
    const P = x => u > 0 ? x.p : 1 - x.p, from = Math.round(P(a) * 100), top = t.g === 'tavla' ? a.l === 0 : same(t.g, a.b, t.mv[i]);
    let loss = t.g === 'tavla' ? a.l : top ? 0 : Math.max(0, (P(a) - P(z)) * (t.g === 'reversi' ? 160 : 100) - (t.g === 'hex' ? 3 : 0));
    const k = MARKS.find(m => loss >= m[0]);
    return {u, loss, acc: acc(loss), from, to: Math.round(P(z) * 100), best: a.b, forced: !!a.f, w: Math.max(.1, 4 * a.p * (1 - a.p)), mark: a.f ? 'Zorunlu' : top ? 'En iyi' : k[1], sign: a.f || top ? '' : k[2]};
  }
  // [beyaz, siyah]: ortalama doğruluk ve hata sayıları. Sonucu belli konumlardaki hamleler ortalamaya az katılır.
  function sides(t) {
    const o = [1, -1].map(() => ({n: 0, w: 0, sum: 0, c: {}}));
    for (let i = 0; i < t.mv.length; i++) { const m = move(t, i); if (!m || m.forced) continue; const s = o[m.u > 0 ? 0 : 1]; s.n++; s.w += m.w; s.sum += m.acc * m.w; s.c[m.mark] = (s.c[m.mark] || 0) + 1; }
    return o.map(s => ({n: s.n, acc: s.n ? Math.round(s.sum / s.w) : null, c: s.c}));
  }
  const short = t => sides(t).map(s => s.n < 3 ? null : s.acc); // iki üç hamlelik maçtan ortalama çıkmaz
  return {short, watch, stop, cut, move, sides, acc, left: t => { let n = 0; for (let i = 0; i <= last(t); i++) if (miss(t, i)) n++; return n; }};
})();
