// İstatistik sayfası: kazanma oranları, galibiyet serisi ve kayıtlı maçlar
self.StatsUI = ({mem, col, names, slug, levels, clear}) => {
  const box = document.getElementById('stats');
  const pct = z => { const n = z[0] + z[1] + z[2]; return n ? '%' + Math.round(z[0] / n * 100) : '–'; };
  const RES = ['Galibiyet', 'Beraberlik', 'Mağlubiyet'];
  function open() {
    const S = mem.get('score', {}), H = mem.get('hist', []), K = mem.get('streak', {c: 0, b: 0}), sum = [0, 0, 0], lang = self.I18N.lang;
    const rows = Object.keys(slug).map(g => { const all = [0, 0, 0], cells = levels.map((_, l) => { const z = S[g + l] || [0, 0, 0]; z.forEach((v, i) => { all[i] += v; sum[i] += v; }); return z; }); return [g, cells, all]; });
    const seen = levels.map((_, l) => l).filter(l => rows.some(r => r[1][l].some(x => x)));
    const acc = H.filter(h => (h.vs || h.o) && h.a?.[h.me > 0 ? 0 : 1] != null).map(h => h.a[h.me > 0 ? 0 : 1]), total = sum[0] + sum[1] + sum[2];
    const cell = z => z[0] + z[1] + z[2] ? `<b>${pct(z)}</b><small>${z.join(' / ')}</small>` : '<i>–</i>';
    box.innerHTML = `<div class="lhead"><h1>İstatistiğin</h1><a class="line back" href="#oyunlar">Bütün oyunlar</a></div>
    <dl class="nums">${[['Oynanan oyun', total], ['Kazanma oranı', pct(sum)], ['En uzun galibiyet serisi', K.b], ['Şu anki seri', K.c], ['Ortalama doğruluk', acc.length ? '%' + Math.round(acc.reduce((a, b) => a + b) / acc.length) : '–']].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <section><h2>Oyuna ve seviyeye göre</h2>${total ? `<div class="tblw" tabindex="0" role="group" aria-label="Oyuna ve seviyeye göre"><table><thead><tr><th scope="col">Oyun</th>${seen.map(l => `<th scope="col">${levels[l]}</th>`).join('')}${seen.length > 1 ? '<th scope="col">Toplam</th>' : ''}</tr></thead><tbody>${rows.filter(r => r[2].some(x => x)).map(([g, c, a]) => `<tr><th scope="row">${names[g]}</th>${seen.map(l => c[l]).map(z => `<td>${cell(z)}</td>`).join('')}${seen.length > 1 ? `<td>${cell(a)}</td>` : ''}</tr>`).join('')}</tbody></table></div>
    <p class="note">Kazanma oranı, altında galibiyet / beraberlik / mağlubiyet. Yalnız yapay zekâya karşı oyunlar sayılır.</p>` : '<p>Henüz bitirdiğin oyun yok. Yapay zekâya karşı bir oyun bitirince burada görünür.</p>'}</section>
    <section><h2>Son maçlar</h2>${H.length ? `<ul class="hist">${H.map(h => {
      const r = !h.r ? 1 : h.r === h.me ? 0 : 2, me = h.a?.[h.me > 0 ? 0 : 1];
      const own = h.vs || h.o; return `<li><a href="#mac-${h.c}">${Draw.icon(h.g, h.me * ({chess: 6, checkers: 2}[h.g] || 1), col())}<span class="nm"><b>${names[h.g]}</b><small>${h.vs ? levels[h.l] : h.o ? 'Online' : 'İki kişi'}</small></span><span class="rs r${own ? r : 1}">${own ? RES[r] : !h.r ? 'Berabere' : h.r > 0 ? 'Beyaz kazandı' : 'Siyah kazandı'}</span><span class="ac">${own && me != null ? `Doğruluk %${me}` : ''}</span><time>${new Date(h.t).toLocaleDateString(lang === 'en' ? 'en-GB' : 'tr-TR', {day: 'numeric', month: 'short', year: 'numeric'})}</time></a></li>`; }).join('')}</ul><p class="note">Son 100 maç saklanır.</p>` : '<p>Henüz kayıtlı maç yok. Biten her maç kendiliğinden buraya kaydedilir.</p>'}</section>
    ${total > (K.n || 0) ? '<p class="note">Seriler ve kayıtlı maçlar bu özellik eklendikten sonra sayılmaya başladı.</p>' : ''}
    ${total || H.length ? '<button type="button" class="line wipe">İstatistikleri sıfırla</button>' : ''}`;
  }
  box.addEventListener('click', e => {
    const b = e.target.closest('.wipe'); if (!b) return;
    if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Hepsi silinecek, emin misin?'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'İstatistikleri sıfırla'; } }, 3500); return; }
    clear(); open();
  });
  return {open};
};
