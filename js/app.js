{
const $ = id => document.getElementById(id), G = self.GAMES, root = document.documentElement;
const NAMES = {chess: 'Satranç', checkers: 'Dama', quoridor: 'Quoridor', reversi: 'Reversi', gomoku: 'Gomoku', tavla: 'Tavla', hex: 'Hex'}, HASH = {satranc: 'chess', dama: 'checkers', tavla: 'tavla', quoridor: 'quoridor', reversi: 'reversi', gomoku: 'gomoku', hex: 'hex'};
const LINE = {chess: 'Şahı mat et', checkers: 'Türk daması ve klasik dama', tavla: 'Zar at, pullarını topla', quoridor: 'Yolunu aç, duvar ör', reversi: 'Araya al, rengini çevir', gomoku: 'Beş taşı yan yana diz', hex: 'İki kenarını birleştir'};
const STONE = {reversi: 1, gomoku: 1, hex: 1}; // siyah başlar, tahta çevrilmez, taş konur
const setup = () => ({variant: cfg.variant, n: +cfg.hexn, swap: cfg.swap === '1', hide: game === 'quoridor' && cfg.hide === '1'});
const first = g => STONE[g] ? -1 : 1;
const LEVEL = ['Acemi', 'Kolay', 'Orta', 'Zor', 'Usta'];
const LNOTE = ['Sık hata yapar, kuralları öğrenmek için.', 'Basit tuzakları görür, arada açık verir.', 'Birkaç hamle ileriyi hesaplar.', 'Hata affetmez.', 'Hamle başına üç saniyeye kadar düşünür, tam güç.'];
const TNOTE = ['Pullarını sık sık açıkta bırakır.', 'Bazen iyi hamleyi kaçırır.', 'Çoğu turda sağlam oynar.', 'Her turda bulduğu en iyi hamleyi oynar.', 'Senin atabileceğin bütün zarları da hesaba katar.'];
const TIMES = [['0', 'Süresiz'], ['1+0', '1 dk'], ['3+2', '3 dk + 2 sn'], ['5+0', '5 dk'], ['10+0', '10 dk'], ['15+10', '15 dk + 10 sn'], ['30+0', '30 dk'], ['x', 'Özel']];
const BOARDS = [['Petrol', '#dcebe7', '#2c7a7b'], ['Ceviz', '#ecd3ab', '#8f5b37'], ['Grafit', '#d9dadc', '#686c73'], ['Lacivert', '#d5def5', '#3c5ba9'], ['Mürdüm', '#ead9ef', '#76489a'], ['Kiremit', '#f6d9cd', '#b9503a']];
const PIECES = [['Beyaz ve siyah', '#ffffff', '#1d2023'], ['Fildişi ve bordo', '#fff3d6', '#7d1d2e'], ['Beyaz ve kırmızı', '#ffffff', '#d3302f'], ['Sarı ve lacivert', '#ffd23f', '#17255a'], ['Pembe ve mor', '#ffc4dd', '#45206e'], ['Nane ve kömür', '#b9f2d8', '#22302d']];
const WALLS = [['Krem', '#fff1cf'], ['Turuncu', '#ff8a3d'], ['Pembe', '#ff8fc0'], ['Camgöbeği', '#7fe3ea'], ['Beyaz', '#ffffff'], ['Siyah', '#111315']];
const RULES = {
  chess: ['Rakip şahı mat eden kazanır.', 'Rok, geçerken alma ve piyon terfisi vardır.', 'Pat, üç kez tekrar, 50 hamle kuralı ve yetersiz taş beraberedir.', 'Hamle yazımında Ş şah, V vezir, K kale, F fil, A attır.'],
  turkish: ['16 taşla oynanır. Taşlar düz ileri ve yana birer kare gider, çapraz gitmez.', 'Taş almak zorunludur. Birden çok seçenek varsa en çok taşı alan hamle oynanır.', 'Son sıraya varan taş dama olur ve düz çizgide istediği kadar gider.', 'Dama, art arda taş alırken geriye (180°) dönemez.', 'Taşı biten ya da hamlesi kalmayan kaybeder.'],
  classic: ['12 taşla, koyu karelerde ve çapraz oynanır.', 'Taş almak zorunludur, birden çok seçenek varsa istediğini seçersin.', 'Taşlar yalnız ileri, dama hem ileri hem geri birer kare gider.', 'Son sıraya varan taş dama olur ve hamle orada biter.', 'Taşı biten ya da hamlesi kalmayan kaybeder.'],
  reversi: ['Taşını, rakip taşları kendi iki taşın arasında bırakacak şekilde koyarsın. Arada kalanların hepsi senin rengine döner.', 'En az bir taş çeviremeyen hamle yapılamaz. Hiç hamlen yoksa sıra kendiliğinden rakibe geçer.', 'Köşedeki taş bir daha dönmez, o yüzden köşeler çok değerlidir.', 'Kimsenin hamlesi kalmayınca taşı çok olan kazanır.'],
  gomoku: ['Yatay, dikey ya da çapraz beş taşı ilk dizen kazanır. Beşten uzun dizi de sayılır.', 'Taşlar çizgilerin kesiştiği yere konur ve bir daha oynatılmaz.', 'İki ucu açık üçlüyü hemen kapat, yoksa iki ucu açık dörtlüye döner ve durdurulamaz.', 'Dokunmatikte taşı koymak için aynı yere iki kez dokun.'],
  hex: ['Siyah üst kenarla alt kenarı, beyaz sol kenarla sağ kenarı birleştirmeye çalışır. Kenarların rengi hangisinin senin olduğunu gösterir.', 'Sırayla boş bir altıgene taş konur. Taşlar oynatılmaz ve alınmaz.', 'Hex hiçbir zaman berabere bitmez, iki taraftan biri mutlaka birleştirir.', 'Devralma açıksa ikinci oyuncu ilk hamlesinde rakibin taşını kendi rengine çevirip karşılık gelen yere alabilir. Bu yüzden çok güçlü bir ilk hamle yapmak işine gelmez.', 'İki taşın arasında iki ortak boş hücre varsa bunlar bağlı sayılır: rakip birine koyarsa öbürüne koyarsın.', 'Dokunmatikte taşı koymak için aynı yere iki kez dokun.'],
  tavla: ['Pullarını 24. haneden 1. haneye doğru taşır, hepsi son altı haneye girince toplamaya başlarsın.', 'Çift atınca dört kez oynarsın. Oynanabilen bütün zarları kullanmak zorunludur, yalnız biri oynanabiliyorsa büyüğü oynanır.', 'Rakibin tek kalan pulunu kırabilirsin. Kırık pul girmeden başka pul oynanmaz.', 'Rakip hiç pul toplayamadan bitirirsen mars olur ve iki sayı yazar.', 'Pula dokun, sonra gideceği yere dokun. Pullarını toplamak için sağdaki bölmeye dokun.'],
  hide: ['Önce herkes en fazla 10 duvarını gizlice dizer ve Hazır\'a basar. Rakip senin duvarlarını görmez, sen de onunkileri.', 'Sonra sırayla piyonlar bir kare yürür. Karşı kenara ilk ulaşan kazanır.', 'Gizli bir duvara çarparsan duvar ortaya çıkar, piyonun yerinde kalır ve sıra rakibe geçer.', 'Duvarların yalnız rakibini durdurur, kendi duvarlarının içinden geçersin.', 'Rakibine en az bir açık yol bırakmak zorundasın.', 'Kendi dizdiğin duvara dokunursan kalkar.'],
  quoridor: ['Piyonunu karşı kenara ilk ulaştıran kazanır.', 'Her sırada ya piyonunu bir kare oynatır ya da iki kare uzunluğunda bir duvar koyarsın. Herkesin 10 duvarı var.', 'Duvarlar kesişemez ve hiç kimsenin yolunu tamamen kapatamaz.', 'Piyonlar karşı karşıya gelirse üstünden atlanır. Arkası kapalıysa çapraz geçilir.', 'Fareyle kare aralarına gelip tıklayarak duvar koyabilirsin. Dokunmatikte duvar türünü seç, yerine dokun, aynı yere bir daha dokununca konur.']};

// ---------- kalıcı ayarlar
const mem = {get(k, d) { try { return JSON.parse(localStorage.getItem('kare.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('kare.' + k, JSON.stringify(v)); } catch {} }};
const cfg = {vs: 'ai', level: 2, time: '10+0', min: 20, inc: 5, side: 'w', variant: 'turkish', l: BOARDS[0][1], d: BOARDS[0][2], w: '#ffffff', b: '#1d2023', wall: '#fff1cf', theme: 'auto', to: 1, hexn: '11', swap: '1', auto: false, dots: true, coords: true, sound: true, bar: true, hide: '0', lang: mem.get('cfg', null) || /^tr\b/i.test(navigator.language || '') ? 'tr' : 'en', ...mem.get('cfg', {})};
const save = () => mem.set('cfg', cfg);
const col = () => ({l: cfg.l, d: cfg.d, w: cfg.w, b: cfg.b, wall: cfg.wall});

const meOf = () => cfg.side === 'b' ? -first(game) : first(game);
let game = 'chess', X = null; // X: açık oyun
const open = {}; // her oyunun kendi masası
let view = 0, sel = null, step = [], wm = 0, prev = null, hint = null, cursor = null, thinking = false, drag = null, flipped = false;

// ---------- yapay zekâ
let wk = null, job = 0, wait = null, noWorker = false;
function stopAI() { job++; thinking = false; if (wait) { wk?.terminate(); wk = null; wait = null; } }
function ask(g, state, opts, cb) {
  const id = ++job; wait = cb;
  const main = () => setTimeout(() => { if (id !== job) return; const r = AI.think(g, state, opts); wait = null; cb(r); }, 60);
  if (noWorker) return main();
  try {
    if (!wk) wk = new Worker('js/worker.js');
    wk.onmessage = ({data}) => { if (data.id === job && wait) { wait = null; cb(data.res); } };
    wk.onerror = () => { noWorker = true; wk = null; if (id === job && wait) main(); };
    wk.postMessage({id, game: g, state, opts});
  } catch { noWorker = true; main(); }
}

// ---------- ses
let ac;
function tick(f = 320, d = .07) {
  if (!cfg.sound) return;
  try { ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * .55, t + d); g.gain.setValueAtTime(.22, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); } catch {}
}

// ---------- oyun akışı
const cur = () => X.st[X.st.length - 1], E = () => G[X ? X.g : game];
const live = () => X && !X.end, human = u => X.vs === 'two' || u === X.me; // vs: ai, two (aynı ekran), net (online)
// ---------- Quoridor, gizli duvarlar: diziliş ve görünürlük
const hid = () => !!X?.st[0].hid, HQ = G.quoridor.hid;
function arr() { // şu an bu ekranda duvar dizen taraf (1, -1), yoksa 0
  if (!live() || !hid() || X.ready || view !== X.mv.length || !HQ.phase(cur()) || X.vs === 'net' && !net?.joined) return 0;
  const u = X.vs === 'two' ? cur().turn : X.me; return cur().L[u > 0 ? 0 : 1] ? 0 : u;
}
const plan = () => X.plan ||= [];
function walls() { const u = arr() || X.ready && X.me, i = u > 0 ? 0 : 1; return HQ.show(X.st[view], X.end ? 3 : X.vs === 'two' ? 0 : X.me > 0 ? 1 : 2, u ? {i, l: plan()} : null); }
function planPut(w) {
  const u = arr(), id = (w.v ? 200 : 100) + w.k; if (!w.ok) { prev = w; board(); status(); tick(120, .09); return; }
  plan().push(id); prev = null; tick(210, .1); keep(); render(); return u;
}
function planTap(p) { // dizili duvara dokununca kalkar, boşa dokununca konur
  const on = plan().find(id => { const [x, y, w, h] = Draw.geo.wall(id > 199 ? 1 : 0, id % 100, flipped); return p[0] > x - 6 && p[0] < x + w + 6 && p[1] > y - 6 && p[1] < y + h + 6; });
  if (on) { X.plan = plan().filter(x => x !== on); prev = null; tick(160, .08); keep(); render(); return; }
  const w = wallAt(p, wm); if (w) planPut(w);
}
$('ready').onclick = () => { if (!arr()) return; X.ready = true; prev = null; keep(); render(); next(); };
$('rnd').onclick = () => { const u = arr(); if (!u) return; X.plan = HQ.layout(u > 0 ? 0 : 1, 2); prev = null; tick(210, .1); keep(); render(); };
$('wipe').onclick = () => { if (arr()) { X.plan = []; prev = null; keep(); render(); } };

const reps = () => { const k = E().key(cur()); return X.st.filter(s => E().key(s) === k).length; };

function start() {
  if (cfg.vs === 'net') return invite();
  X = open[game] = table(); flipped = X.me < 0; view = 0; clear(); keep(); render(); next();
  if (innerWidth <= 780) scrollTo({top: 0});
}
function table() { // ayarlardan yeni masa
  const t = cfg.time === 'x' ? [cfg.min, cfg.inc] : cfg.time === '0' ? [0, 0] : cfg.time.split('+').map(Number);
  const me = cfg.side === 'r' ? (Math.random() < .5 ? 1 : -1) : meOf();
  return {g: game, vs: cfg.vs, level: cfg.level, variant: cfg.variant, me: cfg.vs === 'two' ? first(game) : me, an: [], t: t[0] * 60000, inc: t[1] * 1000,
    clk: [t[0] * 60000, t[0] * 60000], opt: setup(), st: [G[game].init(setup())], mv: [], tm: [], end: null, first: first(game), to: game === 'tavla' ? +cfg.to : 1, pts: [0, 0], dice: null, part: []};
}
function clear() { hideEnd(); sel = null; step = []; prev = null; hint = null; cursor = null; $('over').hidden = true; }
function keep() { if (X?.vs === 'net') saveRoom(); else if (X) mem.set('game.' + X.g, {...X, st: undefined}); }
function revive(g) {
  const o = rebuild(mem.get('game.' + g)); if (o) open[g] = o;
}
function rebuild(o) { // kayıtlı hamlelerden konumları yeniden kur
  if (!o) return null;
  try { const g = o.g; o.st = [G[g].init({variant: o.variant, first: o.first, ...o.opt})]; o.part ||= []; for (const m of o.mv) o.st.push(G[g].play(o.st[o.st.length - 1], m)); return Array.isArray(o.clk) ? o : null; } catch { return null; }
}
function next() {
  if (!live()) return;
  if (X.vs === 'net' && (!net?.joined || !human(cur().turn))) { thinking = false; if (X.g === 'tavla') board(); status(); return; } // hamle arkadaşından gelecek
  if (X.g === 'tavla') return tavlaTurn();
  const s = cur(); if (human(s.turn)) {
    thinking = false; if (hid() && HQ.phase(s) && X.ready) { const w = plan(); X.plan = []; X.ready = false; commit({w}); return; }
    if (X.g === 'reversi' && legal()[0] === -1) { thinking = true; const id = job; setTimeout(() => { if (id === job && live() && cur() === s) commit(-1); }, 1500); }
    status(); return;
  }
  thinking = true; status();
  const t0 = Date.now(), i = s.turn > 0 ? 0 : 1, ms = X.t ? Math.max(40, X.clk[i] / 25 + X.inc * .6) : undefined, my = X;
  ask(X.g, s, {level: X.level, history: X.st.slice(0, -1).map(E().key), ply: X.mv.length, ms}, r => {
    const id = job;
    setTimeout(() => { if (X !== my || !live() || id !== job || cur() !== s) return; thinking = false; commit(r.move); }, Math.max(0, (X.t && X.clk[i] < 20000 ? 120 : s.bump ? 1100 : 480) - (Date.now() - t0)));
  });
}
// ---------- tavla turu: zar at, adımları oyna, sırayı geç
const later = (f, ms) => { const id = job, my = X; setTimeout(() => { if (id === job && X === my && live()) f(); }, ms); };
function tavlaTurn() {
  const s = cur(), hum = human(s.turn);
  if (!X.dice) {
    thinking = !hum || cfg.auto; board(); status();
    if (thinking) later(rollDice, hum ? 500 : 650);
    return;
  }
  if (!TV.steps(now(), left()).length) { thinking = true; status(); later(() => commit({d: X.dice, m: X.part}), X.part.length ? 380 : 1500); return; }
  thinking = !hum; if (hum && TV.mine(now())[25]) sel = 25; board(); status();
  if (!hum) { const t0 = Date.now(); X.part = []; ask('tavla', s, {level: X.level, dice: X.dice}, r => later(() => aiSteps(r.move.m), Math.max(0, 750 - (Date.now() - t0)))); }
}
function rollDice() { X.dice = TV.roll(); keep(); sync(); tick(700, .05); setTimeout(() => tick(560, .05), 70); board(); next(); }
function aiSteps(l) { if (!l.length) return next(); doStep(l[0]); if (l.length > 1) later(() => aiSteps(l.slice(1)), 430); else next(); }
function doStep([f, d]) {
  const a = now(), u = a.turn; X.part.push([f, d]); sel = null; hint = null; const b = now(); tick(b.hit ? 210 : 330, b.hit ? .11 : .07); keep(); sync(); render();
  const t = TV.to(f, d), el = [...bd.querySelectorAll(`.pc[data-i="${u}:${t}"]`)].pop();
  if (!el || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const bot = flipped ? -1 : 1, n = TV.mine(b)[t], A = Draw.spot(u, f, TV.mine(a)[f] - 1, TV.mine(a)[f], bot), B = Draw.spot(u, t, n - 1, n, bot), k = t ? .66 : 1;
  (t ? el.parentNode : el).parentNode.append(t ? el.parentNode : el);
  el.animate([{transform: `translate(${(A[0] - B[0]) / k}px,${(A[1] - B[1]) / k}px)`}, {transform: 'none'}], {duration: 260, easing: 'ease-out'});
}
function chains(f) { // seçili pulla gidilebilecek haneler ve oraya götüren adımlar
  const o = new Map(); const go = (s, l, f, p) => { for (const [g, d] of TV.steps(s, l)) if (g === f) { const t = TV.to(f, d), q = [...p, [f, d]]; if (!o.has(t)) o.set(t, q); if (t) go(TV.step(s, f, d), TV.drop(l, d), t, q); } };
  go(now(), left(), f, []); return o;
}
function tapTavla(i) {
  if (sel != null) { const c = chains(sel).get(i); if (c) { thinking = true; const run = l => { doStep(l[0]); if (l.length > 1) later(() => run(l.slice(1)), 280); else { thinking = false; next(); } }; run(c); return; } }
  sel = sel !== i && TV.steps(now(), left()).some(([f]) => f === i) ? i : null; board();
}

function commit(m, dragged) {
  const s = cur(), i = s.turn > 0 ? 0 : 1, cap = E().noisy(m) || m > 99 && X.g === 'quoridor' || X.g === 'reversi';
  X.tm.push([...X.clk]); if (X.t) X.clk[i] += X.inc;
  X.mv.push(m); X.st.push(E().play(s, m)); X.dice = null; X.part = []; view = X.mv.length;
  sel = null; step = []; prev = null; hint = null; wm = 0; stopAI();
  const r = E().result(cur(), reps()); if (r) finish(r);
  if (X.g !== 'tavla' && m !== -1) tick(cur().bump ? 110 : cap ? 210 : 330, cap || cur().bump ? .12 : .07);
  keep(); sync(); render(); if (!dragged) slide(s, m); next(); look();
}
function finish(r) {
  X.end = r; stopAI();
  if (X.g === 'tavla') { X.pts[r.win > 0 ? 0 : 1] += r.pts ||= 1; r.more = Math.max(...X.pts) < X.to; }
  if (X.vs === 'ai' && !r.more) { const k = X.g + X.level, z = mem.get('score', {}); (z[k] ||= [0, 0, 0])[r.win === X.me ? 0 : r.win ? 2 : 1]++; mem.set('score', z); streak(r); }
  record();
  X.seen = false; keep(); sync(); $('over').hidden = true;
  const my = X; setTimeout(() => { if (X === my && X.end) showEnd(); }, 850); // son hamle görülsün, sonra sonuç açılsın
  setTimeout(() => tick(r.win && (!X || X.vs === 'two' || r.win === X.me) ? 520 : 170, .3), 160);
}
// ---------- kayıt: galibiyet serisi ve son 100 maç
function streak(r) { const k = mem.get('streak', {c: 0, b: 0, n: 0}); r.was = k; const c = r.win === X.me ? k.c + 1 : 0; mem.set('streak', {c, b: Math.max(k.b, c), n: k.n + 1}); }
function record() {
  if (X.mv.length < 2) return; let c; try { c = Share.encode(X); Share.decode(c); } catch { return; } // açılamayacak maçı kaydetme
  X.code = c; const H = mem.get('hist', []), e = {c, t: Date.now(), g: X.g, l: X.level, vs: X.vs === 'ai', o: X.vs === 'net' ? 1 : undefined, me: X.me, r: X.end.win}; X.end.id = e.t; mem.set('hist', [e, ...H].slice(0, 100));
}
function grade(c, a) { const H = mem.get('hist', []), e = H.find(h => h.c === c); if (e && String(e.a) !== String(a)) { e.a = a; mem.set('hist', H); } }
// ---------- kim önde
const EV = self.Analysis;
function look() { // açık oyunu arka planda değerlendir (online maçta ancak bitince)
  if (!X || (!cfg.bar || X.vs === 'net' || hid()) && !X.end || !X.mv.length) { EV.stop(); lead(); return; }
  const my = X; EV.watch(X, end => { if (X !== my) return; if (end) { if (X.end) { if (X.code) grade(X.code, EV.short(X)); keep(); } } lead(); });
  lead();
}
function lead() {
  const on = !!X && cfg.bar && (X.vs !== 'net' && !hid() || !!X.end); $('bar').hidden = !on; $('ev').hidden = true;
  const S = X?.end && !EV.left(X) ? EV.sides(X) : null, d = $('endAcc');
  if (d) { const q = S && (X.vs !== 'two' ? [S[X.me > 0 ? 0 : 1].acc] : S.map(x => x.acc)); d.textContent = !S ? '…' : q.map(v => v == null ? '–' : '%' + v).join(' - '); }
  if (!on) return;
  const a = X.an?.[view]; Bar($('bar'), a ? a.p : view ? null : .5, flipped, cfg); if (!a) return;
  const ai = X.vs !== 'two', me = X.me, p = ai ? (me > 0 ? a.p : 1 - a.p) : Math.max(a.p, 1 - a.p);
  let i = view - 1; if (ai && i >= 0 && X.st[i].turn !== me) i--; const m = i >= 0 ? EV.move(X, i) : null;
  $('ev').innerHTML = `<span>${ai ? 'Kazanma ihtimalin' : a.p >= .5 ? 'Beyazın kazanma ihtimali' : 'Siyahın kazanma ihtimali'} %${Math.round(p * 100)}</span>${m && !m.forced ? `<span>${ai ? 'Son hamlen' : 'Son hamle'}: ${m.sign ? m.mark + ', ' : ''}%${Math.round(m.acc)} doğru</span>` : ''}`; $('ev').hidden = false;
}
const review = () => { if (X.code) { X.seen = true; keep(); location.hash = 'mac-' + X.code; } };
// ---------- sonuç penceresi: yalnız kendi düğmeleriyle kapanır
let endAt = 0;
function hideEnd() { $('end').hidden = true; }
function showEnd() {
  const r = X.end, ai = X.vs === 'ai', own = X.vs !== 'two', won = r.win && (!own || r.win === X.me), big = {chess: 6, checkers: 2}[X.g] || 1;
  const n = X.mv.length, z = mem.get('score', {})[X.g + X.level];
  $('end').className = 'end ' + (!r.win ? 'draw' : won ? 'won' : 'lost');
  $('end').innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="endT"><div class="pic">${r.win ? Draw.icon(X.g, r.win * big, col()) : Draw.icon(X.g, big, col()) + Draw.icon(X.g, -big, col())}</div>
  <h2 id="endT">${title(r)}</h2><p>${r.why}</p>
  <dl><div><dt>Hamle</dt><dd>${Math.ceil(n / 2)}</dd></div>${X.to > 1 ? `<div><dt>Beyaz - siyah</dt><dd>${X.pts[0]} - ${X.pts[1]}</dd></div><div><dt>Biter</dt><dd>${X.to} sayı</dd></div>` : ''}${X.code && !hid() ? `<div><dt>${own ? 'Doğruluk' : 'Doğruluk, beyaz - siyah'}</dt><dd id="endAcc">…</dd></div>` : ''}${ai && z && !r.more ? `<div><dt>${LEVEL[X.level]} karşısında</dt><dd>${z[0]} / ${z[1]} / ${z[2]}</dd></div>` : ''}</dl>
  ${ai && z && !r.more ? '<p class="mini">Galibiyet / beraberlik / mağlubiyet</p>' : ''}
  <p class="mini" id="endNet" hidden></p>
  <div class="row"><button type="button" class="go" data-e="again">${r.more ? 'Sonraki el' : 'Tekrar oyna'}</button>${X.code ? '<button type="button" class="line" data-e="review">Maçı incele</button>' : ''}<button type="button" class="line" data-e="ok">Tamam</button></div></div>`;
  $('end').hidden = false; endAt = Date.now(); look(); netLine(); $('end').firstElementChild.tabIndex = -1; $('end').firstElementChild.focus({preventScroll: true});
}
$('end').addEventListener('click', e => {
  const b = e.target.closest('[data-e]'); if (!b || Date.now() - endAt < 450) return; // son hamlenin tıklaması buraya sayılmasın
  hideEnd(); X.seen = true; keep(); if (b.dataset.e === 'again') again(X); else if (b.dataset.e === 'review') review(); else { render(); $('again').focus({preventScroll: true}); }
});
$('end').addEventListener('keydown', e => {
  if (e.key !== 'Tab') return; const l = [...$('end').querySelectorAll('button')], i = l.indexOf(document.activeElement); e.preventDefault(); l[(i + (e.shiftKey ? l.length - 1 : 1)) % l.length].focus();
});
$('again').onclick = () => again(X);
$('showEnd').onclick = showEnd;
$('review1').onclick = review;

function undo() {
  if (X.g === 'tavla' && X.part.length && !X.end && human(cur().turn)) { stopAI(); thinking = false; X.part.pop(); sel = null; keep(); sync(); render(); next(); return; }
  if (!X.mv.length || X.vs === 'net' || hid()) return; stopAI();
  if (X.end && X.g === 'tavla') X.pts[X.end.win > 0 ? 0 : 1] -= X.end.pts;
  if (X.end && X.vs === 'ai' && !X.end.more) { const z = mem.get('score', {}), a = z[X.g + X.level], j = X.end.win === X.me ? 0 : X.end.win ? 2 : 1; if (a?.[j]) { a[j]--; mem.set('score', z); } }
  if (X.end) { if (X.end.was) mem.set('streak', X.end.was); if (X.end.id) mem.set('hist', mem.get('hist', []).filter(h => h.t !== X.end.id)); X.code = null; }
  const skip = () => X.g === 'reversi' && E().moves(cur())[0] === -1;
  do { const m = X.mv.pop(); X.st.pop(); X.clk = X.tm.pop(); X.dice = m.d || null; X.part = []; } while (X.mv.length && (X.vs === 'ai' && cur().turn !== X.me || skip()));
  X.end = null; EV.cut(X); view = X.mv.length; clear(); keep(); render(); next(); look();
}

// Oynanan taşı eski yerinden yenisine kaydır
function slide(s, m) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  if (X.g === 'tavla' || m < 0) return;
  if (STONE[X.g]) {
    const pop = (i, k, delay = 0) => { const el = bd.querySelector(`.pc[data-i="${i}"]`); if (el) { el.style.transformOrigin = '50px 50px'; el.animate(k, {duration: 200, delay, easing: 'ease-out', fill: 'backwards'}); } };
    pop(m, [{transform: 'scale(.6)', opacity: .3}, {transform: 'none', opacity: 1}]);
    if (X.g === 'reversi') for (const i of E().flips(s, m)) pop(i, [{transform: 'scaleX(0)'}, {transform: 'none'}], 40 * Math.max(Math.abs((i >> 3) - (m >> 3)), Math.abs((i & 7) - (m & 7))));
    return;
  }
  const q = X.g === 'quoridor'; if (q && (m > 99 || m.w)) return;
  if (cur().bump) { // duvara tosla, geri dön
    const a = s.p[s.turn > 0 ? 0 : 1], A = Draw.geo.xy(X.g, a, flipped), B = Draw.geo.xy(X.g, m, flipped), L = Math.hypot(B[0] - A[0], B[1] - A[1]) / 34, el = bd.querySelector(`.pc[data-i="${a}"]`);
    el?.animate([{transform: 'none'}, {transform: `translate(${(B[0] - A[0]) / L}px,${(B[1] - A[1]) / L}px)`, offset: .4}, {transform: 'none'}], {duration: 320, easing: 'ease-out'}); return;
  }
  const f = q ? s.p[s.turn > 0 ? 0 : 1] : E().from(m), pts = [f, ...E().path(m)], g = Draw.geo;
  const go = (pts) => {
    const el = $('board').querySelector(`.pc[data-i="${pts[pts.length - 1]}"]`), z = g.xy(X.g, pts[pts.length - 1], flipped), k = q ? .72 : 1; if (!el) return;
    el.parentNode.parentNode.append(el.parentNode);
    el.animate(pts.map(p => { const a = g.xy(X.g, p, flipped); return {transform: `translate(${(a[0] - z[0]) / k}px,${(a[1] - z[1]) / k}px)`}; }), {duration: 170 * (pts.length - 1) + 20, easing: pts.length > 2 ? 'linear' : 'ease-out'});
  };
  go(pts);
  if (X.g === 'chess' && m >> 15 & 2) { const t = pts[1]; go(t > f ? [t + 1, t - 1] : [t - 2, t + 1]); }
}

// ---------- süre
let last = performance.now();
setInterval(() => {
  const now = performance.now(), dt = now - last; last = now;
  if (!live() || !X.t || hid() && X.mv.length < 2 || X.vs === 'net' && !(net?.joined && X.mv.length > 1)) return; // online maçta süre ilk iki hamleden sonra işler
  const i = cur().turn > 0 ? 0 : 1; X.clk[i] -= dt;
  if (X.vs === 'net' && !human(cur().turn) && X.clk[i] <= 0 && X.clk[i] > -6000) return clocks(); // son andaki hamle yolda olabilir
  if (X.clk[i] <= 0) { X.clk[i] = 0; finish({win: -cur().turn, why: 'Süre bitti'}); render(); }
  else clocks();
}, 100);
setInterval(() => { if (live() && X.t) keep(); }, 4000);
const fmt = ms => { if (ms < 10000) return (ms / 1000).toFixed(1).replace('.', ','); const s = Math.ceil(ms / 1000), h = s / 3600 | 0; return (h ? h + ':' + String((s / 60 | 0) % 60).padStart(2, 0) : (s / 60 | 0)) + ':' + String(s % 60).padStart(2, 0); };
function clocks() { document.querySelectorAll('.clock').forEach(c => { const i = +c.dataset.i; c.textContent = fmt(Math.max(0, X.clk[i])); c.classList.toggle('on', live() && (cur().turn > 0 ? 0 : 1) === i); c.classList.toggle('low', live() && X.clk[i] < 20000 && X.clk[i] < X.t); }); }

// ---------- çizim
const sample = {};
function demo() { // ayar ekranındaki örnek tahta
  const k = game + cfg.variant + cfg.hexn; if (sample[k]) return sample[k];
  let s = G[game].init({...setup(), hide: false});
  if (game === 'hex') for (const [r, c] of [[1, 2], [3, 3], [4, 2], [2, 4], [2, 3], [4, 1], [5, 1], [3, 4], [3, 2], [5, 4]]) s = G.hex.play(s, r * s.N + c);
  if (game === 'quoridor') for (const m of [67, 13, 58, 22, 49, 31, 130, 223, 141, 236, 119]) s = G.quoridor.play(s, m);
  if (game === 'reversi') for (let i = 0; i < 22; i++) { const l = G.reversi.moves(s); s = G.reversi.play(s, l[i * 5 % l.length]); }
  if (game === 'gomoku') for (const m of [112, 97, 98, 126, 84, 70, 113, 111, 83, 127, 128, 142, 68, 53, 99]) s = G.gomoku.play(s, m);
  return sample[k] = s;
}
// tavla: yarım kalan turun konumu ve kalan zarlar
const TV = G.tavla, now = () => X.g === 'tavla' ? TV.apply(cur(), X.part) : cur();
const left = () => X.dice ? X.part.reduce((l, [, d]) => TV.drop(l, d), TV.expand(X.dice)) : [];
const fb = () => flipped && !STONE[game];
const legal = () => { const s = cur(); return s._m ||= E().moves(s); };
const canAct = () => live() && !(hid() && HQ.phase(cur())) && (X.vs !== 'net' || !!net?.joined) && view === X.mv.length && human(cur().turn) && !thinking && (X.g !== 'tavla' || !!X.dice);
function targets() {
  if (!canAct()) return [];
  if (X.g === 'tavla') return sel == null ? [] : [...chains(sel).keys()];
  if (X.g === 'reversi') return legal();
  if (X.g === 'gomoku' || X.g === 'hex') return [];
  if (X.g === 'quoridor') return wm ? [] : legal().filter(m => m >= 0 && m < 100);
  if (sel == null) return [];
  const c = cand(); return [...new Set(c.flatMap(m => [E().path(m)[step.length], E().to(m)]))];
}
const cand = () => legal().filter(m => E().from(m) === sel && step.every((q, i) => E().path(m)[i] === q));

function board() {
  const s = X ? X.st[view] : demo(), o = {game, s, flip: X ? fb() : cfg.vs !== 'two' && meOf() < 0 && !STONE[game], col: col(), coords: cfg.coords, cursor};
  o.bot = o.flip ? -1 : 1;
  $('roll').hidden = !(live() && game === 'tavla' && view === X.mv.length && !X.dice && human(cur().turn) && !cfg.auto && (X.vs !== 'net' || !!net?.joined));
  if (X && game === 'tavla') {
    if (view === X.mv.length) {
      o.s = now(); o.hint = hint; o.sel = sel; if (cfg.dots) o.dots = targets();
      if (X.dice) { const l = left(); o.dice = TV.expand(X.dice).map(v => { const i = l.indexOf(v); if (i >= 0) l.splice(i, 1); return [v, i < 0]; }); }
    }
  } else if (X) {
    const m = X.mv[view - 1];
    if (STONE[game]) { if (m >= 0) o.last = [m]; else if (m === -2) o.last = [s.b.findIndex(p => p)]; if (view === X.mv.length) { o.line = X.end?.line; o.ghost = prev?.i; } }
    else if (m != null) { const p = X.st[view - 1]; o.last = s.hid ? s.bump ? [s.bump.w] : m >= 0 ? [p.p[p.turn > 0 ? 0 : 1], m] : [] : game === 'quoridor' ? m > 99 ? [m] : [p.p[p.turn > 0 ? 0 : 1], m] : [E().from(m), ...E().path(m)]; }
    if (s.hid) o.walls = walls();
    if (view === X.mv.length) {
      o.sel = step.length ? step[step.length - 1] : sel; o.hint = hint; if (game === 'quoridor') o.preview = prev;
      if (cfg.dots) o.dots = targets();
    }
    if (game === 'chess' && E().inCheck(s)) o.check = s.turn > 0 ? s.kw : s.kb;
  }
  $('board').setAttribute('viewBox', Draw.geo.view(game).join(' '));
  $('board').innerHTML = Draw.board(o);
}
function player(el, u) {
  const c = u > 0 ? cfg.w : cfg.b, nm = u > 0 ? 'Beyaz' : 'Siyah', ai = X ? X.vs === 'ai' && u !== X.me : cfg.vs === 'ai' && u !== meOf(), vs = X ? X.vs : cfg.vs, mine = u === (X ? X.me : meOf());
  let mid = '';
  const s = X && X.st[view];
  const wl = X && game === 'quoridor' ? s.w[u > 0 ? 0 : 1] - (arr() === u ? plan().length : 0) : 0;
  if (X && game === 'quoridor') mid = `<span class="bars" role="img" aria-label="${wl} ${s.hid && !HQ.phase(s) ? 'gizli duvar' : 'duvar kaldı'}">${Array.from({length: 10}, (_, i) => `<i class="${i < wl ? '' : 'x'}"></i>`).join('')}</span>`;
  else if (X && game === 'reversi') mid = `<small>${G.reversi.count(s)[u > 0 ? 0 : 1]} taş</small>`;
  else if (game === 'hex') mid = `<small>${u > 0 ? 'Soldan sağa' : 'Yukarıdan aşağı'}</small>`;
  else if (game === 'tavla' && X) { const t = view === X.mv.length ? now() : s; mid = `<small>${TV.pips(t, u)} adım${X.to > 1 ? `, ${X.pts[u > 0 ? 0 : 1]} sayı` : ''}</small>`; }
  else if (X && !STONE[game]) {
    const cnt = b => { const a = {}; for (const p of b) if (p * -u > 0) a[Math.abs(p)] = (a[Math.abs(p)] || 0) + 1; return a; };
    const a = cnt(X.st[0].b), z = cnt(s.b); let l = '';
    if (game === 'chess') for (const k of [5, 4, 3, 2, 1]) l += Draw.icon(game, -u * k, col()).repeat(Math.max(0, (a[k] || 0) - (z[k] || 0)));
    else { const n = (a[1] || 0) - (z[1] || 0) - (z[2] || 0); l = n ? Draw.icon(game, -u, col()) + `<small style="margin-left:12px">${n} taş aldı</small>` : ''; }
    mid = `<span class="got">${l}</span>`;
  }
  el.innerHTML = `<span class="chip" style="background:${c}"></span><b>${vs === 'two' ? nm : mine ? 'Sen' : ai ? 'Yapay zekâ' : 'Arkadaşın'}</b>${ai ? `<small>${LEVEL[X ? X.level : cfg.level]}</small>` : ''}${mid}${X?.t ? `<span class="clock" data-i="${u > 0 ? 0 : 1}"></span>` : ''}`;
}
function status() {
  if (!X) return; const u = cur().turn, nm = u > 0 ? 'Beyaz' : 'Siyah';
  let t;
  if (X.end) t = title(X.end);
  else if (X.vs === 'net' && !net?.joined) t = 'Arkadaşın bekleniyor';
  else if (view < X.mv.length) t = `${view}. hamledeki konum`;
  else if (arr()) t = prev && prev.ok === false ? 'Buraya duvar konamaz' : X.vs !== 'two' ? 'Duvarlarını diz' : arr() > 0 ? 'Beyaz duvarlarını dizsin' : 'Siyah duvarlarını dizsin';
  else if (hid() && HQ.phase(cur())) t = X.vs === 'net' ? 'Arkadaşın duvarlarını diziyor' : 'Yapay zekâ duvarlarını diziyor…';
  else if (cur().bump) t = X.vs === 'two' ? u > 0 ? 'Siyah duvara çarptı, sıra beyazda' : 'Beyaz duvara çarptı, sıra siyahta' : u !== X.me ? 'Duvara çarptın, sıra rakipte' : 'Rakip duvara çarptı, sıra sende';
  else if (X.g === 'reversi' && human(u) && legal()[0] === -1) t = 'Hamle yok, sıra geçiyor';
  else if (X.g === 'tavla' && X.dice && !X.part.length && !TV.steps(cur(), left()).length) t = `${X.dice.join('-')}, oynayacak hamle yok`;
  else if (!human(u) && X.vs === 'net') t = 'Sıra arkadaşında';
  else if (X.g === 'tavla' && human(u) && !X.dice) t = X.vs !== 'two' ? 'Zarını at' : `Zar sırası ${u > 0 ? 'beyazda' : 'siyahta'}`;
  else if (thinking && !human(u)) t = X.g === 'tavla' ? 'Yapay zekâ oynuyor…' : 'Yapay zekâ düşünüyor…';
  else if (prev && prev.ok === false) t = 'Buraya duvar konamaz';
  else if (prev && prev.touch) t = 'Koymak için bir daha dokun';
  else {
    t = X.vs !== 'two' ? 'Sıra sende' : `Sıra ${u > 0 ? 'beyazda' : 'siyahta'}`;
    if (X.g === 'chess' && E().inCheck(cur())) t += ', şah çekildi';
    if (X.g === 'tavla' && TV.mine(now())[25]) t += ', önce kırık pulunu sok';
    if (X.g === 'checkers' && legal()[0]?.x.length) t += ', taş alman gerekiyor';
  }
  $('status').textContent = t; netLine();
  $('after').hidden = !X.end; $('review1').hidden = !X.code; if (X.end) $('again').textContent = X.end.more ? 'Sonraki el' : 'Tekrar oyna';
  $('swap').hidden = !(X.g === 'hex' && canAct() && legal().includes(-2));
  $('undo').disabled = hid() || (X.vs === 'net' ? !X.part?.length || !live() || !human(u) : !X.part?.length && (!X.mv.length || X.vs === 'ai' && X.me !== X.st[0].turn && X.mv.length < 2)); $('hint').disabled = !canAct() || X.vs === 'net'; $('resign').disabled = !!X.end;
  document.querySelector('[data-n=first]').disabled = document.querySelector('[data-n=prev]').disabled = !view;
  document.querySelector('[data-n=last]').disabled = document.querySelector('[data-n=next]').disabled = view === X.mv.length;
  const ar = arr(); $('plan').hidden = !ar; if (ar) { const n = plan().length; $('ready').textContent = n === HQ.MAX ? 'Hazır' : `Hazır (${n}/${HQ.MAX})`; $('ready').disabled = !n; $('wipe').disabled = !n; if (!wm && matchMedia('(pointer:coarse)').matches) wm = 1; }
  if (X.g === 'quoridor') { $('wallmode').hidden = hid() && !ar; $('wallmode').classList.toggle('two', !!ar); $('wallmode').firstElementChild.hidden = !!ar; }
  if (ar) document.querySelectorAll('#wallmode button').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.w === wm); b.disabled = false; });
  else if (X.g === 'quoridor') document.querySelectorAll('#wallmode button').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.w === wm); b.disabled = !canAct() || +b.dataset.w > 0 && !cur().w[u > 0 ? 0 : 1]; });
}
const title = (r, o = X) => r.more ? o.vs !== 'two' ? r.win === o.me ? 'Eli kazandın' : 'Eli kaybettin' : r.win > 0 ? 'Eli beyaz aldı' : 'Eli siyah aldı' : !r.win ? 'Berabere' : o.vs !== 'two' ? r.win === o.me ? 'Kazandın' : 'Kaybettin' : r.win > 0 ? 'Beyaz kazandı' : 'Siyah kazandı';

function render() {
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', cfg.d);
  if (page === 'home') return home(); if (page === 'learn') return Teach.draw(); if (page === 'review') return Review.draw(); if (page === 'stats') return Stats.open(); if (page === 'room') return;
  const vb = Draw.geo.view(game); document.body.classList.toggle('wide', vb[2] > vb[3]); root.style.setProperty('--ar', vb[2] / vb[3]); $('flip').hidden = !!STONE[game];
  document.body.classList.toggle('setup', !X);
  root.style.setProperty('--l', cfg.l); root.style.setProperty('--d', cfg.d); root.style.setProperty('--wall', Math.abs(Draw.lum(cfg.wall) - .9) < .12 && !dark() ? cfg.d : cfg.wall);
  document.querySelectorAll('#tabs a').forEach(a => a.dataset.g === game ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const f = X ? flipped : (cfg.vs !== 'two' ? meOf() : first(game)) < 0;
  board(); player($('pTop'), f ? 1 : -1); player($('pBot'), f ? -1 : 1);
  $('setup').hidden = !!X; $('play').hidden = !X;
  if (X) {
    $('wallmode').hidden = game !== 'quoridor'; clocks(); status();
    let h = ''; X.mv.forEach((m, i) => { if (i % 2 === 0) h += `<li>${i / 2 + 1}.</li>`; h += `<li style="padding:2px 0"><button type="button" data-v="${i + 1}" ${view === i + 1 ? 'aria-current="true"' : ''}>${X.nm?.[i] ?? E().name(X.st[i], m)}</button></li>`; });
    $('log').innerHTML = h || '<li class="none">Hamleler burada listelenir.</li>';
    const c = $('log').querySelector('[aria-current]'); if (c) $('log').scrollTop = c.offsetTop - $('log').offsetTop - 90;
  } else $('over').hidden = true;
  lead();
  const z = mem.get('score', {})[game + (X ? X.level : cfg.level)];
  $('score').textContent = z && (X ? X.vs : cfg.vs) === 'ai' ? `${LEVEL[X ? X.level : cfg.level]} seviyesine karşı: ${z[0]} galibiyet, ${z[1]} beraberlik, ${z[2]} mağlubiyet` : '';
  const v = X ? X.variant : cfg.variant;
  $('rulesBody').innerHTML = '<ul>' + RULES[game === 'checkers' ? v : game === 'quoridor' && (X ? hid() : cfg.hide === '1') ? 'hide' : game].map(r => `<li>${r}</li>`).join('') + '</ul>';
}
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;

// ---------- formlar
const radios = (n, list, cls) => `<div class="${cls}">` + list.map(([v, t]) => `<label><input type="radio" name="${n}" id="${n}-${v}" value="${v}" ${String(cfg[n]) === String(v) ? 'checked' : ''}>${t}</label>`).join('') + '</div>';
function form() {
  $('setup').innerHTML = `<h1>${NAMES[game]}</h1>
  ${game === 'checkers' ? `<fieldset><legend>Dama türü</legend>${radios('variant', [['turkish', 'Türk daması'], ['classic', 'Klasik, çapraz']], 'seg')}</fieldset>` : ''}
  ${game === 'quoridor' ? `<fieldset><legend>Oyun türü</legend>${radios('hide', [[0, 'Klasik'], [1, 'Gizli duvarlar']], 'seg')}${cfg.hide === '1' ? '<p class="note">Herkes duvarlarını önceden gizlice dizer. Duvar, piyon çarpınca ortaya çıkar.</p>' : ''}</fieldset>` : ''}
  ${game === 'tavla' ? `<fieldset><legend>Kaç sayıda biter</legend>${radios('to', [[1, '1'], [3, '3'], [5, '5'], [7, '7']], 'seg')}<p class="note">Mars iki sayı yazar.</p></fieldset>` : ''}
  ${game === 'hex' ? `<fieldset><legend>Tahta boyutu</legend>${radios('hexn', [[7, '7 x 7'], [9, '9 x 9'], [11, '11 x 11']], 'seg')}</fieldset><fieldset><legend>İlk taşı devralma</legend>${radios('swap', [[1, 'Var'], [0, 'Yok']], 'seg')}<p class="note">İlk başlayanın avantajını dengeler.</p></fieldset>` : ''}
  <fieldset><legend>Rakip</legend>${radios('vs', [['ai', 'Yapay zekâ'], ['two', 'İki kişi'], ['net', 'Online']], 'seg')}${cfg.vs === 'net' ? `<p class="note">${netOk() ? 'Linki arkadaşına gönderirsin, herkes kendi cihazından oynar.' : 'Online oyun burada çalışmaz, yayındaki sitede oynanır.'}</p>` : ''}</fieldset>
  ${cfg.vs === 'ai' ? `<fieldset><legend>Zorluk</legend>${radios('level', LEVEL.map((l, i) => [i, l]), 'seg')}<p class="note">${(game === 'tavla' ? TNOTE : LNOTE)[cfg.level]}</p></fieldset>` : ''}
  ${cfg.vs !== 'two' ? `<fieldset><legend>Tarafın</legend>${radios('side', [['w', STONE[game] ? 'Siyah, ilk başlar' : 'Beyaz, ilk başlar'], ['b', STONE[game] ? 'Beyaz' : 'Siyah'], ['r', 'Rastgele']], 'seg')}</fieldset>` : ''}
  <fieldset><legend>Süre (kişi başı)</legend>${radios('time', TIMES, 'chips')}
  ${cfg.time === 'x' ? `<div class="custom"><label>Dakika<input id="min" type="number" inputmode="numeric" min="1" max="180" value="${cfg.min}"></label><label>Hamle başına ek saniye<input id="inc" type="number" inputmode="numeric" min="0" max="60" value="${cfg.inc}"></label></div>` : ''}</fieldset>
  <div class="gobar">${cfg.vs === 'net' && !netOk() ? `<a class="go" href="${Share.HOME}#${SLUG[game]}" target="_blank" rel="noopener">Siteyi aç</a>` : `<button class="go" id="start">${cfg.vs === 'net' ? 'Davet linki oluştur' : 'Oyunu başlat'}</button>`}</div>`;
}
function looks() {
  const sw = (n, list, on) => `<div class="sw">` + list.map((x, i) => `<label title="${x[0]}"><input type="radio" name="${n}" id="${n}-${i}" value="${i}" aria-label="${x[0]}" ${on(x) ? 'checked' : ''}><i style="background:${x[1]}"></i><i style="background:${x[2] || x[1]}"></i></label>`).join('') + '</div>';
  const pick = (k, t) => `<label><input type="color" id="c-${k}" data-c="${k}" value="${cfg[k]}">${t}</label>`;
  $('lookBody').innerHTML = `
  <fieldset><legend>Tahta rengi</legend>${sw('bset', BOARDS, x => x[1] === cfg.l && x[2] === cfg.d)}<div class="pick">${pick('l', 'Açık kare')}${pick('d', 'Koyu kare')}</div></fieldset>
  <fieldset><legend>Taş rengi</legend>${sw('pset', PIECES, x => x[1] === cfg.w && x[2] === cfg.b)}<div class="pick">${pick('w', 'Beyaz taraf')}${pick('b', 'Siyah taraf')}</div></fieldset>
  ${game === 'quoridor' ? `<fieldset><legend>Duvar rengi</legend>${sw('wset', WALLS, x => x[1] === cfg.wall)}<div class="pick">${pick('wall', 'Kendi rengin')}</div></fieldset>` : ''}
  <fieldset><legend>Sayfa</legend>${radios('theme', [['auto', 'Cihaza uy'], ['light', 'Açık'], ['dark', 'Koyu']], 'seg')}</fieldset>
  ${[...(game === 'tavla' ? [['auto', 'Zarı kendiliğinden at']] : []), ['dots', 'Gidilebilecek kareleri göster'], ['coords', 'Koordinatları göster'], ['sound', 'Hamle sesi'], ['bar', 'Kim önde çubuğunu göster']].map(([k, t]) => `<label class="tog">${t}<input type="checkbox" id="t-${k}" data-t="${k}" ${cfg[k] ? 'checked' : ''}></label>`).join('')}`;
}
const sysTheme = root.dataset.theme;
function theme() { if (cfg.theme === 'auto') { if (sysTheme) root.dataset.theme = sysTheme; else delete root.dataset.theme; } else root.dataset.theme = cfg.theme; }

$('setup').addEventListener('change', e => {
  const {name: n, value: v, id} = e.target;
  if (id === 'min' || id === 'inc') { const lo = id === 'min' ? 1 : 0, hi = id === 'min' ? 180 : 60; cfg[id] = Math.min(hi, Math.max(lo, Math.round(+v) || lo)); e.target.value = cfg[id]; save(); return; }
  cfg[n] = n === 'level' ? +v : v; save(); form(); $(id)?.focus({preventScroll: true}); render();
});
$('setup').addEventListener('submit', e => { e.preventDefault(); start(); });
$('lookBody').addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.c) cfg[t.dataset.c] = t.value;
  else if (t.dataset.t) { cfg[t.dataset.t] = t.checked; if (t.dataset.t === 'bar') setTimeout(look); if (t.dataset.t === 'auto' && live() && !X.dice && human(cur().turn)) { stopAI(); next(); } }
  else if (t.name === 'bset') [, cfg.l, cfg.d] = BOARDS[t.value];
  else if (t.name === 'pset') [, cfg.w, cfg.b] = PIECES[t.value];
  else if (t.name === 'wset') [, cfg.wall] = WALLS[t.value];
  else if (t.name === 'theme') { cfg.theme = t.value; theme(); }
  save(); if (/set$/.test(t.name)) { const id = t.id; looks(); $(id).focus({preventScroll: true}); }
  render();
});

// ---------- tahtaya dokunma
const pt = e => { const r = $('board').getBoundingClientRect(), [x, y, w, h] = Draw.geo.view(game); return [(e.clientX - r.left) / r.width * w + x, (e.clientY - r.top) / r.height * h + y]; };
function square([x, y]) {
  if (game === 'tavla') { const j = Draw.hitTavla([x, y]); return j < 0 || j % 25 === 0 || cur().turn === (flipped ? -1 : 1) ? j : 25 - j; }
  if (x < 0 || y < 0 || x >= 800 || y >= 800) return -1;
  if (game === 'hex') return Draw.hitHex(cur().N, [x, y]);
  const n = Draw.geo.n(game), z = game === 'quoridor' ? Draw.S : 800 / n; let c = Math.min(n - 1, x / z | 0), r = Math.min(n - 1, y / z | 0);
  if (fb()) { r = n - 1 - r; c = n - 1 - c; } return r * n + c;
}
const wallOk = id => { const u = arr(); return u ? HQ.canAdd(u > 0 ? 0 : 1, plan(), id) : legal().includes(id); };
function wallAt([x, y], mode) { // fare aralıkta mı, hangi duvar
  const {S, C} = Draw, gx = x % S > C, gy = y % S > C;
  let v = mode ? mode === 2 : gx && !gy ? true : gy && !gx ? false : null; if (v === null) return null;
  const mid = C + 9.5, cl = n => Math.max(0, Math.min(7, n));
  let c = cl(Math.round((x - mid) / S)), r = cl(Math.round((y - mid) / S)); 
  if (!mode) { if (v) c = cl(x / S | 0); else r = cl(y / S | 0); }
  const slot = (r, c) => { if (flipped) { r = 7 - r; c = 7 - c; } const k = r * 8 + c; return {v: +v, k, ok: wallOk((v ? 200 : 100) + k)}; };
  const w = slot(r, c); if (w.ok || mode) return w;
  // En yakın yer doluysa imlecin altından geçen öbür yeri dene
  const o = v ? slot(cl(r + (y > r * S + mid ? 1 : -1)), c) : slot(r, cl(c + (x > c * S + mid ? 1 : -1)));
  return o.ok ? o : w;
}
const same = (a, b) => a && b && a.v === b.v && a.k === b.k;
function putWall(w, touch) {
  if (touch && !same(prev, w)) { prev = {...w, touch: true}; board(); status(); return; }
  if (w.ok) commit((w.v ? 200 : 100) + w.k); else { prev = w; board(); status(); tick(120, .09); }
}
function tap(i, dragged, touch) {
  if (i < 0) return false;
  if (X.g === 'tavla') { tapTavla(i); return true; }
  if (STONE[X.g]) {
    if (!legal().includes(i)) { prev = null; board(); return false; }
    if (touch && X.g !== 'reversi' && prev?.i !== i) { prev = {i, touch: true}; board(); status(); return false; }
    commit(i); return true;
  }
  if (X.g === 'quoridor') { if (legal().includes(i)) { commit(i); return true; } return false; }
  const s = cur();
  if (sel != null) {
    const c = cand(), k = step.length, st = c.filter(m => E().path(m)[k] === i), fin = c.filter(m => E().to(m) === i);
    if (X.g === 'chess' && fin.length > 1) { promote(fin); return true; }
    if (st.length === 1) { commit(st[0], dragged); return true; }
    if (st.length > 1) { step.push(i); board(); return true; }
    if (fin.length) { commit(fin[0], dragged); return true; }
  }
  if (s.b[i] * s.turn > 0 && !(sel === i && !step.length)) { sel = i; step = []; }
  else { sel = null; step = []; }
  board(); return false;
}
function promote(ms) {
  $('over').hidden = false; $('over').dataset.k = 'promo';
  $('over').innerHTML = `<div role="dialog" aria-label="Terfi"><p style="margin-top:0">Piyon neye dönüşsün?</p><div class="row">${ms.sort((a, b) => G.chess.promo(b) - G.chess.promo(a)).map(m => `<button type="button" class="promo" data-m="${m}" aria-label="${['', '', 'At', 'Fil', 'Kale', 'Vezir'][G.chess.promo(m)]}">${Draw.icon('chess', G.chess.promo(m) * cur().turn, col())}</button>`).join('')}</div></div>`;
  $('over').querySelector('button').focus();
}
const bd = $('board');
bd.addEventListener('pointerdown', e => {
  if (e.button || !X) return; cursor = null;
  if (view < X.mv.length) { go(X.mv.length); return; }
  if (arr()) return planTap(pt(e));
  if (!canAct()) return; const p = pt(e), i = square(p);
  if (X.g === 'quoridor') {
    const w = !hid() && cur().w[cur().turn > 0 ? 0 : 1] ? wallAt(p, wm) : null;
    if (w && (wm || e.pointerType === 'mouse')) return putWall(w, e.pointerType !== 'mouse');
    prev = null; if (!wm) tap(i); return;
  }
  if (STONE[X.g]) return void tap(i, false, e.pointerType !== 'mouse');
  const s = cur(), tv = X.g === 'tavla';
  if (tv ? !(sel != null && sel !== i && chains(sel).has(i)) && TV.steps(now(), left()).some(([f]) => f === i) : s.b[i] * s.turn > 0 && !step.length) {
    const was = sel === i; sel = i; board();
    drag = {i, p, was, k: tv ? .66 : 1, el: [...bd.querySelectorAll(`.pc[data-i="${tv ? s.turn + ':' + i : i}"]`)].pop(), on: false}; bd.setPointerCapture(e.pointerId);
    drag.el.parentNode.parentNode.append(drag.el.parentNode);
  } else tap(i);
});
bd.addEventListener('pointermove', e => {
  if (!X) return; const p = pt(e);
  if (drag) { const dx = p[0] - drag.p[0], dy = p[1] - drag.p[1]; if (drag.on || Math.hypot(dx, dy) > 12) { drag.on = true; drag.el.style.transform = `translate(${dx / drag.k}px,${dy / drag.k}px)`; } return; }
  if ((X.g === 'gomoku' || X.g === 'hex') && e.pointerType === 'mouse') { const i = canAct() ? square(p) : -1, q = i >= 0 && !cur().b[i] ? i : null; if (q !== (prev?.i ?? null)) { prev = q == null ? null : {i: q}; board(); } }
  if (X.g !== 'quoridor' || e.pointerType !== 'mouse') return;
  const w = arr() || canAct() && !hid() && cur().w[cur().turn > 0 ? 0 : 1] ? wallAt(p, wm) : null;
  if (!same(w, prev)) { prev = w; board(); }
  bd.style.cursor = w || canAct() && legal().includes(square(p)) ? 'pointer' : '';
});
bd.addEventListener('pointerup', e => {
  if (!drag) return; const d = drag, i = square(pt(e)); drag = null;
  if (!canAct()) { board(); return; }
  if (d.on) { if (i !== d.i && i >= 0 && targets().includes(i)) tap(i, true); else board(); }
  else if (d.was) { sel = null; board(); }
});
bd.addEventListener('pointercancel', () => { drag = null; board(); });
bd.addEventListener('pointerleave', () => { if (prev && !prev.touch) { prev = null; board(); } });
bd.addEventListener('blur', () => { if (cursor != null) { cursor = null; if (wm) prev = null; board(); } });
bd.addEventListener('keydown', e => {
  if (X && game === 'tavla' && !$('roll').hidden && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); $('roll').click(); return; }
  const ar = X && arr(); if (ar && !wm) wm = 1;
  if (!X || !canAct() && !ar) return; const n = game === 'hex' ? cur().N : Draw.geo.n(game), d = {ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1}[e.key];
  if (d) {
    e.preventDefault(); e.stopPropagation();
    if (game === 'tavla') { // alttaki oyuncunun gözünden gez
      const me = cur().turn === (flipped ? -1 : 1), J = i => me || i % 25 === 0 ? i : 25 - i; let j = J(cursor ?? sel ?? 6);
      if (cursor != null) j = Math.abs(d) > 1 ? (j % 25 ? 25 - j : j) : j === 25 ? 24 : j === 0 ? 1 : Math.max(0, Math.min(24, j + (j > 12 ? d : -d)));
      cursor = J(j); board(); return;
    }
    if (cursor == null) cursor = sel ?? (game === 'quoridor' ? cur().p[cur().turn > 0 ? 0 : 1] : n === 15 || game === 'hex' ? n * n >> 1 : fb() ? 11 : 52);
    else { const k = fb() ? -d : d, t = cursor + k; if (t >= 0 && t < n * n && (Math.abs(k) > 1 || (t / n | 0) === (cursor / n | 0))) cursor = t; }
    if (game === 'quoridor' && wm) { const k = Math.min(7, cursor / 9 | 0) * 8 + Math.min(7, cursor % 9); prev = {v: wm - 1, k, ok: wallOk(wm * 100 + k)}; status(); }
    board();
  } else if ((e.key === 'Enter' || e.key === ' ') && cursor != null) {
    e.preventDefault(); if (game === 'quoridor' && wm) { if (prev && ar) { const id = (prev.v ? 200 : 100) + prev.k; if (plan().includes(id)) { X.plan = plan().filter(x => x !== id); keep(); render(); } else planPut(prev); } else if (prev) putWall(prev); } else tap(cursor);
  } else if (e.key === 'Escape') { sel = null; step = []; prev = null; board(); }
});

// ---------- düğmeler
function go(v) { view = Math.max(0, Math.min(X.mv.length, v)); sel = null; step = []; prev = null; hint = null; if ($('over').dataset.k === 'promo') $('over').hidden = true; render(); }
document.querySelector('.nav').addEventListener('click', e => { const n = e.target.dataset.n; if (n) go({first: 0, prev: view - 1, next: view + 1, last: 1e9}[n]); });
$('log').addEventListener('click', e => { if (e.target.dataset.v) go(+e.target.dataset.v); });
addEventListener('keydown', e => { if (X && !/INPUT|SUMMARY/.test(document.activeElement.tagName) && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) go(view + (e.key === 'ArrowLeft' ? -1 : 1)); });
$('wallmode').addEventListener('click', e => { if (e.target.dataset.w) { wm = +e.target.dataset.w; prev = null; board(); status(); } });
$('undo').onclick = undo;
$('swap').onclick = () => commit(-2);
$('roll').onclick = () => { rollDice(); bd.focus({preventScroll: true}); };
$('flip').onclick = () => { flipped = !flipped; render(); };
$('resign').onclick = e => {
  const b = e.currentTarget; if (b.dataset.sure) { delete b.dataset.sure; b.textContent = 'Terk et'; view = X.mv.length; finish({win: X.vs !== 'two' ? -X.me : -cur().turn, why: 'Oyun terk edildi'}); render(); }
  else { b.dataset.sure = 1; b.textContent = 'Emin misin?'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Terk et'; }, 2500); }
};
$('hint').onclick = () => {
  if (X.part?.length) { X.part = []; sel = null; board(); } // tavla önerisi turun başından verilir
  sel = null; step = []; board();
  const s = cur(); $('hint').disabled = true; $('status').textContent = 'İpucu aranıyor…';
  ask(X.g, s, {level: X.g === 'tavla' ? 4 : 3, dice: X.dice, history: X.st.slice(0, -1).map(E().key)}, r => { if (!X || cur() !== s) return; hint = X.g === 'tavla' ? r.move.m.flatMap(([f, d]) => [f, TV.to(f, d)]) : X.g === 'quoridor' || STONE[X.g] ? [r.move] : [E().from(r.move), E().to(r.move)]; board(); status(); $('status').textContent = 'Öneri: ' + E().name(s, r.move).replace(' ✕', ''); }); // çarpacağını söyleme
};
$('fresh').onclick = () => {
  if (X?.vs === 'net') { const g = X.g; X = null; hangUp(); mem.set('room', null); location.hash = SLUG[g]; return; }
  stopAI(); EV.stop(); mem.set('game.' + game, null); open[game] = X = null; clear(); form(); render(); };
$('over').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (b?.dataset.m) { $('over').hidden = true; commit(+b.dataset.m); }
  else if (e.target === $('over')) { $('over').hidden = true; board(); } // terfiden vazgeç
});
function again(o) { // aynı ayarlarla
  if (o.vs === 'net') return rematch();
  const more = o.end?.more, f = more ? o.end.win : first(game); // tavlada sonraki ele eli alan başlar
  X = open[game] = {...o, plan: [], ready: false, first: f, an: [], code: null, clk: [o.t, o.t], st: [G[game].init({variant: o.variant, ...o.opt, first: f})], mv: [], tm: [], end: null, dice: null, part: [], pts: more ? o.pts : [0, 0]}; view = 0; clear(); keep(); render(); next();
}

// ---------- tam ekran
let lookWas = false;
function setFull(on) {
  if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (document.body.classList.contains('full') === on) return;
  document.body.classList.toggle('full', on); $('unfull').hidden = !on;
  if (on) { lookWas = $('look').open; $('look').open = false; } else $('look').open = lookWas;
  $(on ? 'unfull' : 'full').focus({preventScroll: true}); scrollTo({top: 0});
}
$('full').onclick = () => {
  setFull(true);
  // Tarayıcı gerçek tam ekrana izin vermezse düzen yine pencereyi doldurur
  try { root.requestFullscreen?.()?.catch(() => {}); } catch {}
};
$('unfull').onclick = () => { setFull(false); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); };
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) setFull(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !document.fullscreenElement && sel == null && !prev) setFull(false); }, true);

// ---------- oyun seçimi
const SLUG = Object.fromEntries(Object.entries(HASH).map(([h, g]) => [g, h])), LES = Object.fromEntries(Object.entries(HASH).map(([h, g]) => [h + '-ders', g]));
const Teach = self.LearnUI({cfg, save, col, names: NAMES, slug: SLUG, busy: g => open[g] && !open[g].end && open[g].mv.length > 0,
  play(g, b, it) { // dersteki ya da maçtaki konumdan yapay zekâya karşı devam
    const st = b.st.slice(0, b.at + 1), mv = b.mv.slice(0, b.at), s = st[st.length - 1];
    open[g] = {g, vs: 'ai', level: cfg.level, variant: it.v || 'turkish', me: s.turn, t: 0, inc: 0, clk: [0, 0], opt: {n: 11, swap: false}, st, mv, tm: mv.map(() => [0, 0]), end: null, first: st[0].turn, to: 1, pts: [0, 0], dice: null, part: []};
    mem.set('game.' + g, {...open[g], st: undefined}); location.hash = SLUG[g];
  }});
function home() {
  root.style.setProperty('--l', cfg.l); root.style.setProperty('--d', cfg.d);
  const was = game; $('cards').innerHTML = Object.entries(HASH).map(([h, g]) => {
    game = g; const o = open[g], on = o && !o.end && o.mv.length, s = on ? o.st[o.st.length - 1] : demo(), v = Draw.geo.view(g);
    return `<a href="#${h}"><svg viewBox="${v.join(' ')}" aria-hidden="true">${Draw.board({game: g, s, bot: 1, col: col()})}</svg><b>${NAMES[g]}</b><span>${on ? 'Devam eden oyunun var' : LINE[g]}</span></a>`;
  }).join(''); game = was;
  document.querySelectorAll('#tabs a').forEach(a => a.removeAttribute('aria-current'));
  const r = mem.get('room', null), on = r?.x && !r.x.end; $('odam').hidden = !on; if (on) { $('odam').href = '#oda-' + r.code; $('odamG').textContent = NAMES[r.x.g]; }
}
const Review = self.ReviewUI({cfg, col, names: NAMES, slug: SLUG, levels: LEVEL, title: r => title(r, {vs: 'two'}), busy: g => open[g] && !open[g].end && open[g].mv.length > 0,
  known: c => Object.values(open).find(o => o?.code === c && o.end)?.an, saved: grade,
  play(t, at) { // incelenen maçın bu konumundan yapay zekâya karşı devam
    const st = t.st.slice(0, at + 1), mv = t.mv.slice(0, at);
    open[t.g] = {g: t.g, vs: 'ai', level: cfg.level, variant: t.variant, me: st[at].turn, t: 0, inc: 0, clk: [0, 0], opt: t.opt, st, mv, an: t.an.slice(0, at), tm: mv.map(() => [0, 0]), end: null, first: t.first, to: 1, pts: [0, 0], dice: null, part: []};
    EV.stop(); mem.set('game.' + t.g, {...open[t.g], st: undefined}); location.hash = SLUG[t.g];
  }});
const Stats = self.StatsUI({mem, col, names: NAMES, slug: SLUG, levels: LEVEL, clear() { mem.set('score', {}); mem.set('streak', {c: 0, b: 0, n: 0}); mem.set('hist', []); }});
let page = 'home';
function turnTo(p) {
  page = p; for (const [p, id] of [['home', 'home'], ['learn', 'learn'], ['review', 'review'], ['stats', 'stats'], ['room', 'room'], ['game', 'main']]) { document.body.classList.toggle(p, p === page); $(id).hidden = p !== page; }
}
function route() {
  stopAI(); keep(); EV.stop(); hangUp(); const k = location.hash.slice(1), h = HASH[k], les = LES[k], mac = k.startsWith('mac-');
  turnTo(h ? 'game' : les ? 'learn' : mac ? 'review' : k === 'istatistik' ? 'stats' : k.startsWith('oda-') ? 'room' : 'home');
  if (page !== 'review') Review.close();
  const tab = g => document.querySelectorAll('#tabs a').forEach(a => a.dataset.g === g ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (!h) {
    X = null; clear(); setFull(false); scrollTo(0, 0);
    if (les) { Teach.open(les); tab(les); } else if (mac) { Review.open(k.slice(4)); tab(); } else if (page === 'stats') { Stats.open(); tab(); } else if (page === 'room') { tab(); enter(k.slice(4)); } else home();
    return;
  }
  game = h; X = open[game] || null; sit();
}
function sit() { // açık masayı ekrana getir
  wm = 0; clear();
  if (X) { view = X.mv.length; flipped = X.me < 0; }
  $('learnLink').href = '#' + SLUG[game] + '-ders';
  form(); looks(); render(); next(); look();
  if (X?.end && !X.seen) showEnd();
}
// ---------- online: iki taraf da bütün maçı tutar, uzun olan geçerlidir. Bağlantı kopsa da oyun kaybolmaz.
let net = null, out = 0, beatT = 0, hidAt = 0; // net: {code, role: 0 kuran 1 katılan, id, r: kaçıncı maç, joined, p0: maç başındaki sayılar, want, op: tekrar istekleri, seen}
const netOk = () => /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname) && Online.ready();
const roomLink = () => Share.base() + '#oda-' + net.code;
function seat(code, role) { const l = mem.get('seats', []).filter(x => x.c !== code); mem.set('seats', [{c: code, s: role, i: net.id}, ...l].slice(0, 20)); }
function saveRoom() { if (net && net.role != null) mem.set('room', {code: net.code, role: net.role, id: net.id, r: net.r, joined: net.joined, p0: net.p0, want: net.want, at: Date.now(), x: {...X, st: undefined}}); }
function invite() {
  if (!netOk()) return;
  X = table(); net = {code: Online.code(), role: 0, id: Online.code(), r: 1, joined: false, p0: [0, 0], want: 0, op: 0, seen: 0};
  seat(net.code, 0); saveRoom(); const c = net.code; X = net = null; location.hash = 'oda-' + c;
}
function enter(code) {
  if (!Online.valid(code)) return roomPage('Bu link açılamadı', 'Eksik kopyalanmış olabilir. Linki gönderenden yeniden iste.');
  if (!netOk()) return roomPage('Online oyun burada açılamıyor', 'Yayındaki siteyi güncel bir tarayıcıda aç.', `<a class="go" href="${Share.HOME}#oda-${code}" target="_blank" rel="noopener">Siteyi aç</a>`);
  const o = mem.get('room', null), s = mem.get('seats', []).find(x => x.c === code), x = o?.code === code ? rebuild(o.x) : null;
  net = {code, role: s ? s.s : null, id: s ? s.i : Online.code(), r: 0, joined: false, p0: [0, 0], want: 0, op: 0, seen: 0, docs: []};
  if (x) {
    Object.assign(net, {r: o.r, joined: o.joined, p0: o.p0, want: o.want}); X = x; game = X.g;
    if (live() && X.t && net.joined && X.mv.length > 1) { const i = cur().turn > 0 ? 0 : 1, c = X.clk[i] - (Date.now() - o.at); X.clk[i] = human(cur().turn) ? c : Math.max(6000, c); }
    turnTo('game'); sit();
  } else roomPage('Odaya bağlanılıyor…', 'Oyun birazdan açılır.');
  const my = net; net.room = Online.room(code, (k, a, b) => { if (net !== my) return; if (k === 'net') plugged(); else if (k === 'beat') onBeat(a, b); else onDoc(a, b); }, TEST || undefined);
  clearInterval(beatT); beatT = setInterval(() => { beat(); netLine(); }, 8000);
  setTimeout(() => { if (net === my && !X && !my.full) roomPage(my.room.up ? 'Arkadaşın şu an bağlı değil' : 'Bağlantı kurulamadı', my.room.up ? 'Bu sayfayı açık tut. O siteyi açınca oyun başlar.' : 'İnternetini kontrol et. Bağlantı gelince kendiliğinden devam eder.'); }, 12000);
}
const TEST = location.hostname === 'localhost' ? mem.get('sunucu', null) : null; // yalnız yerel sınamalar için
function hangUp() { clearInterval(beatT); clearTimeout(out); if (net?.room) { const r = net.room; if (net.role != null) { if (X?.vs === 'net') r.doc(net.role, doc()); r.beat({s: net.role, off: 1}); } setTimeout(() => r.close(), 400); } net = null; document.body.classList.remove('waiting'); }
function roomPage(h, p, more = '') { turnTo('room'); $('room').innerHTML = `<h1>${h}</h1><p>${p}</p><div class="row">${more}<a class="line" href="#oyunlar">Bütün oyunlar</a></div>`; }
const doc = () => ({i: net.id, r: net.r, c: Share.encode({...X, vs: 'two', level: 0, me: net.role ? -X.me : X.me}), t: X.t, n: X.inc, o: X.to, p: net.p0, k: X.clk.map(Math.round), d: X.dice, q: X.part, w: net.want});
function sync() { if (X?.vs !== 'net' || !net?.room) return; clearTimeout(out); const my = net; out = setTimeout(() => { if (net === my && X?.vs === 'net') net.room.doc(net.role, doc()); }, 40); }
function beat(hi) { net?.room?.beat({s: net.role ?? 2, r: net.r, n: X ? X.mv.length : 0, e: X?.end ? 1 : 0, hi: hi ? 1 : 0}); }
function plugged() { if (net.room.up) { beat(true); sync(); } netLine(); }
function onBeat(s, o) {
  if (s === net.role) return; if (s === 0 || s === 1) net.seen = o.off ? 0 : Date.now();
  if (o.hi) { beat(); sync(); } else if (X && !o.off && (o.r < net.r || o.r === net.r && (o.n < X.mv.length || !o.e && X.end))) sync();
  netLine();
}
function onDoc(s, d) {
  let y; try { y = Share.decode(d.c); } catch { return; } if (!(d.r > 0) || !Array.isArray(d.p) || !Array.isArray(d.k)) return;
  if (net.role == null || !X) { net.docs[s] = {d, y}; clearTimeout(net.jt); net.jt = setTimeout(join, 900, net); return; }
  let hello = false; if (s !== net.role) { net.op = d.w || 0; if (!net.joined) net.joined = hello = true; }
  if (d.r > net.r) return adopt(d, y); if (d.r < net.r) return sync();
  const n = Math.min(X.mv.length, y.mv.length), K = E().key;
  if (y.g !== X.g || K(y.st[n]) !== K(X.st[n])) { if (net.role && !s) adopt(d, y); else sync(); return; } // uyuşmazsa odayı kuranınki geçerli
  const more = y.mv.slice(X.mv.length), i = X.me > 0 ? 1 : 0, done = X.end;
  for (const m of more) if (!X.end) commit(m);
  if (more.length && s !== net.role && X.t) { X.clk[i] = clean(d.k)[i]; clocks(); }
  if (!X.end && y.end) { finish({win: y.end.win, why: y.end.why}); render(); }
  if (y.mv.length < X.mv.length) sync();
  if (X.g === 'tavla' && !X.end && !more.length && y.mv.length === X.mv.length && s !== net.role && !human(cur().turn)) watchDice(d);
  if (hello) { tick(620, .12); render(); next(); sync(); }
  if (done) deal(); keep(); netLine();
}
const clean = k => [0, 1].map(i => Math.max(0, Math.min(108e5, +k[i] || 0)));
function watchDice(d) { // arkadaşının zarını ve yarım turunu canlı göster
  if (!Array.isArray(d.d) || d.d.length !== 2 || !d.d.every(x => x > 0 && x < 7 && x % 1 === 0)) return; const q = Array.isArray(d.q) ? d.q : [];
  if (!X.dice) { X.dice = d.d; tick(700, .05); setTimeout(() => tick(560, .05), 70); }
  if (q.length < X.part.length) X.part = []; board(); status();
  for (const [f, z] of q.slice(X.part.length)) { if (!TV.steps(now(), left()).some(y => y[0] === f && y[1] === z)) break; doStep([f, z]); }
}
function join(my) { // odaya ilk giriş: boş koltuğa otur
  if (net !== my || X) return; const [a, b] = net.docs; if (!a && net.role == null) return;
  if (net.role == null) {
    if (b && b.d.i !== net.id) { net.full = true; const u = a.y.me; roomPage('Bu odada iki oyuncu var', 'Sen bunlardan biriysen kaldığın yerden devam edebilirsin.', [1, -1].map(c => `<button type="button" class="line" data-seat="${c === u ? 0 : 1}">${c > 0 ? 'Beyaz olarak devam et' : 'Siyah olarak devam et'}</button>`).join('')); return; }
    net.role = 1;
  }
  const best = [a, b].filter(Boolean).sort((p, q) => q.d.r - p.d.r || q.y.mv.length - p.y.mv.length || !!q.y.end - !!p.y.end)[0]; if (b || net.role === 1) net.joined = true;
  seat(net.code, net.role); adopt(best.d, best.y);
}
$('room').addEventListener('click', e => { const b = e.target.closest('[data-seat]'); if (b && net) { net.role = +b.dataset.seat; net.full = false; join(net); } });
function adopt(d, y) { // gönderilen maçı masaya kur
  const num = (v, a, b) => Math.max(a, Math.min(b, +v || 0)); stopAI(); EV.stop(); game = y.g;
  X = {g: y.g, vs: 'net', level: 0, variant: y.variant, me: net.role ? -y.me : y.me, an: [], t: num(d.t, 0, 108e5), inc: num(d.n, 0, 6e4), clk: clean(d.k), opt: y.opt, st: y.st, mv: y.mv, tm: y.mv.map(() => [0, 0]), end: null, first: y.first, to: num(d.o, 1, 7), pts: d.p.slice(0, 2).map(v => num(v, 0, 20)), dice: null, part: []};
  net.r = d.r; net.p0 = [...X.pts]; net.want = 0; if (page !== 'game') turnTo('game');
  if (y.end) finish({...y.end}); tick(620, .12); sit(); sync(); beat(); if (innerWidth <= 780) scrollTo({top: 0});
}
function rematch() { net.want = net.r + 1; deal(); keep(); sync(); render(); }
function deal() { // iki taraf da isteyince odayı kuran yeni maçı açar, renkler değişir
  if (net.role || !X.end || net.want !== net.r + 1 || net.op !== net.r + 1) return;
  const more = X.end.more, f = more ? X.end.win : first(X.g), me = more ? X.me : -X.me;
  X = {...X, plan: [], ready: false, me, first: f, an: [], code: null, clk: [X.t, X.t], st: [G[X.g].init({variant: X.variant, ...X.opt, first: f})], mv: [], tm: [], end: null, dice: null, part: [], pts: more ? [...X.pts] : [0, 0]};
  net.r++; net.p0 = [...X.pts]; net.want = 0; keep(); tick(620, .12); sit(); sync();
}
function netLine() { // bağlantı ve tekrar oynama bilgisi
  const on = X?.vs === 'net' && !!net, wait = on && !net.joined, el = $('net'); document.body.classList.toggle('waiting', wait); $('invite').hidden = !wait; if (wait) $('roomUrl').value = roomLink();
  const ask = on && X.end && net.want > net.r, back = on && X.end && net.op > net.r; $('again').disabled = !!ask;
  let t = !on ? '' : !net.room?.up ? net.room ? 'Bağlanılıyor…' : '' : ask ? 'Arkadaşının kabul etmesi bekleniyor' : back ? 'Arkadaşın tekrar oynamak istiyor' : !wait && Date.now() - net.seen > 22000 ? 'Arkadaşın şu an bağlı değil. Dönünce oyun kaldığı yerden devam eder.' : '';
  el.textContent = t; el.hidden = !t; const d = $('endNet'); if (d) { d.textContent = back ? t : ''; d.hidden = !back; }
  document.title = (on && document.hidden && live() && net.joined && cur().turn === X.me ? '● ' + I18N.t('Sıra sende') + ' - ' : '') + 'BoardChef';
}
$('sendLink').onclick = async e => {
  const b = e.currentTarget, url = roomLink(), say = t => { b.textContent = t; setTimeout(() => { b.textContent = 'Daveti gönder'; }, 2500); };
  if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({title: 'BoardChef', text: I18N.t('Benimle oynar mısın?'), url}); return; } catch (x) { if (x.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); say('Link kopyalandı'); } catch { $('roomUrl').focus(); $('roomUrl').select(); say('Link kopyalanamadı, aşağıdan seç'); }
};
document.addEventListener('visibilitychange', () => { if (document.hidden) { hidAt = Date.now(); keep(); } else if (net?.room && Date.now() - hidAt > 5000) net.room.again(); netLine(); }); // telefonda arka planda bağlantı ölür
addEventListener('online', () => net?.room?.again());
addEventListener('pagehide', () => { keep(); if (net?.room && net.role != null) net.room.beat({s: net.role, off: 1}); });
addEventListener('hashchange', route);
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => render());
for (const g in G) revive(g);
// ---------- dil
function lang() { const en = cfg.lang === 'en'; $('lang').innerHTML = `<b>${en ? 'TR' : 'EN'}</b>`; $('lang').setAttribute('aria-label', en ? 'Türkçeye geç' : 'İngilizceye geç'); $('lang').title = en ? 'Türkçe' : 'English'; I18N.set(cfg.lang, RULES); }
$('lang').onclick = () => { cfg.lang = cfg.lang === 'en' ? 'tr' : 'en'; save(); lang(); if (page === 'stats') Stats.open(); };
// ---------- telefona yükleme: yalnız yayındaki sitede (önizlemelerde hizmet çalışanı çalışmaz)
let inst = null; const site = /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname), ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1;
const standalone = () => navigator.standalone || matchMedia('(display-mode:standalone)').matches;
const offer = () => { $('inst').hidden = !site || standalone() || !inst && !ios; $('instGo').hidden = !inst; $('instNo').hidden = !!inst; $('instOk').hidden = !inst; };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e; offer(); });
addEventListener('appinstalled', () => { inst = null; $('inst').hidden = true; });
$('instGo').onclick = async () => { const p = inst; inst = null; try { await p.prompt(); await p.userChoice; } catch {} offer(); };
offer(); if (site && 'serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

lang(); theme(); $('look').open = innerWidth > 780; route();
}
