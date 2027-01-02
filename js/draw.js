// Tahta ve taş çizimleri (SVG)
self.Draw = (() => {
  const base = '<path d="M27 78h46q6 0 6 6v5H21v-5q0-6 6-6z"/>';
  const PIECE = {
    1: '<path d="M42 48h16c0 14 7 22 11 30H31c4-8 11-16 11-30z"/><path d="M36 45h28v6H36z"/><circle cx="50" cy="33" r="14"/>',
    2: '<path d="M32 78c-1-15 14-20 16-31-6 5-12 5-16 9-4 5-12 2-12-5 0-6 5-9 8-16 3-8 8-12 14-14l2-10 9 8c19 3 29 24 22 59z"/><circle class="eye" cx="41" cy="33" r="3.2"/>',
    3: '<path d="M42 55h16c0 11 6 17 9 23H33c3-6 9-12 9-23z"/><path d="M50 17c13 11 18 22 10 34H40c-8-12-3-23 10-34z"/><path d="M36 50h28v6H36z"/><circle cx="50" cy="13" r="5.5"/><path class="cut" d="M54 27l-6 12"/>',
    4: '<path d="M37 40h26l4 38H33z"/><path d="M29 18h11v8h5v-8h10v8h5v-8h11v18q0 5-5 5H34q-5 0-5-5z"/>',
    5: '<path d="M40 56h20c0 9 5 15 8 22H32c3-7 8-13 8-22z"/><path d="M25 25l12 13 5-20 8 18 8-18 5 20 12-13-9 32H34z"/><circle cx="24" cy="22" r="4.5"/><circle cx="42" cy="15" r="4.5"/><circle cx="58" cy="15" r="4.5"/><circle cx="76" cy="22" r="4.5"/>',
    6: '<path d="M40 56h20c0 9 5 15 8 22H32c3-7 8-13 8-22z"/><path d="M46.500 7h7v7h7v7h-7v9h-7v-9h-7v-7h7z"/><path d="M50 33c5-8 25-8 24 6-1 9-10 12-12 19H38c-2-7-11-10-12-19-1-14 19-14 24-6z"/>'};
  const lum = h => { const n = parseInt(h.slice(1), 16), f = v => (v /= 255) <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(n >> 16) + .7152 * f(n >> 8 & 255) + .0722 * f(n & 255); };
  const mix = (a, b, t) => '#' + [16, 8, 0].map(k => Math.round((parseInt(a.slice(1), 16) >> k & 255) * (1 - t) + (parseInt(b.slice(1), 16) >> k & 255) * t).toString(16).padStart(2, '0')).join('');
  const edge = c => lum(c) > .16 ? mix(c, '#0b0d0e', .78) : mix(c, '#ffffff', .68);

  const disc = (c, e, r = 40) => `<circle cx="50" cy="${54 - (40 - r) / 4}" r="${r}" fill="${mix(c, '#000000', .42)}"/><circle cx="50" cy="49" r="${r}" fill="${c}" stroke="${e}" stroke-width="2.5"/>`;
  const ZC = {g: '#36b05a', y: '#f4c430', r: '#e5483a'}; // ders bölgeleri: iyi, önemli, tehlikeli
  // 100x100 kutuda taş
  function piece(game, p, col) {
    const c = p > 0 ? col.w : col.b, e = edge(c), k = Math.abs(p);
    if (game === 'chess') return `<g fill="${c}" stroke="${e}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round">${PIECE[k]}${base}</g>`.replace('class="eye"', `fill="${e}" stroke="none"`).replace('class="cut"', 'fill="none"');
    if (game === 'reversi' || game === 'gomoku' || game === 'hex') return disc(c, e, game === 'gomoku' ? 43 : 40);
    if (game === 'checkers' || game === 'tavla') return `<circle cx="50" cy="54" r="37" fill="${mix(c, '#000000', .38)}"/><circle cx="50" cy="49" r="37" fill="${c}" stroke="${e}" stroke-width="2.5"/><circle cx="50" cy="49" r="26" fill="none" stroke="${e}" stroke-width="2.5" opacity=".5"/>` +
      (k === 2 ? `<path d="M32 38l9 8 9-14 9 14 9-8-4 25H36z" fill="${e}" stroke="${e}" stroke-width="3" stroke-linejoin="round"/>` : '');
    return `<ellipse cx="50" cy="82" rx="30" ry="9" fill="#000" opacity=".22"/><g fill="${c}" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"><path d="M50 40c9 0 12 14 19 32 3 9-5 13-19 13s-22-4-19-13c7-18 10-32 19-32z"/><circle cx="50" cy="29" r="17"/></g>`;
  }
  const icon = (game, p, col) => `<svg viewBox="0 0 100 100" aria-hidden="true">${piece(game, p, col)}</svg>`;

  const C = 72, S = 91; // Quoridor: hücre ve adım
  const geo = {
    n: g => g === 'quoridor' ? 9 : g === 'gomoku' ? 15 : 8,
    view: g => g === 'quoridor' ? [-14, -14, 828, 828] : g === 'tavla' ? [0, 0, 800, 660] : g === 'hex' ? [0, 0, 800, 530] : [0, 0, 800, 800],
    // görünen (çevrilmiş) koordinat
    xy(g, i, flip) { const n = this.n(g); let r = i / n | 0, c = i % n; if (flip) { r = n - 1 - r; c = n - 1 - c; } return g === 'quoridor' ? [c * S, r * S, C] : [c * 800 / n, r * 800 / n, 800 / n]; },
    wall(v, k, flip) { let r = k >> 3, c = k & 7; if (flip) { r = 7 - r; c = 7 - c; } return v ? [c * S + C + 3.5, r * S + 2, 12, 159] : [c * S + 2, r * S + C + 3.5, 159, 12]; }
  };

  // ---------- tavla: j, alttaki oyuncunun gözünden hane (1-24), 0 toplama, 25 kırık
  const T = {L: 16, R: 390, W: 55, H: 660, M: 16, BAR: 368, TX: 730, TW: 54};
  const tri = j => ({x: j < 7 ? T.R + (6.5 - j) * T.W : j < 13 ? T.L + (12.5 - j) * T.W : j < 19 ? T.L + (j - 12.5) * T.W : T.R + (j - 18.5) * T.W, top: j > 12});
  function spot(u, i, k, n, bot) { // u oyuncusunun i hanesindeki k. pulun merkezi
    const low = u === bot;
    if (i === 25) return [T.BAR, low ? 400 + k * Math.min(46, 200 / n) : 260 - k * Math.min(46, 200 / n)];
    if (!i) return [T.TX + T.TW / 2, low ? T.H - 32 - k * 19 : 32 + k * 19];
    const {x, top} = tri(low ? i : 25 - i), sp = Math.min(49, 230 / Math.max(1, n - 1)); return [x, top ? T.M + 27 + k * sp : T.H - T.M - 27 - k * sp];
  }
  function hitTavla([x, y]) { // tıklanan yer: alttaki oyuncunun gözünden hane
    if (x < 0 || y < 0 || x > 800 || y > T.H) return -1; if (x > T.TX - 6) return 0;
    if (Math.abs(x - T.BAR) < 24) return 25;
    const right = x > T.BAR, c = Math.max(0, Math.min(5, (x - (right ? T.R : T.L)) / T.W | 0)), top = y < T.H / 2;
    return right ? top ? 19 + c : 6 - c : top ? 13 + c : 12 - c;
  }
  const PIP = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
  const die = (v, x, y, w, c, dim) => { const e = edge(c); return `<g opacity="${dim ? .35 : 1}"><rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${w * .2}" fill="${c}" stroke="${e}" stroke-width="2.5"/>${PIP[v].map(p => `<circle cx="${x + w * (.25 + p % 3 * .25)}" cy="${y + w * (.25 + (p / 3 | 0) * .25)}" r="${w * .085}" fill="${e}"/>`).join('')}</g>`; };
  function tavla(o) { // {s, bot, dice: [[değer, kullanıldı]], sel, dots, hint, cursor} haneler sıradaki oyuncunun gözünden
    const {s, bot, col} = o, u = s.turn, out = [], dk = mix(col.d, '#000000', .30), felt = mix(col.d, col.l, .16), J = i => u === bot ? i : i % 25 ? 25 - i : i;
    out.push(`<rect width="800" height="660" fill="${dk}"/><rect x="${T.L}" y="${T.M}" width="330" height="628" rx="4" fill="${felt}"/><rect x="${T.R}" y="${T.M}" width="330" height="628" rx="4" fill="${felt}"/><rect x="${T.TX}" y="${T.M}" width="${T.TW}" height="306" rx="6" fill="${mix(dk, '#000000', .25)}"/><rect x="${T.TX}" y="338" width="${T.TW}" height="306" rx="6" fill="${mix(dk, '#000000', .25)}"/>`);
    const c1 = mix(col.d, col.l, .82), c2 = mix(col.d, '#000000', .16);
    for (let j = 1; j < 25; j++) {
      const {x, top} = tri(j), a = top ? T.M : T.H - T.M, b = top ? 270 : 390, f = j % 2 ? c1 : c2;
      out.push(`<path d="M${x - 26} ${a}L${x} ${b}L${x + 26} ${a}z" fill="${f}"/>`);
      if (o.coords) out.push(`<text x="${x}" y="${top ? 13 : 658}" text-anchor="middle" style="font-size:13px" fill="${mix(dk, '#ffffff', .7)}">${J(j)}</text>`);
    }
    const mark = (i, c, w) => { const j = J(i); if (j === 0) return `<rect x="${T.TX}" y="${u === bot ? 338 : T.M}" width="${T.TW}" height="306" rx="6" fill="none" stroke="${c}" stroke-width="${w}"/>`; if (i === 25) return ''; const {x, top} = tri(j), a = top ? T.M : T.H - T.M, b = top ? 270 : 390; return `<path d="M${x - 26} ${a}L${x} ${b}L${x + 26} ${a}z" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`; };
    for (const i in o.zone || {}) out.push(mark(u > 0 ? +i : 25 - i, ZC[o.zone[i]], 5));
    for (const i of o.dots || []) out.push(mark(i, '#f4c430', 5));
    for (const i of o.hint || []) out.push(mark(i, '#ff5a1f', 7));
    for (const p of [1, -1]) { const a = p > 0 ? s.w : s.k;
      for (let i = 0; i < 26; i++) for (let k = 0; k < a[i]; k++) {
        const [x, y] = spot(p, i, k, a[i], bot), c = p > 0 ? col.w : col.b;
        if (!i) { out.push(`<g class="pc" data-i="${p}:0"><rect x="${x - 22}" y="${y - 8}" width="44" height="16" rx="4" fill="${c}" stroke="${edge(c)}" stroke-width="2"/></g>`); continue; }
        const top = k === a[i] - 1, on = top && p === u && o.sel === i;
        out.push(`<g transform="translate(${x - 33} ${y - 32.5}) scale(.66)"><g class="pc" data-i="${p}:${i}">${piece('tavla', p, col)}${on ? '<circle cx="50" cy="49" r="40" fill="none" stroke="#f4c430" stroke-width="9"/>' : ''}</g></g>`);
      }
    }
    if (o.dice?.length) { const n = o.dice.length, w = n > 2 ? 46 : 54, cx = u === bot ? T.R + 165 : T.L + 165, x0 = cx - (n * w + (n - 1) * 10) / 2; o.dice.forEach(([v, d], i) => out.push(die(v, x0 + i * (w + 10), 330 - w / 2, w, u > 0 ? col.w : col.b, d))); }
    if (o.cursor != null) { const j = J(o.cursor), x = o.cursor === 25 ? T.BAR : j ? tri(j).x : T.TX + 27, top = o.cursor === 25 || !j ? u !== bot : tri(j).top; out.push(`<rect x="${x - 27}" y="${top ? T.M : 370}" width="54" height="274" rx="5" fill="none" stroke="#15181a" stroke-width="8"/><rect x="${x - 27}" y="${top ? T.M : 370}" width="54" height="274" rx="5" fill="none" stroke="#fff" stroke-width="4"/>`); }
    return out.join('');
  }

  // ---------- Hex: eşkenar dörtgen, altıgen hücreler
  const hexAt = (N, i) => { const w = 744 / (1.5 * N - .5), R = w / Math.sqrt(3), r = i / N | 0; return [28 + w / 2 + w * (i % N + r / 2), 265 - .75 * R * (N - 1) + 1.5 * R * r, w, R]; };
  const hitHex = (N, [x, y]) => { let b = -1, d = 1e9; for (let i = 0; i < N * N; i++) { const [a, c, , R] = hexAt(N, i), e = Math.hypot(a - x, c - y); if (e < d && e < R) { d = e; b = i; } } return b; };
  function hex(o) {
    const {s, col} = o, N = s.N, out = [], [, , w, R] = hexAt(N, 0), dk = mix(col.d, '#000000', .30), a = mix(col.l, col.d, .10), z = mix(col.l, col.d, .26);
    const V = (i, k) => { const [x, y] = hexAt(N, i), [p, q] = [[0, -1], [.5, -.5], [.5, .5], [0, 1], [-.5, .5], [-.5, -.5]][k]; return `${(x + p * w).toFixed(1)} ${(y + q * R).toFixed(1)}`; };
    const poly = (i, rest) => `<path d="M${[0, 1, 2, 3, 4, 5].map(k => V(i, k)).join('L')}z" ${rest}/>`, all = [...Array(N).keys()];
    out.push(`<rect width="800" height="530" fill="${dk}"/>`);
    for (const [c, sides] of [[col.b, [all.flatMap(k => [V(k, 5), V(k, 0), V(k, 1)]), all.flatMap(k => [V(N * N - N + k, 4), V(N * N - N + k, 3), V(N * N - N + k, 2)])]], [col.w, [all.flatMap(k => [V(k * N, 5), V(k * N, 4), V(k * N, 3)]), all.flatMap(k => [V(k * N + N - 1, 0), V(k * N + N - 1, 1), V(k * N + N - 1, 2)])]]])
      for (const p of sides) out.push(`<path d="M${p.join('L')}" fill="none" stroke="${edge(c)}" stroke-width="24" stroke-linejoin="round"/><path d="M${p.join('L')}" fill="none" stroke="${c}" stroke-width="19" stroke-linejoin="round"/>`);
    for (let i = 0; i < N * N; i++) {
      const r = i / N | 0, c = i % N, on = o.line?.includes(i);
      out.push(poly(i, `fill="${on ? '#f4c430' : (r + 2 * c) % 3 ? a : z}" stroke="${mix(col.d, '#000000', .1)}" stroke-width="2"`));
      if (o.zone?.[i]) out.push(poly(i, `fill="${ZC[o.zone[i]]}" opacity=".62"`));
      const [x, y] = hexAt(N, i);
      if (o.coords && !s.b[i] && (!r || !c)) out.push(`<text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:14px" fill="${mix(a, '#000000', .6)}">${!r ? 'abcdefghijk'[c] : ''}${!c ? r + 1 : ''}</text>`);
      const st = s.b[i] || (o.ghost === i ? s.turn * 2 : 0);
      if (st) out.push(`<g ${Math.abs(st) > 1 ? 'opacity=".55"' : ''} transform="translate(${x - w / 2} ${y - w / 2}) scale(${w / 100})"><g class="pc" data-i="${i}">${piece('gomoku', st, col)}</g></g>`);
      if (o.last?.includes(i)) out.push(`<circle cx="${x}" cy="${y}" r="7" fill="#f4c430" stroke="#15181a" stroke-width="1.5"/>`);
    }
    for (const i of o.hint || []) if (i >= 0) out.push(poly(i, 'fill="none" stroke="#ff5a1f" stroke-width="7"'));
    if (o.cursor != null) out.push(poly(o.cursor, 'fill="none" stroke="#15181a" stroke-width="8"') + poly(o.cursor, 'fill="none" stroke="#fff" stroke-width="4"'));
    return out.join('');
  }

  function board(o) {
    if (o.game === 'tavla') return tavla(o); if (o.game === 'hex') return hex(o); // {game, s, flip, col, sel, dots, last, hint, preview, coords, cursor, anim}
    const {game: g, s, flip, col} = o, n = geo.n(g), out = [], q = g === 'quoridor';
    const cell = q ? mix(col.d, col.l, .30) : 0, rv = g === 'reversi', gm = g === 'gomoku', green = mix(col.d, col.l, .14), wood = mix(col.l, col.d, .16);
    if (gm) out.push(`<rect width="800" height="800" fill="${wood}"/>` + Array.from({length: 15}, (_, i) => { const p = (i + .5) * 800 / 15, a = 400 / 15, b = 800 - a; return `<path d="M${a} ${p}H${b}M${p} ${a}V${b}" stroke="${mix(col.d, '#000000', .1)}" stroke-width="2"/>`; }).join('') + [3, 7, 11].flatMap(y => [3, 7, 11].map(x => `<circle cx="${(x + .5) * 800 / 15}" cy="${(y + .5) * 800 / 15}" r="5" fill="${mix(col.d, '#000000', .1)}"/>`)).join(''));
    if (q) out.push(`<rect x="-14" y="-14" width="828" height="828" fill="${mix(col.d, '#000000', .30)}"/>`);
    const plain = g === 'checkers' && s.tr, tag = 'abcdefghijklmno';
    for (let i = 0; i < n * n; i++) {
      const [x, y, w] = geo.xy(g, i, flip), r = i / n | 0, c = i % n, dark = r + c & 1;
      let f = q ? cell : dark ? col.d : col.l;
      if (plain) f = dark ? mix(col.l, col.d, .30) : col.l;
      if (q && (r === 0 || r === 8)) f = mix(cell, r ? col.b : col.w, .30);
      if (rv) f = green; if (gm) f = wood;
      if (!gm) out.push(`<rect x="${x}" y="${y}" width="${w}" height="${w}" ${q ? 'rx="7"' : ''} fill="${f}"${rv ? ` stroke="${mix(col.d, '#000000', .3)}" stroke-width="3"` : ''}/>`);
      if (o.line?.includes(i)) out.push(`<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="8" fill="#f4c430"/>`);
      if (o.zone?.[i]) out.push(`<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${q ? 7 : 0}" fill="${ZC[o.zone[i]]}" opacity=".62"/>`);
      if (o.last?.includes(i) && !gm) out.push(`<rect x="${x}" y="${y}" width="${w}" height="${w}" ${q ? 'rx="7"' : ''} fill="#f4c430" opacity=".5"/>`);
      if (o.check === i) out.push(`<rect x="${x}" y="${y}" width="${w}" height="${w}" fill="#d62828" opacity=".72"/>`);
      if (o.sel === i) out.push(`<rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${w - 6}" ${q ? 'rx="6"' : ''} fill="#f4c430" fill-opacity=".45" stroke="#f4c430" stroke-width="6"/>`);
      if (o.hint?.includes(i)) out.push(`<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${w - 8}" ${q ? 'rx="6"' : ''} fill="none" stroke="#ff5a1f" stroke-width="8"/>`);
      if (o.coords) {
        const vr = Math.round(y / (q ? S : w)), vc = Math.round(x / (q ? S : w)), fs = gm ? ' style="font-size:13px"' : '', tc = lum(f) > .3 ? mix(f, '#000000', .62) : mix(f, '#ffffff', .75);
        if (!vc) out.push(`<text x="${x + 6}" y="${y + (gm ? 14 : 20)}"${fs} fill="${tc}">${rv ? r + 1 : n - r}</text>`);
        if (vr === n - 1) out.push(`<text x="${x + w - 6}" y="${y + w - 7}" text-anchor="end"${fs} fill="${tc}">${tag[c]}</text>`);
      }
    }
    if (q) {
      const wl = (v, k, f, op = 1) => { const [x, y, w, h] = geo.wall(v, k, flip); return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${f}" opacity="${op}"/>`; };
      for (const {i, all, hit} of o.walls || []) for (const id of all) { // gizli duvarlar: sahibinin renginde şerit, henüz bulunmamışsa soluk
        const v = id > 199 ? 1 : 0, [x, y, w, h] = geo.wall(v, id % 100, flip), now = o.last?.includes(id);
        out.push(`<g opacity="${hit.includes(id) || now ? 1 : .62}">${wl(v, id % 100, now ? '#f4c430' : col.wall)}<rect x="${x + (v ? w / 2 - 3 : 10)}" y="${y + (v ? 10 : h / 2 - 3)}" width="${v ? 6 : w - 20}" height="${v ? h - 20 : 6}" rx="3" fill="${i ? col.b : col.w}" stroke="#15181a" stroke-opacity=".5"/></g>`);
      }
      if (!s.hid) for (let k = 0; k < 64; k++) for (const v of [0, 1]) {
        if (!(v ? s.V : s.H)[k]) continue; const id = (v ? 200 : 100) + k;
        out.push(wl(v, k, o.last?.includes(id) ? '#f4c430' : col.wall));
      }
      if (o.preview) out.push(wl(o.preview.v, o.preview.k, o.preview.ok ? col.wall : '#e02b2b', o.preview.ok ? .72 : .85));
      const h = o.hint?.find(i => i > 99); if (h) out.push(wl(h > 199 ? 1 : 0, h % 100, '#ff5a1f'));
      s.p.forEach((i, j) => { const [x, y] = geo.xy(g, i, flip); out.push(`<g transform="translate(${x} ${y}) scale(.72)"><g class="pc" data-i="${i}">${piece(g, j ? -1 : 1, col)}</g></g>`); });
    } else for (let i = 0; i < n * n; i++) if (s.b[i]) {
      const [x, y, w] = geo.xy(g, i, flip);
      out.push(`<g transform="translate(${x} ${y}) scale(${w / 100})"><g class="pc" data-i="${i}">${piece(g, s.b[i], col)}</g></g>`);
      if (gm && o.last?.includes(i)) out.push(`<circle cx="${x + w / 2}" cy="${y + w / 2 - .5}" r="7" fill="#f4c430" stroke="#15181a" stroke-width="1.5"/>`);
    }
    if (o.ghost != null) { const [x, y, w] = geo.xy(g, o.ghost, flip); out.push(`<g opacity=".55" transform="translate(${x} ${y}) scale(${w / 100})">${piece(g, s.turn, col)}</g>`); }
    for (const i of o.dots || []) {
      const [x, y, w] = geo.xy(g, i, flip), full = !q && s.b[i];
      out.push(full ? `<circle cx="${x + 50}" cy="${y + 50}" r="45" fill="none" stroke="#f4c430" stroke-width="7"/>` : `<circle cx="${x + w / 2}" cy="${y + w / 2}" r="${q ? 11 : 14}" fill="#f4c430" stroke="#15181a" stroke-opacity=".55" stroke-width="2.5"/>`);
    }
    if (o.cursor != null) { const [x, y, w] = geo.xy(g, o.cursor, flip); out.push(`<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${w - 8}" fill="none" stroke="#fff" stroke-width="7"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${w - 8}" fill="none" stroke="#15181a" stroke-width="3"/>`); }
    return out.join('');
  }
  return {board, icon, ZC, spot, hitTavla, hitHex, geo, lum, S, C};
})();
