// "Daha iyi oyna" ekranı: ders ve maç oynatıcısı
self.LearnUI = ({cfg, save, col, names, slug, busy, play}) => {
  const box = document.getElementById('learn'), $ = q => box.querySelector(q);
  const TABS = [['key', 'Önemli olanlar'], ['open', 'Açılışlar'], ['tac', 'Taktikler'], ['match', 'Final maçları']];
  let g = 'chess', tab = 'key', at = 0, it, b, ply = 0, timer = null, flip = false;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const fits = x => g !== 'checkers' || !x.v || x.v === cfg.variant;
  const list = () => (tab === 'match' ? self.MATCHES[g] || [] : self.LEARN[g][tab]).filter(fits);

  function open(x) {
    g = x; tab = 'key';
    box.innerHTML = `<div class="lhead"><h1>${names[g]}: daha iyi oyna</h1><a class="line back" href="#${slug[g]}">Oyuna dön</a></div>
    <div class="lgrid"><div class="lboard">
      <div class="who" id="lTop"></div>
      <svg id="lb" role="img" aria-label="Ders tahtası"></svg>
      <div class="who" id="lBot"></div>
      <div class="ctl"><button type="button" data-c="first" aria-label="Başa git">⏮\uFE0E</button><button type="button" data-c="prev" aria-label="Önceki hamle">◀\uFE0E</button><button type="button" data-c="play" class="go">Oynat</button><button type="button" data-c="next" aria-label="Sonraki hamle">▶\uFE0E</button><button type="button" data-c="last" aria-label="Sona git">⏭\uFE0E</button></div>
      <input type="range" id="lr" min="0" value="0" aria-label="Hamle">
      <p id="ln" role="status" aria-live="polite"></p>
    </div><div class="lpanel">
      ${g === 'checkers' ? `<div class="seg" id="lv" role="group" aria-label="Dama türü"><button type="button" data-v="turkish">Türk daması</button><button type="button" data-v="classic">Klasik</button></div>` : ''}
      <div class="tabs" role="tablist">${TABS.map(([k, t]) => `<button type="button" role="tab" data-t="${k}">${t}</button>`).join('')}</div>
      <div id="ll"></div></div></div>`;
    pick(0);
  }
  function stop() { clearInterval(timer); timer = null; const p = $('[data-c=play]'); if (p) p.textContent = 'Oynat'; }
  function pick(i) {
    stop(); at = i; it = list()[i]; b = it && self.LearnCore.build(g, it); ply = 0;
    flip = tab === 'match' && g !== 'reversi' && g !== 'gomoku' && g !== 'hex' && it?.r < 0; // kazanan altta dursun
    panel(); draw();
  }
  function panel() {
    box.querySelectorAll('[role=tab]').forEach(t => t.setAttribute('aria-selected', t.dataset.t === tab));
    box.querySelectorAll('#lv button').forEach(t => t.setAttribute('aria-pressed', t.dataset.v === cfg.variant));
    const L = list(); let h = '';
    if (tab === 'match') {
      const P = (self.PLAYERS[g] || []).filter(p => !p[3] || p[3] === cfg.variant);
      h += `<h2>En iyi oyuncular</h2><ul class="ppl">${P.map(p => `<li><b>${esc(p[0])}</b> <small>${esc(p[1])}</small><br>${esc(p[2])}</li>`).join('')}</ul><h2>Maçlar</h2>`;
      const I = self.MATCH_INFO[g === 'checkers' ? cfg.variant : g]; if (I) h += `<p class="note">${esc(I[0])}${I[1] ? ` <a href="${I[1]}" target="_blank" rel="noopener">${esc(I[2])}</a>` : ''}</p>`;
    }
    h += L.map((x, i) => {
      const on = i === at, lab = Object.entries(x.lab || {}).map(([k, t]) => `<li><i style="background:${Draw.ZC[k]}"></i>${esc(t)}</li>`).join('');
      const go = tab === 'match' || !x.pos && (x.mv && tab === 'open');
      return `<div class="les${on ? ' on' : ''}"><button type="button" data-i="${i}" aria-expanded="${on}">${esc(x.t)}</button>${on ? `<div>${x.p ? `<p>${esc(x.p)}</p>` : ''}${x.ev ? `<p>${esc(x.ev)}</p><p class="note">${x.sample ? '' : 'Kayıt: ' + esc(x.src)}</p>` : ''}${lab ? `<ul class="lab">${lab}</ul>` : ''}${go ? `<button type="button" class="line" data-play>Bu konumdan yapay zekâya karşı oyna</button>` : ''}</div>` : ''}</div>`;
    }).join('');
    $('#ll').innerHTML = h;
  }
  const side = u => (it.w || it.k) ? (u > 0 ? it.w : it.k) : u > 0 ? 'Beyaz' : 'Siyah';
  function draw() {
    if (!it) return; const s = b.st[ply], m = b.mv[ply - 1], p = b.st[ply - 1], E = self.GAMES[g], c = col();
    document.documentElement.style.setProperty('--l', cfg.l); document.documentElement.style.setProperty('--d', cfg.d);
    const o = {game: g, s, col: c, coords: true, flip, bot: flip ? -1 : 1}, stones = g === 'reversi' || g === 'gomoku' || g === 'hex';
    if (tab !== 'match' && Object.keys(b.zone).length) o.zone = b.zone;
    if (m != null) o.last = g === 'tavla' ? null : stones ? m >= 0 ? [m] : [] : g === 'quoridor' ? m > 99 ? [m] : [p.p[p.turn > 0 ? 0 : 1], m] : [E.from(m), ...E.path(m)];
    if (g === 'tavla' && m) { o.dice = E.expand(m.d).map(v => [v, false]); o.s = {...s, turn: -s.turn}; o.zone = tab === 'match' ? null : Object.fromEntries(Object.entries(b.zone).map(([k, v]) => [k, v])); }
    if (g === 'chess' && E.inCheck(s)) o.check = s.turn > 0 ? s.kw : s.kb;
    if (g === 'gomoku' || g === 'hex') o.line = E.result(s, 1)?.line;
    const v = Draw.geo.view(g); $('#lb').setAttribute('viewBox', v.join(' ')); $('#lb').innerHTML = Draw.board(o);
    box.style.setProperty('--lar', v[2] / v[3]);
    const n = b.mv.length, chip = u => `<span class="chip" style="background:${u > 0 ? c.w : c.b}"></span><b>${esc(side(u))}</b>${tab === 'match' && ply === n && it.r === u ? '<small>Kazandı</small>' : ply < n && s.turn === u ? '<small>Sırada</small>' : ''}`;
    const show = n > 0 || tab === 'match'; $('#lTop').innerHTML = show ? chip(flip ? 1 : -1) : ''; $('#lBot').innerHTML = show ? chip(flip ? -1 : 1) : '';
    $('.ctl').hidden = $('#lr').hidden = !n; $('#lr').max = n; $('#lr').value = ply;
    $('[data-c=first]').disabled = $('[data-c=prev]').disabled = !ply; $('[data-c=last]').disabled = $('[data-c=next]').disabled = ply === n;
    const nt = it.n?.[ply]; $('#ln').innerHTML = n ? `${ply ? `<b>${Math.ceil(ply / 2)}. hamle, ${p.turn > 0 ? 'beyaz' : 'siyah'}: ${esc(E.name(p, m))}</b>` : '<b>Başlangıç</b>'} ${nt ? esc(nt) : ply ? '' : 'Oynat düğmesine bas ya da oklarla ilerle.'}` : '';
    const pb = $('[data-play]'); if (pb) { pb.disabled = !!E.result(s, 1); delete pb.dataset.sure; pb.textContent = 'Bu konumdan yapay zekâya karşı oyna'; }
  }
  function go(n) { ply = Math.max(0, Math.min(b.mv.length, n)); draw(); if (ply === b.mv.length) stop(); }
  box.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset;
    if (d.t) { tab = d.t; pick(0); }
    else if (d.v) { cfg.variant = d.v; save(); pick(0); }
    else if (d.i) { pick(+d.i); $(`[data-i="${d.i}"]`).focus({preventScroll: true}); if (innerWidth <= 780) scrollTo({top: 0, behavior: 'smooth'}); }
    else if ('play' in d && !d.c) {
      if (busy(g) && !d.sure) { d.sure = 1; t.textContent = 'Yarım kalan oyunun silinecek, emin misin?'; return; }
      stop(); play(g, {st: b.st, mv: b.mv, at: ply}, it);
    }
    else if (d.c === 'play') {
      if (timer) return stop(); if (ply === b.mv.length) go(0);
      t.textContent = 'Durdur'; timer = setInterval(() => go(ply + 1), tab === 'match' ? 1100 : 1700);
    } else if (d.c) { stop(); go({first: 0, prev: ply - 1, next: ply + 1, last: 1e9}[d.c]); }
  });
  box.addEventListener('input', e => { if (e.target.id === 'lr') { stop(); go(+e.target.value); } });
  addEventListener('keydown', e => { if (box.hidden || e.target.id === 'lr' || !b?.mv.length) return; if (e.key === 'ArrowRight') { stop(); go(ply + 1); } else if (e.key === 'ArrowLeft') { stop(); go(ply - 1); } });
  addEventListener('hashchange', stop);
  return {open, draw};
};
