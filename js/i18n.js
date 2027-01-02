// Dil desteği. Kaynak dil Türkçe: İngilizce seçiliyken ekrana basılan her metin bu sözlükten çevrilir.
self.I18N = (() => {
  const D = {
    // genel
    'Satranç': 'Chess', 'Dama': 'Checkers', 'Tavla': 'Backgammon', 'Tam ekran': 'Full screen', 'Tam ekrandan çık': 'Exit full screen', 'Oyunlar': 'Games', 'Bugün ne oynuyoruz?': 'What are we playing today?',
    'BoardChef, bütün oyunlar': 'BoardChef, all games', 'Oyun tahtası': 'Game board', 'Tahta. Ok tuşlarıyla gez, Enter ile seç.': 'Board. Move with the arrow keys, select with Enter.',
    'Şahı mat et': 'Checkmate the king', 'Türk daması ve klasik dama': 'Turkish and classic rules', 'Zar at, pullarını topla': 'Roll the dice, bear off', 'Yolunu aç, duvar ör': 'Find a path, build walls', 'Araya al, rengini çevir': 'Trap discs and flip them', 'Beş taşı yan yana diz': 'Five stones in a row', 'İki kenarını birleştir': 'Connect your two edges', 'Devam eden oyunun var': 'Game in progress',
    'Acemi': 'Beginner', 'Kolay': 'Easy', 'Orta': 'Medium', 'Zor': 'Hard', 'Usta': 'Master',
    'Sık hata yapar, kuralları öğrenmek için.': 'Makes many mistakes, good for learning the rules.', 'Basit tuzakları görür, arada açık verir.': 'Sees simple traps, slips up now and then.', 'Birkaç hamle ileriyi hesaplar.': 'Looks a few moves ahead.', 'Hata affetmez.': 'Punishes mistakes.', 'Hamle başına üç saniyeye kadar düşünür, tam güç.': 'Thinks up to three seconds per move, full strength.',
    'Pullarını sık sık açıkta bırakır.': 'Often leaves blots.', 'Bazen iyi hamleyi kaçırır.': 'Sometimes misses the good move.', 'Çoğu turda sağlam oynar.': 'Plays soundly most of the time.', 'Her turda bulduğu en iyi hamleyi oynar.': 'Always plays the best move it finds.', 'Senin atabileceğin bütün zarları da hesaba katar.': 'Also considers every roll you could get next.',
    'Süresiz': 'No clock', '1 dk': '1 min', '3 dk + 2 sn': '3 min + 2 s', '5 dk': '5 min', '10 dk': '10 min', '15 dk + 10 sn': '15 min + 10 s', '30 dk': '30 min', 'Özel': 'Custom',
    // renkler
    'Petrol': 'Teal', 'Ceviz': 'Walnut', 'Grafit': 'Graphite', 'Lacivert': 'Navy', 'Mürdüm': 'Plum', 'Kiremit': 'Brick', 'Beyaz ve siyah': 'White and black', 'Fildişi ve bordo': 'Ivory and burgundy', 'Beyaz ve kırmızı': 'White and red', 'Sarı ve lacivert': 'Yellow and navy', 'Pembe ve mor': 'Pink and purple', 'Nane ve kömür': 'Mint and charcoal', 'Krem': 'Cream', 'Turuncu': 'Orange', 'Pembe': 'Pink', 'Camgöbeği': 'Cyan',
    'Renkler ve görünüm': 'Colours and display', 'Tahta rengi': 'Board colour', 'Açık kare': 'Light squares', 'Koyu kare': 'Dark squares', 'Taş rengi': 'Piece colour', 'Beyaz taraf': 'White side', 'Siyah taraf': 'Black side', 'Duvar rengi': 'Wall colour', 'Kendi rengin': 'Your own colour', 'Sayfa': 'Page', 'Cihaza uy': 'Match device', 'Açık': 'Light', 'Koyu': 'Dark',
    'Zarı kendiliğinden at': 'Roll automatically', 'Gidilebilecek kareleri göster': 'Show possible moves', 'Koordinatları göster': 'Show coordinates', 'Hamle sesi': 'Move sounds', 'Kim önde çubuğunu göster': 'Show the advantage bar',
    // kurulum
    'Dama türü': 'Rules', 'Türk daması': 'Turkish', 'Klasik, çapraz': 'Classic, diagonal', 'Klasik': 'Classic', 'Kaç sayıda biter': 'Match length', 'Mars iki sayı yazar.': 'A gammon scores two points.', 'Tahta boyutu': 'Board size', 'İlk taşı devralma': 'Swap rule', 'Var': 'On', 'Yok': 'Off', 'İlk başlayanın avantajını dengeler.': 'Balances the first-move advantage.',
    'Rakip': 'Opponent', 'Yapay zekâ': 'Computer', 'İki kişi': 'Two players', 'Zorluk': 'Difficulty', 'Tarafın': 'Your side', 'Siyah, ilk başlar': 'Black, moves first', 'Beyaz, ilk başlar': 'White, moves first', 'Beyaz': 'White', 'Siyah': 'Black', 'Rastgele': 'Random', 'Süre (kişi başı)': 'Time (per player)', 'Dakika': 'Minutes', 'Hamle başına ek saniye': 'Extra seconds per move', 'Oyunu başlat': 'Start game',
    // oyun
    'Sen': 'You', 'Tekrar oyna': 'Play again', 'Sonraki el': 'Next game', 'Sonucu göster': 'Show result', 'Quoridor hamle türü': 'Quoridor move type', 'Piyon': 'Pawn', 'Yatay duvar': 'Horizontal', 'Dikey duvar': 'Vertical', 'Rakibin taşını devral': 'Take over the first stone', 'Hamleler': 'Moves', 'Hamleler arasında gez': 'Browse moves', 'Başa git': 'Go to start', 'Önceki hamle': 'Previous move', 'Sonraki hamle': 'Next move', 'Son hamleye git': 'Go to last move', 'Sona git': 'Go to end',
    'Geri al': 'Undo', 'İpucu': 'Hint', 'Çevir': 'Flip', 'Terk et': 'Resign', 'Emin misin?': 'Are you sure?', 'Yeni oyun ayarla': 'Set up a new game', 'Daha iyi nasıl oynarsın?': 'How to play better', 'Açılışlar, taktikler ve final maçları': 'Openings, tactics and championship games', 'Kurallar': 'Rules', 'Zar at': 'Roll', 'Hamleler burada listelenir.': 'Moves will be listed here.',
    'Terfi': 'Promotion', 'Piyon neye dönüşsün?': 'Promote the pawn to?', 'At': 'Knight', 'Fil': 'Bishop', 'Kale': 'Rook', 'Vezir': 'Queen', 'Soldan sağa': 'Left to right', 'Yukarıdan aşağı': 'Top to bottom',
    'Hamle yok, sıra geçiyor': 'No moves, passing the turn', 'Zarını at': 'Roll the dice', 'Zar sırası beyazda': 'White to roll', 'Zar sırası siyahta': 'Black to roll', 'Yapay zekâ oynuyor…': 'The computer is playing…', 'Yapay zekâ düşünüyor…': 'The computer is thinking…', 'Buraya duvar konamaz': 'A wall cannot go here', 'Koymak için bir daha dokun': 'Tap again to place it', 'Sıra sende': 'Your turn', 'Sıra beyazda': 'White to move', 'Sıra siyahta': 'Black to move', 'şah çekildi': 'you are in check', 'önce kırık pulunu sok': 'enter your checker from the bar first', 'taş alman gerekiyor': 'you have to capture', 'İpucu aranıyor…': 'Looking for a hint…', 'oynayacak hamle yok': 'no legal move',
    'Eli kazandın': 'You won this game', 'Eli kaybettin': 'You lost this game', 'Eli beyaz aldı': 'White won this game', 'Eli siyah aldı': 'Black won this game', 'Berabere': 'Draw', 'Kazandın': 'You won', 'Kaybettin': 'You lost', 'Beyaz kazandı': 'White won', 'Siyah kazandı': 'Black won', 'Oyun terk edildi': 'Resignation', 'Süre bitti': 'Out of time',
    'Hamle': 'Moves', 'Beyaz - siyah': 'White - black', 'Biter': 'Plays to', 'Galibiyet / beraberlik / mağlubiyet': 'Wins / draws / losses', 'Tamam': 'OK', 'Maçı incele': 'Review game', 'Doğruluk': 'Accuracy', 'Doğruluk, beyaz - siyah': 'Accuracy, white - black',
    // bitiş nedenleri
    'Şah mat': 'Checkmate', 'Pat': 'Stalemate', 'Aynı konum üç kez tekrarlandı': 'Threefold repetition', '50 hamle kuralı': 'Fifty-move rule', 'Mat edecek taş kalmadı': 'Insufficient material', 'Bütün taşlar alındı': 'All pieces captured', 'Oynayacak hamle kalmadı': 'No legal moves left', '40 hamledir taş alınmadı': 'No capture for 40 moves', 'Karşı kenara ulaşıldı': 'Reached the far side', 'Beş taş dizildi': 'Five in a row', 'Tahta doldu': 'The board is full', 'İki kenar birleşti': 'The two edges are connected', 'Mars! Kaybeden hiç pul toplayamadı': 'Gammon! The loser did not bear off a single checker', 'Bütün pullar toplandı': 'All checkers borne off',
    // dersler
    'Önemli olanlar': 'What matters', 'Açılışlar': 'Openings', 'Taktikler': 'Tactics', 'Final maçları': 'Championship games', 'Oyuna dön': 'Back to game', 'Ders tahtası': 'Lesson board', 'Oynat': 'Play', 'Durdur': 'Pause', 'En iyi oyuncular': 'Best players', 'Maçlar': 'Games', 'Bu konumdan yapay zekâya karşı oyna': 'Play the computer from this position', 'Yarım kalan oyunun silinecek, emin misin?': 'Your unfinished game will be deleted. Are you sure?', 'Kazandı': 'Won', 'Sırada': 'To move', 'Başlangıç': 'Start', 'Oynat düğmesine bas ya da oklarla ilerle.': 'Press Play or step through with the arrows.',
    'BoardChef Usta': 'BoardChef Master', 'BoardChef Orta': 'BoardChef Medium',
    // inceleme
    'Maç incelemesi': 'Game review', 'Yeni maç': 'New game', 'Maç tahtası': 'Game board', 'Kim önde?': 'Who is ahead?', 'Kazanma ihtimali grafiği': 'Winning chances graph', 'Hamlelerin değerlendirmesi': 'Move ratings', 'En iyi': 'Best', 'İyi': 'Good', 'Kusur': 'Inaccuracy', 'Hata': 'Mistake', 'Büyük hata': 'Blunder', 'Zorunlu': 'Forced', 'Maçı paylaş': 'Share game', 'Link kopyalandı': 'Link copied', 'Linki kopyala': 'Copy link', 'Link kopyalanamadı, aşağıdan seç': 'Could not copy, select it below', 'Maç linki': 'Game link', 'Bu link açılamadı': 'This link could not be opened', 'Eksik kopyalanmış olabilir. Linki gönderenden yeniden iste.': 'It may have been copied incompletely. Ask the sender for it again.', 'Bütün oyunlar': 'All games',
    'Oranlar sitenin yapay zekâsının tahminidir, kesin doğru sayılmaz.': 'These numbers are estimates by the site\'s own engine, not the final word.', 'En iyi hamle buydu.': 'That was the best move.', 'Oynanabilecek tek hamleydi.': 'It was the only legal move.', 'İyi hamle.': 'Good move.',
    // istatistik
    'İstatistik': 'Stats', 'İstatistiğin': 'Your stats', 'Oynanan oyun': 'Games played', 'Kazanma oranı': 'Win rate', 'En uzun galibiyet serisi': 'Longest win streak', 'Şu anki seri': 'Current streak', 'Ortalama doğruluk': 'Average accuracy', 'Oyuna ve seviyeye göre': 'By game and level', 'Son maçlar': 'Recent games', 'Oyun': 'Game', 'Toplam': 'Total', 'Henüz bitirdiğin oyun yok. Yapay zekâya karşı bir oyun bitirince burada görünür.': 'No finished games yet. Finish a game against the computer and it will show up here.', 'Henüz kayıtlı maç yok. Biten her maç kendiliğinden buraya kaydedilir.': 'No saved games yet. Every finished game is saved here automatically.', 'İstatistikleri sıfırla': 'Reset stats', 'Hepsi silinecek, emin misin?': 'Everything will be deleted. Are you sure?', 'Kazanma oranı, altında galibiyet / beraberlik / mağlubiyet. Yalnız yapay zekâya karşı oyunlar sayılır.': 'Win rate, with wins / draws / losses below. Only games against the computer count.', 'Seriler ve kayıtlı maçlar bu özellik eklendikten sonra sayılmaya başladı.': 'Streaks and saved games are counted from when this feature was added.', 'Ana sayfa': 'Home', 'Beraberlik': 'Draw', 'Galibiyet': 'Win', 'Mağlubiyet': 'Loss', 'Son 100 maç saklanır.': 'The last 100 games are kept.',
    // gizli duvarlar
    'Oyun türü': 'Game type', 'Gizli duvarlar': 'Hidden walls', 'Herkes duvarlarını önceden gizlice dizer. Duvar, piyon çarpınca ortaya çıkar.': 'Both sides place their walls in secret first. A wall appears when a pawn bumps into it.', 'Hazır': 'Ready', 'Rastgele diz': 'Random', 'Temizle': 'Clear', 'Duvarlarını diz': 'Place your walls', 'Beyaz duvarlarını dizsin': 'White places walls', 'Siyah duvarlarını dizsin': 'Black places walls', 'Arkadaşın duvarlarını diziyor': 'Your friend is placing walls', 'Yapay zekâ duvarlarını diziyor…': 'The computer is placing walls…',
    'Siyah duvara çarptı, sıra beyazda': 'Black hit a wall, White to move', 'Beyaz duvara çarptı, sıra siyahta': 'White hit a wall, Black to move', 'Duvara çarptın, sıra rakipte': 'You hit a wall, your opponent\'s turn', 'Rakip duvara çarptı, sıra sende': 'Your opponent hit a wall, your turn', 'Duvara çarptı, sıra karşıya geçti.': 'Hit a wall, the turn passes.',
    // online
    'Online': 'Online', 'Linki arkadaşına gönderirsin, herkes kendi cihazından oynar.': 'You send a link to your friend and each of you plays on your own device.', 'Online oyun burada çalışmaz, yayındaki sitede oynanır.': 'Online play does not work in this preview, use the live site.', 'Davet linki oluştur': 'Create invite link', 'Siteyi aç': 'Open the site', 'Arkadaşın': 'Your friend', 'Arkadaşın bekleniyor': 'Waiting for your friend', 'Sıra arkadaşında': 'Your friend\'s turn',
    'Linki arkadaşına gönder. O açınca oyun başlar.': 'Send the link to your friend. The game starts when they open it.', 'Daveti gönder': 'Send invite', 'Davet linki': 'Invite link', 'Benimle oynar mısın?': 'Want to play with me?', 'Online maçına dön': 'Back to your online game', 'Bağlanılıyor…': 'Connecting…', 'Arkadaşının kabul etmesi bekleniyor': 'Waiting for your friend to accept', 'Arkadaşın tekrar oynamak istiyor': 'Your friend wants to play again', 'Arkadaşın şu an bağlı değil. Dönünce oyun kaldığı yerden devam eder.': 'Your friend is offline. The game continues when they come back.',
    'Online oyun burada açılamıyor': 'Online play is not available here', 'Yayındaki siteyi güncel bir tarayıcıda aç.': 'Open the live site in an up-to-date browser.', 'Odaya bağlanılıyor…': 'Joining the room…', 'Oyun birazdan açılır.': 'The game will open in a moment.', 'Arkadaşın şu an bağlı değil': 'Your friend is offline', 'Bu sayfayı açık tut. O siteyi açınca oyun başlar.': 'Keep this page open. The game starts when they open the site.', 'Bağlantı kurulamadı': 'Could not connect', 'İnternetini kontrol et. Bağlantı gelince kendiliğinden devam eder.': 'Check your internet connection. It will continue on its own once you are back online.',
    'Bu odada iki oyuncu var': 'This room already has two players', 'Sen bunlardan biriysen kaldığın yerden devam edebilirsin.': 'If you are one of them, you can pick up where you left off.', 'Beyaz olarak devam et': 'Continue as White', 'Siyah olarak devam et': 'Continue as Black',
    // uygulama
    'Uygulama olarak yükle': 'Install as an app', 'Ana ekranına eklenir, internetsiz de çalışır.': 'It goes on your home screen and works offline.', 'iPhone\'da Paylaş düğmesine, sonra "Ana Ekrana Ekle"ye bas. İnternetsiz de çalışır.': 'On iPhone, tap Share, then "Add to Home Screen". It works offline too.', 'Kaynak kodu GitHub\'da': 'Source code on GitHub', 'İngilizceye geç': 'Switch to English', 'Türkçeye geç': 'Switch to Turkish'
  };
  const RULES = {
    hide: ['First both players secretly place up to 10 walls and press Ready. You cannot see each other\'s walls.', 'Then the pawns take turns moving one square. The first to reach the far side wins.', 'If you bump into a hidden wall it appears, your pawn stays where it is and the turn passes.', 'Your walls only stop your opponent, you walk through your own.', 'You must leave your opponent at least one open path.', 'Tap a wall you placed to remove it.'],
    chess: ['Checkmate the enemy king to win.', 'Castling, en passant and pawn promotion are all included.', 'Stalemate, threefold repetition, the fifty-move rule and insufficient material are draws.', 'In move notation K is the king, Q the queen, R a rook, B a bishop and N a knight.'],
    turkish: ['Each side has 16 men. They move one square straight ahead or sideways, never diagonally.', 'Capturing is compulsory. If there are several ways, you must take the one that captures the most.', 'A man that reaches the last row becomes a king and moves any distance in a straight line.', 'A king may not turn back 180° during a chain of captures.', 'You lose when you run out of pieces or moves.'],
    classic: ['Each side has 12 men on the dark squares, moving diagonally.', 'Capturing is compulsory, but you may choose between several captures.', 'Men only move forward, kings move one square forward or backward.', 'A man that reaches the last row becomes a king and the move ends there.', 'You lose when you run out of pieces or moves.'],
    reversi: ['Place a disc so that enemy discs are trapped between two of yours. Everything in between flips to your colour.', 'A move must flip at least one disc. If you have no move, the turn passes automatically.', 'A disc in the corner can never be flipped, so corners are very valuable.', 'When nobody can move, the player with more discs wins.'],
    gomoku: ['The first to line up five stones horizontally, vertically or diagonally wins. More than five counts too.', 'Stones go on the intersections and never move.', 'Block an open three at once, or it becomes an open four that cannot be stopped.', 'On a touch screen, tap the same spot twice to place a stone.'],
    hex: ['Black tries to connect top and bottom, White left and right. The colour of the edges shows which are yours.', 'Players take turns placing a stone on an empty hexagon. Stones never move and are never captured.', 'Hex cannot end in a draw, one side always connects.', 'With the swap rule on, the second player may turn the first stone into their own on the matching cell. So a very strong first move works against you.', 'Two stones that share two empty cells count as connected: if your opponent takes one, you take the other.', 'On a touch screen, tap the same spot twice to place a stone.'],
    tavla: ['Move your checkers from the 24 point to the 1 point. Once they are all in the last six points you start bearing off.', 'Doubles are played four times. You must use every die you can, and the larger one if only one can be played.', 'You can hit a single enemy checker. A hit checker must enter before any other may move.', 'If you finish before your opponent bears off any checker it is a gammon, worth two points.', 'Tap a checker, then its destination. To bear off, tap the tray on the right.'],
    quoridor: ['The first pawn to reach the far side wins.', 'On each turn you either move your pawn one square or place a wall two squares long. Everyone has 10 walls.', 'Walls may not cross, and may never block anyone completely.', 'When pawns meet you jump over. If the way behind is blocked you step diagonally.', 'With a mouse, click between the squares to place a wall. On a touch screen choose the wall type, tap the spot, then tap it again to confirm.']
  };
  const piece = t => t.replace(/^(\.\.\.)?[ŞVKFA](?=[a-h1-8x])/, c => c.replace(/[ŞVKFA]/, x => ({Ş: 'K', V: 'Q', K: 'R', F: 'B', A: 'N'}[x]))).replace(/=([VKFA])/, (_, x) => '=' + {V: 'Q', K: 'R', F: 'B', A: 'N'}[x]);
  const move = t => piece(t).replace(/çık/g, 'off').replace(/\bpas\b/g, 'pass').replace(/\bdevral\b/g, 'swap');
  const MV = '(?:[ŞVKFA]?[a-h]?[1-8]?x?[a-h][1-8](?:=[VKFA])?[+#]?|\\d-\\d: .+|pas|devral)';
  const tr = x => D[x] ?? x;
  const P = [
    [/^(\d+)\. hamledeki konum$/, (_, n) => `Position after move ${n}`],
    [/^(\d+)\. hamle, (beyaz|siyah): (.+)$/, (_, n, c, m) => `Move ${n}, ${c === 'beyaz' ? 'white' : 'black'}: ${move(m)}`],
    [/^Öneri: (.+)$/, (_, m) => `Suggestion: ${move(m)}`],
    [/^Hazır \((\d+\/\d+)\)$/, (_, n) => `Ready (${n})`], [/^(\d+) gizli duvar$/, (_, n) => `${n} hidden walls`], [/^(\d+) duvar$/, (_, n) => `${n} walls`], [/^(\d+)\. hamle, (beyaz|siyah): (\d+) duvar$/, (_, n, c, w) => `Move ${n}, ${c === 'beyaz' ? 'white' : 'black'}: ${w} walls`],
    [/^(\d+) duvar kaldı$/, (_, n) => `${n} walls left`], [/^(\d+) taş aldı$/, (_, n) => `took ${n}`], [/^(\d+) taş$/, (_, n) => `${n} discs`],
    [/^(\d+) adım(?:, (\d+) sayı)?$/, (_, n, p) => `${n} pips${p ? `, ${p} pts` : ''}`], [/^(\d+) sayı$/, (_, n) => `${n} points`],
    [/^(.+) karşısında$/, (_, l) => `Against ${tr(l)}`],
    [/^(.+) seviyesine karşı: (\d+) galibiyet, (\d+) beraberlik, (\d+) mağlubiyet$/, (_, l, a, b, c) => `Against ${tr(l)}: ${a} won, ${b} drawn, ${c} lost`],
    [/^Beyaz (\d+), siyah (\d+) taş$/, (_, a, b) => `White ${a}, black ${b} discs`],
    [/^(.+): daha iyi oyna$/, (_, g) => `${tr(g)}: play better`], [/^Kayıt: (.+)$/, (_, s) => `Record: ${tr(s)}`],
    [/^(.+): maç incelemesi$/, (_, g) => `${tr(g)}: game review`],
    [/^İnceleniyor, %(\d+)$/, (_, n) => `Analysing, ${n}%`], [/^%(\d+)$/, (_, n) => `${n}%`],
    [/^(Beyaz|Siyah)ın kazanma ihtimali %(\d+)$/, (_, c, n) => `${tr(c)}'s winning chances: ${n}%`], [/^Kazanma ihtimalin %(\d+)$/, (_, n) => `Your winning chances: ${n}%`],
    [/^Son hamle(n?): (?:(.+), )?%(\d+) doğru$/, (_, y, m, n) => `${y ? 'Your last move' : 'Last move'}: ${m ? tr(m).toLowerCase() + ', ' : ''}${n}% accurate`],
    [/^%(\d+) - %(\d+)$/, (_, a, b) => `${a}% - ${b}%`],
    [/^Yapay zekânın önerisi: (.+?)\.(?: Kazanma ihtimali %(\d+) yerine %(\d+) oldu\.)?$/, (_, m, a, b) => `The engine prefers ${move(m)}.${a ? ` Winning chances fell from ${a}% to ${b}%.` : ''}`],
    [/^(.+) \((.+)\)$/, (_, a, b) => D[a] && D[b] ? `${D[a]} (${D[b]})` : null],
    [/^(\d+) hamle$/, (_, n) => `${n} moves`], [/^Doğruluk %(\d+)$/, (_, n) => `Accuracy ${n}%`],
    [/^(\d+) galibiyet$/, (_, n) => `${n} wins`]
  ];
  const mv = new RegExp('^' + MV + '$');
  function t(s) { // tek metin
    if (D[s] !== undefined) return D[s];
    for (const [r, f] of P) { const m = s.match(r), x = m && f(...m); if (x) return x; }
    if (mv.test(s)) return move(s);
    if (s.includes(', ')) { const a = s.split(', '); if (a.some(x => D[x])) return a.map(tr).join(', '); }
    return s;
  }
  // Aynı sıradaki Türkçe ve İngilizce metinleri sözlüğe ekle
  function pair(a, b) { if (typeof a === 'string') { if (b) D[a.trim()] = b; } else if (a && b) for (const k in a) pair(a[k], b[k]); }
  function lessons() {
    const E = self.LEARN_EN; for (const g in LEARN) for (const k in LEARN[g]) LEARN[g][k].forEach((x, i) => { const e = E[g][k][i]; pair(x.t, e[0]); pair(x.p, e[1]); pair(Object.values(x.lab || {}), e[2]); pair(Object.values(x.n || {}), e[3]); });
    for (const g in MATCHES) MATCHES[g].forEach((x, i) => { const e = self.MATCHES_EN[g][i]; pair([x.t, x.ev, x.src || ''], e); pair(Object.values(x.n), e[3]); });
    for (const g in PLAYERS) PLAYERS[g].forEach((p, i) => pair([p[1], p[2]], self.PLAYERS_EN[g][i]));
    pair(self.MATCH_INFO, self.INFO_EN);
  }
  const SKIP = {SCRIPT: 1, STYLE: 1, TEXTAREA: 1}, ATTR = ['aria-label', 'title', 'placeholder'], was = new WeakMap(); // düğüm -> [Türkçesi, İngilizcesi]
  const put = (o, k, v, set) => { // kendi yazdığımız çeviriyi bir daha çevirme
    const m = was.get(o) || {}, s = v.trim(); if (m[k]?.[1] === v || s.length < 2 && s !== '%' || !/\p{L}|%/u.test(s)) return;
    const x = t(s); if (x === s) { delete m[k]; return; } const y = v.replace(s, () => x); m[k] = [v, y]; was.set(o, m); set(y);
  };
  const text = n => put(n, '', n.nodeValue, x => n.nodeValue = x), attr = (n, a) => { const v = n.getAttribute(a); if (v) put(n, a, v, x => n.setAttribute(a, x)); };
  function fix(n) {
    if (n.nodeType === 3) return text(n); if (n.nodeType !== 1 || SKIP[n.tagName]) return;
    for (const a of ATTR) attr(n, a); if (n.tagName.toLowerCase() !== 'svg') for (const c of n.childNodes) fix(c);
  }
  function back(n) { // Türkçeye dön
    const m = was.get(n); if (m) { for (const k in m) { if (!k) { if (n.nodeValue === m[k][1]) n.nodeValue = m[k][0]; } else if (n.getAttribute(k) === m[k][1]) n.setAttribute(k, m[k][0]); } was.delete(n); }
    for (const c of n.childNodes) back(c);
  }
  let lang = 'tr', eye, ready = false;
  function set(l, rules) {
    lang = l; document.documentElement.lang = l; eye?.disconnect(); if (l !== 'en') return back(document.body);
    if (!ready) { ready = true; pair(rules, RULES); lessons(); } fix(document.body);
    eye ||= new MutationObserver(L => { for (const m of L) { if (m.type === 'characterData') text(m.target); else if (m.type === 'attributes') attr(m.target, m.attributeName); else if (m.target.namespaceURI?.endsWith('xhtml')) m.addedNodes.forEach(fix); } });
    eye.observe(document.body, {childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR});
  }
  return {t: s => lang === 'en' ? t(s) : s, raw: t, set, lessons, pair, RULES, D, get lang() { return lang; }};
})();
