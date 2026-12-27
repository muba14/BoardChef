// Hex: siyah (-1) üst ile altı, beyaz (1) sol ile sağı birleştirir. Siyah başlar.
// Hamle: kare no (satır*N + sütun), -2 = ilk taşı devral (dengeleme kuralı)
(self.GAMES ||= {}).hex = (() => {
  const RING = [[-1, 0], [-1, 1], [0, 1], [1, 0], [1, -1], [0, -1]], memo = {};
  function geo(N) { // kenarlıklı tahta: çerçeve hücreleri kendi tarafının taşı sayılır
    if (memo[N]) return memo[N]; const M = N + 2, ring = [], cell = new Uint8Array(N * N), base = new Int8Array(M * M);
    for (let i = 0; i < M; i++) { base[i] = base[M * M - 1 - i] = -1; }
    for (let i = 1; i <= N; i++) base[i * M] = base[i * M + M - 1] = 1;
    base[0] = base[M - 1] = base[M * M - M] = base[M * M - 1] = 9;
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) cell[r * N + c] = (r + 1) * M + c + 1;
    for (let q = 0; q < M * M; q++) ring.push(RING.map(([y, x]) => q + y * M + x));
    return memo[N] = {M, ring, cell, base};
  }
  const init = (o = {}) => { const N = +o.n || 11; return {N, b: new Int8Array(N * N), turn: -1, n: 0, hm: 0, swap: !!o.swap}; };
  function moves(s) {
    if (path(s, -s.turn)) return []; const o = []; for (let i = 0; i < s.b.length; i++) if (!s.b[i]) o.push(i);
    if (s.n === 1 && s.swap) o.push(-2); return o;
  }
  function play(s, m) {
    const b = s.b.slice(), t = {...s, b, turn: -s.turn, n: s.n + 1}; delete t._m;
    if (m === -2) { const i = b.findIndex(x => x); b[i] = 0; b[i % s.N * s.N + (i / s.N | 0)] = s.turn; } else b[m] = s.turn;
    return t;
  }
  function path(s, u) { // u iki kenarını birleştirdiyse en kısa bağlantı, yoksa null
    const {N, b} = s, from = new Int16Array(N * N).fill(-2), q = [];
    for (let k = 0; k < N; k++) { const i = u < 0 ? k : k * N; if (b[i] === u) { from[i] = -1; q.push(i); } }
    for (let h = 0; h < q.length; h++) { const i = q[h], r = i / N | 0, c = i % N;
      if ((u < 0 ? r : c) === N - 1) { const o = []; for (let k = i; k >= 0; k = from[k]) o.push(k); return o; }
      for (const [y, x] of RING) { const R = r + y, C = c + x, j = R * N + C; if (R >= 0 && R < N && C >= 0 && C < N && b[j] === u && from[j] === -2) { from[j] = i; q.push(j); } } }
    return null;
  }
  const result = s => { const line = path(s, -s.turn); return line ? {win: -s.turn, why: 'İki kenar birleşti', line} : null; };
  const key = s => s.b.join('') + s.turn;

  // ---------- yapay zekâ: rastgele oyun sonlarından öğrenen ağaç araması (MCTS + RAVE)
  const LV = [[60, 300], [500, 500], [3000, 900], [20000, 1300], [1e9, 2800]];
  function choose(s, _, level, rand = Math.random, ms = 1e9) {
    const {N} = s, A = N * N, edge = i => { const r = i / N | 0, c = i % N; return Math.min(r, c, N - 1 - r, N - 1 - c); };
    if (s.swap && level > 0) {
      if (!s.n && level > 1) return {move: N + 1 + Math.floor(rand() * 3)}; // devralınmaya değmeyecek dengeli açılış
      if (s.n === 1 && edge(s.b.findIndex(x => x)) >= (N > 7 ? 2 : 1)) return {move: -2};
    }
    const {M, ring, cell, base} = geo(N), [cap, lim] = LV[level], end = Date.now() + Math.min(lim, ms);
    const start = base.slice(), back = new Int16Array(M * M); for (let i = 0; i < A; i++) { start[cell[i]] = s.b[i]; back[cell[i]] = i; }
    let sd = (rand() * 4294967295 | 0) || 1; const rnd = n => { sd ^= sd << 13; sd ^= sd >>> 17; sd ^= sd << 5; return (sd >>> 0) % n; };
    const b = new Int8Array(M * M), list = new Uint16Array(A), at = new Int16Array(M * M), own = new Int8Array(A), stack = new Uint16Array(M * M), mark = new Uint32Array(M * M); let stamp = 0;
    const make = (bd, u, last) => { // yeni düğüm; öncelik: köprü ve merkez
      const mv = []; for (let i = 0; i < A; i++) if (!bd[cell[i]]) mv.push(i);
      const k = mv.length, nd = {mv: Uint8Array.from(mv), n: 0, N: new Float32Array(k), W: new Float32Array(k), R: new Float32Array(k), Q: new Float32Array(k), kid: new Array(k)};
      for (let j = 0; j < k; j++) { let p = .5 + .02 * Math.min(4, edge(mv[j])); const g = ring[cell[mv[j]]];
        for (let i = 0; i < 6; i++) { const a = bd[g[i]], z = bd[g[(i + 2) % 6]], m = bd[g[(i + 1) % 6]]; if (!m && a === z && (a === 1 || a === -1)) p += last === mv[j] ? 0 : a === -u ? .04 : .02; if (bd[g[i]] === -u && bd[g[(i + 3) % 6]] === -u) p += .06; }
        nd.R[j] = 8; nd.Q[j] = 8 * Math.min(.9, p); }
      return nd;
    };
    const wins = () => { // siyah birleştirdi mi (dolu tahtada tam bir taraf kazanır)
      stamp++; let t = 0; for (let c = 1; c <= N; c++) if (b[M + c] === -1) { stack[t++] = M + c; mark[M + c] = stamp; }
      while (t) { const q = stack[--t]; if (q >= N * M) return -1; const g = ring[q]; for (let i = 0; i < 6; i++) { const x = g[i]; if (x >= M && x < M * M - M && b[x] === -1 && mark[x] !== stamp) { mark[x] = stamp; stack[t++] = x; } } }
      return 1;
    };
    const root = make(start, s.turn); let sims = 0;
    while (sims < cap && ((sims & 31) || Date.now() < end)) {
      sims++; b.set(start); let u = s.turn, nd = root, last = -1; const tr = [];
      while (nd && nd.mv.length) { // ağaçta in
        let bi = 0, bv = -1; const ln = Math.log(nd.n + 1);
        for (let j = 0; j < nd.mv.length; j++) { const n = nd.N[j], r = nd.R[j], be = r / (r + n + r * n * .003), v = (n ? (1 - be) * nd.W[j] / n : 0) + be * nd.Q[j] / r + (n ? .06 * Math.sqrt(ln / n) : .0); if (v > bv) { bv = v; bi = j; } }
        tr.push(nd, bi); last = nd.mv[bi]; b[cell[last]] = u; u = -u;
        if (!nd.kid[bi]) { if (nd.N[bi] >= 6) nd.kid[bi] = make(b, u, last); break; }
        nd = nd.kid[bi];
      }
      let n = 0; for (let i = 0; i < A; i++) { const q = cell[i]; if (!b[q]) { list[n] = q; at[q] = n++; } }
      let q = last < 0 ? 0 : cell[last];
      while (n) { // rastgele doldur, bozulan köprüyü tamamla
        let to = 0; if (q) { const g = ring[q], o = rnd(6); for (let i = 0; i < 6; i++) { const k = (i + o) % 6; if (b[g[k]] === u && !b[g[(k + 1) % 6]] && b[g[(k + 2) % 6]] === u) { to = g[(k + 1) % 6]; break; } } }
        if (!to) to = list[rnd(n)]; const k = at[to], e = list[--n]; list[k] = e; at[e] = k; b[to] = u; u = -u; q = to;
      }
      const w = wins(); for (let i = 0; i < A; i++) own[i] = b[cell[i]];
      let p = s.turn; for (let k = 0; k < tr.length; k += 2, p = -p) { const d = tr[k], j = tr[k + 1], x = w === p ? 1 : 0; d.n++; d.N[j]++; d.W[j] += x; for (let i = 0; i < d.mv.length; i++) if (own[d.mv[i]] === p) { d.R[i]++; d.Q[i] += x; } }
    }
    let bi = 0; for (let j = 1; j < root.mv.length; j++) if (root.N[j] > root.N[bi]) bi = j;
    return {move: root.mv[bi], nodes: sims, score: root.W[bi] / root.N[bi]};
  }
  return {init, moves, play, result, key, choose, path, noisy: () => false, id: m => m, from: () => -1, to: m => m,
    name: (s, m) => m === -2 ? 'devral' : 'abcdefghijk'[m % s.N] + ((m / s.N | 0) + 1)};
})();
