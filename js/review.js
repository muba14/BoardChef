// Maç incelemesi: biten ya da linkle gelen maçı hamle hamle oynatır, kim önde grafiğini ve doğruluk oranlarını gösterir.
self.ReviewUI = ({cfg, col, names, slug, levels, title, busy, play, known, saved}) => {
  const box = document.getElementById('review'), $ = q => box.querySelector(q), A = self.Analysis, G = self.GAMES;
  let t = null, code = '', ply = 0, timer = null, flip = false;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const side = u => u > 0 ? 'Beyaz' : 'Siyah';
  const chip = u => `<span class="chip" style="background:${u > 0 ? cfg.w : cfg.b}"></span>`;

  function open(c) {
    stop(); code = c;
    try { t = self.Share.decode(c); } catch {
      t = null; box.innerHTML = `<div class="lhead"><h1>Bu link açılamadı</h1><a class="line back" href="#oyunlar">Bütün oyunlar</a></div><p>Eksik kopyalanmış olabilir. Linki gönderenden yeniden iste.</p>`; return;
    }
    t.an = known(c) || []; t.rev = true; ply = known(c) ? t.mv.length : 0; flip = t.me < 0 && !['reversi', 'gomoku', 'hex'].includes(t.g);
    box.innerHTML = `<div class="lhead"><h1>${names[t.g]}: maç incelemesi</h1><a class="line back" href="#${slug[t.g]}">Oyuna dön</a></div>
    <div class="lgrid"><div class="lboard">
      <div class="who" id="rTop"></div>
      <div class="wrap"><div class="bar" id="rBar" aria-hidden="true"><i></i></div><svg id="rb" role="img" aria-label="Maç tahtası"></svg></div>
      <div class="who" id="rBot"></div>
      <div class="ctl"><button type="button" data-c="first" aria-label="Başa git">⏮\uFE0E</button><button type="button" data-c="prev" aria-label="Önceki hamle">◀\uFE0E</button><button type="button" data-c="play" class="go">Oynat</button><button type="button" data-c="next" aria-label="Sonraki hamle">▶\uFE0E</button><button type="button" data-c="last" aria-label="Sona git">⏭\uFE0E</button></div>
      <input type="range" id="rr" min="0" max="${t.mv.length}" value="0" aria-label="Hamle">
      <p id="rn" role="status" aria-live="polite"></p>
    </div><div class="lpanel">
      <p class="res"><b>${t.end ? title(t.end) : 'Yeni maç'}</b> <span>${t.end ? esc(t.end.why) : ''}</span> <span>${Math.ceil(t.mv.length / 2)} hamle</span>${t.vs === 'ai' ? ` <span>${levels[t.level]}</span>` : ''}</p>
      <button type="button" class="go" data-share>Maçı paylaş</button>
      <input id="rl" readonly hidden aria-label="Maç linki">
      <h2>Kim önde?</h2>
      <svg id="rg" preserveAspectRatio="none" role="img" aria-label="Kazanma ihtimali grafiği"></svg>
      <p class="note" id="rp"></p>
      <h2 class="acch">Doğruluk</h2><div class="accs acch" id="ra"></div>
      <p class="note">Oranlar sitenin yapay zekâsının tahminidir, kesin doğru sayılmaz.</p>
      <h2>Hamleler</h2><ol class="mvs" id="rm" aria-label="Hamlelerin değerlendirmesi"></ol>
      <button type="button" class="line" data-play>Bu konumdan yapay zekâya karşı oyna</button>
    </div></div>`;
    if (t.st[0].hid) box.querySelectorAll('.acch,[data-play]').forEach(x => { x.hidden = true; });
    stats(); draw(); A.watch(t, tick);
  }
  let paint = 0;
  function tick(end) {
    if (!t) return; if (end) saved(code, A.short(t));
    if (!paint) paint = requestAnimationFrame(() => { paint = 0; if (t && !box.hidden) { stats(); draw(true); } });
  }
  function stats() {
    const n = t.mv.length, left = A.left(t), H = 130, W = $('#rg').clientWidth || 600, X = i => n ? i / n * W : 0, Y = p => H - p * H; let run = [], d = '', dots = '';
    const flush = () => { if (run.length) { d += `<path d="M${X(run[0][0])} ${H}${run.map(([i, p]) => `L${X(i).toFixed(1)} ${Y(p).toFixed(1)}`).join('')}L${X(run[run.length - 1][0])} ${H}z" fill="${cfg.w}"/>`; run = []; } };
    for (let i = 0; i <= n; i++) { const a = t.an[i]; if (a) run.push([i, a.p]); else flush(); } flush();
    for (let i = 0; i < n; i++) { const m = A.move(t, i); if (m && m.loss >= 10 && !m.forced) dots += `<ellipse cx="${X(i + 1)}" cy="${Math.max(7, Math.min(H - 7, Y(t.an[i + 1].p)))}" rx="5" ry="5" fill="${m.loss >= 20 ? '#e5322d' : '#f08a00'}" stroke="#fff" stroke-width="1.5"/>`; }
    $('#rg').setAttribute('viewBox', `0 0 ${W} ${H}`); $('#rg').innerHTML = `<rect width="${W}" height="${H}" fill="${left > n ? 'var(--fill)' : cfg.b}"/>${d}<path d="M0 ${H / 2}H${W}" stroke="#8b9496" stroke-width="1.5" stroke-dasharray="5 5" vector-effect="non-scaling-stroke"/>${dots}<path id="rc" stroke="#ff5a1f" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
    $('#rp').textContent = left ? `İnceleniyor, %${Math.round((n + 1 - left) / (n + 1) * 100)}` : ''; $('#rp').hidden = !left;
    const S = A.sides(t), K = [['Büyük hata', '??'], ['Hata', '?'], ['Kusur', '?!'], ['En iyi', '★']];
    $('#ra').innerHTML = [1, -1].map(u => { const s = S[u > 0 ? 0 : 1]; return `<div><div class="who">${chip(u)}<b>${side(u)}</b>${t.vs === 'ai' && u !== t.me ? '<small>Yapay zekâ</small>' : ''}</div><strong>${s.acc == null ? '–' : '%' + s.acc}</strong><ul>${K.map(([k, g]) => `<li><i data-k="${g}">${g}</i><span>${k}</span><b>${s.c[k] || 0}</b></li>`).join('')}</ul></div>`; }).join('');
    $('#rm').innerHTML = t.mv.map((m, i) => { const r = A.move(t, i); return `${i % 2 ? '' : `<li>${i / 2 + 1}.</li>`}<li><button type="button" data-v="${i + 1}"><span>${esc(G[t.g].name(t.st[i], m))}</span>${r?.sign ? `<i data-k="${r.sign}" title="${r.mark}">${r.sign}</i>` : ''}</button></li>`; }).join('');
  }
  function draw(quiet) {
    if (!t) return; const E = G[t.g], g = t.g, n = t.mv.length, s = t.st[ply], m = t.mv[ply - 1], p = t.st[ply - 1], stones = g === 'reversi' || g === 'gomoku' || g === 'hex', c = col();
    const de = document.documentElement.style; de.setProperty('--l', cfg.l); de.setProperty('--d', cfg.d);
    const o = {game: g, s, col: c, coords: true, flip, bot: flip ? -1 : 1}, r = ply ? A.move(t, ply - 1) : null, tip = r && !r.forced && r.mark !== 'En iyi' && r.loss >= 5 && r.best != null ? r.best : null;
    if (m != null) o.last = g === 'tavla' ? null : stones ? m >= 0 ? [m] : m === -2 ? [s.b.findIndex(x => x)] : [] : s.hid ? s.bump ? [s.bump.w] : m >= 0 ? [p.p[p.turn > 0 ? 0 : 1], m] : [] : g === 'quoridor' ? m > 99 ? [m] : [p.p[p.turn > 0 ? 0 : 1], m] : [E.from(m), ...E.path(m)];
    if (s.hid) o.walls = E.hid.show(s, 3);
    if (g === 'tavla' && m) { o.dice = E.expand(m.d).map(v => [v, false]); o.s = {...s, turn: -s.turn}; }
    if (tip != null && tip !== -2) o.hint = g === 'tavla' ? tip.m.flatMap(([f, d]) => [f, E.to(f, d)]) : stones || g === 'quoridor' ? [tip] : [E.from(tip), E.to(tip)];
    if (g === 'chess' && E.inCheck(s)) o.check = s.turn > 0 ? s.kw : s.kb;
    if (g === 'gomoku' || g === 'hex') o.line = E.result(s, 1)?.line;
    const v = Draw.geo.view(g); $('#rb').setAttribute('viewBox', v.join(' ')); $('#rb').innerHTML = Draw.board(o); box.style.setProperty('--lar', v[2] / v[3]);
    const who = u => `${chip(u)}<b>${side(u)}</b>${t.vs === 'ai' && u !== t.me ? '<small>Yapay zekâ</small>' : ''}${ply === n && t.end?.win === u ? '<small>Kazandı</small>' : ply < n && s.turn === u ? '<small>Sırada</small>' : ''}`;
    $('#rTop').innerHTML = who(flip ? 1 : -1); $('#rBot').innerHTML = who(flip ? -1 : 1);
    $('#rr').value = ply; $('[data-c=first]').disabled = $('[data-c=prev]').disabled = !ply; $('[data-c=last]').disabled = $('[data-c=next]').disabled = ply === n;
    const a = t.an[ply]; self.Bar($('#rBar'), a?.p, flip, cfg); $('#rc').setAttribute('d', `M${n ? ply / n * ($('#rg').clientWidth || 600) : 0} 0V130`);
    const lead = a ? `<span class="lead">${a.p >= .5 ? 'Beyazın' : 'Siyahın'} kazanma ihtimali %${Math.round(Math.max(a.p, 1 - a.p) * 100)}</span>` : '';
    let note = ''; if (s.hid) note = s.bump ? '<span>Duvara çarptı, sıra karşıya geçti.</span>' : ''; else if (r) { if (tip != null) note = `<span>Yapay zekânın önerisi: ${esc(E.name(p, tip))}.${g === 'tavla' ? '' : ` Kazanma ihtimali %${r.from} yerine %${r.to} oldu.`}</span>`; else note = `<span>${r.forced ? 'Oynanabilecek tek hamleydi.' : r.mark === 'En iyi' ? 'En iyi hamle buydu.' : 'İyi hamle.'}</span>`; }
    $('#rn').innerHTML = (ply ? `<b>${Math.ceil(ply / 2)}. hamle, ${p.turn > 0 ? 'beyaz' : 'siyah'}: ${esc(E.name(p, m))}</b>${r && tip != null ? ` <em data-k="${r.sign}">${r.mark}</em>` : ''}` : '<b>Başlangıç</b>') + ' ' + note + lead;
    const L = $('#rm'); L.querySelector('[aria-current]')?.removeAttribute('aria-current'); const b = L.querySelector(`[data-v="${ply}"]`); if (b) { b.setAttribute('aria-current', 'true'); if (!quiet) L.scrollTop = b.offsetTop - L.offsetTop - 90; }
    const pb = $('[data-play]'); pb.disabled = !!E.result(s, 1); if (!quiet) { delete pb.dataset.sure; pb.textContent = 'Bu konumdan yapay zekâya karşı oyna'; }
  }
  function stop() { clearInterval(timer); timer = null; const p = $('[data-c=play]'); if (p) p.textContent = 'Oynat'; }
  function go(n) { ply = Math.max(0, Math.min(t.mv.length, n)); draw(); if (ply === t.mv.length) stop(); }
  async function share(b) {
    const url = self.Share.link(code), old = 'Maçı paylaş', f = $('#rl');
    const show = () => { f.hidden = false; f.value = url; };
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({title: 'BoardChef', url}); return; } catch (x) { if (x.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); b.textContent = 'Link kopyalandı'; setTimeout(() => { if (b.isConnected) b.textContent = old; }, 2500); show(); }
    catch { show(); f.focus(); f.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} b.textContent = ok ? 'Link kopyalandı' : 'Link kopyalanamadı, aşağıdan seç'; setTimeout(() => { if (b.isConnected) b.textContent = old; }, 3500); }
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !t) return; const d = b.dataset;
    if ('share' in d) share(b);
    else if (d.v) { stop(); go(+d.v); }
    else if ('play' in d) {
      if (busy(t.g) && !d.sure) { d.sure = 1; b.textContent = 'Yarım kalan oyunun silinecek, emin misin?'; return; }
      stop(); play(t, ply);
    }
    else if (d.c === 'play') { if (timer) return stop(); if (ply === t.mv.length) go(0); b.textContent = 'Durdur'; timer = setInterval(() => go(ply + 1), 1100); }
    else if (d.c) { stop(); go({first: 0, prev: ply - 1, next: ply + 1, last: 1e9}[d.c]); }
  });
  // Grafiğe dokununca o hamleye git
  const scrub = e => { const s = e.target.closest?.('#rg'); if (!s || !t || e.type === 'pointermove' && !e.buttons) return; const r = s.getBoundingClientRect(); stop(); go(Math.round((e.clientX - r.left) / r.width * t.mv.length)); };
  box.addEventListener('pointerdown', scrub); box.addEventListener('pointermove', scrub);
  box.addEventListener('input', e => { if (e.target.id === 'rr') { stop(); go(+e.target.value); } });
  addEventListener('keydown', e => { if (box.hidden || !t || e.target.id === 'rr' || e.target.id === 'rl') return; if (e.key === 'ArrowRight') { stop(); go(ply + 1); } else if (e.key === 'ArrowLeft') { stop(); go(ply - 1); } });
  return {open, draw, close() { stop(); t = null; box.textContent = ''; }};
};
// Kim önde çubuğu: alttaki taraf altta dolar
self.Bar = (el, p, flip, cfg) => {
  el.style.background = flip ? cfg.w : cfg.b; const i = el.firstElementChild; i.style.background = flip ? cfg.b : cfg.w;
  i.style.height = (p == null ? 50 : Math.round((flip ? 1 - p : p) * 1000) / 10) + '%'; el.classList.toggle('wait', p == null);
};
