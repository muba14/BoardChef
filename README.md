<p align="center"><img src="logo.svg" width="120" alt="BoardChef logosu: dama desenli kare tava"></p>

# BoardChef

[English](README.en.md)

Yedi masa oyununu tek yerde toplayan, modern ve sade bir web sitesi: **satranç, dama, tavla, Quoridor, Reversi, Gomoku ve Hex**. Beş seviyeli yapay zekâya karşı, aynı ekranda iki kişi ya da bir linkle arkadaşına karşı online oynanır. Üyelik ve kurulum gerekmez.

**Canlı site:** https://muba14.github.io/BoardChef/ (telefona ya da bilgisayara uygulama olarak yüklenebilir, internetsiz de çalışır)

![Oyun seçme ekranı](screenshots/1-oyunlar.png)

## Ekran görüntüleri

| Satranç | Tavla |
|---|---|
| ![Satranç](screenshots/2-satranc.png) | ![Tavla](screenshots/3-tavla.png) |

| Quoridor | Hex |
|---|---|
| ![Quoridor](screenshots/4-quoridor.png) | ![Hex](screenshots/5-hex.png) |

| Türk daması | Reversi |
|---|---|
| ![Türk daması](screenshots/6-dama.png) | ![Reversi](screenshots/7-reversi.png) |

| Gomoku | Oyun ayarları |
|---|---|
| ![Gomoku](screenshots/8-gomoku.png) | ![Oyun ayarları](screenshots/9-ayarlar.png) |

![Tam ekran, koyu görünüm](screenshots/10-tam-ekran.png)

<p align="center">
  <img src="screenshots/11-mobil-oyunlar.png" width="240" alt="Telefonda oyun seçme ekranı">
  &nbsp;
  <img src="screenshots/12-mobil-satranc.png" width="240" alt="Telefonda satranç">
  &nbsp;
  <img src="screenshots/13-mobil-tavla.png" width="240" alt="Telefonda tavla">
</p>

## Daha iyi nasıl oynarsın?

Her oyunun bir ders bölümü var: neyin önemli olduğu, açılışlar, taktikler ve gerçek final maçları. Hepsi tahtada hamle hamle ilerletilip geri alınabiliyor. Açılışlarda ve maçlarda istediğin konumdan yapay zekâya karşı devam edebilirsin.

| Tahtanın önemli bölgeleri | Açılışlar |
|---|---|
| ![Reversi dersi: köşeler ve tehlikeli kareler](screenshots/14-dersler.png) | ![İspanyol açılışı](screenshots/15-acilislar.png) |

| 2016 Dünya Şampiyonası, Carlsen - Karjakin | 2009 tavla finali, Mochizuki - Trabolt |
|---|---|
| ![Carlsen - Karjakin maçı](screenshots/16-final-maclari.png) | ![Mochizuki - Trabolt maçı](screenshots/17-tavla-finali.png) |

| Oyun sonu | Telefonda ders |
|---|---|
| ![Oyun sonu penceresi](screenshots/18-sonuc.png) | <img src="screenshots/19-mobil-ders.png" width="240" alt="Telefonda Quoridor dersi"> |

**Maç kayıtlarının kaynakları:** açık PGN arşivleri (satranç), Open Checker Archive (klasik dama), Hardy Hübener maç arşivi (tavla), WTHOR (Reversi), RenjuNet (Gomoku), Alberta Üniversitesi Benzene projesi (Hex). Quoridor ve Türk daması için hamleleri yazılı, herkese açık bir final kaydı bulunamadı; oralardaki maçlar sitenin kendi yapay zekâsının oynadığı, açıkça "örnek maç" diye etiketlenmiş maçlardır.

## Arkadaşınla online

"Online" seçilince bir davet linki oluşur. Arkadaşın linki açınca oyun başlar, herkes kendi cihazından oynar. Sayfa kapansa ya da bağlantı kopsa da maç kaldığı yerden devam eder. Yedi oyunun hepsinde çalışır.

| Davet | Telefonda online maç |
|---|---|
| ![Online davet ekranı](screenshots/24-online-davet.png) | <img src="screenshots/25-online-telefon.png" width="240" alt="Telefonda online satranç"> |

**Nasıl çalışıyor?** Projenin kendi sunucusu yok. Hamleler herkese açık, ücretsiz MQTT sunucuları üzerinden WebSocket ile gider (`js/online.js`, hazır kütüphane kullanılmadı). Aynı mesaj dört sunucuya birden yollanır, biri çalışmazsa öbürü yeter. Mesajlar linkteki gizli anahtardan üretilen anahtarla (AES-GCM) şifrelenir. İki taraf da bütün maçı tutar, gelen her hamle kural motorundan geçer. Bu sunucular deneme amaçlıdır, kesintisiz çalışma garantisi vermez. Tavlada zarı atan tarafın tarayıcısı belirler, yani oyun arkadaşlar arasında güvene dayanır.

## Quoridor: gizli duvarlar

Quoridor'un ikinci türü. İki taraf önce 10'ar duvarını gizlice dizer ve Hazır'a basar, sonra yalnız piyonlar yürür. Gizli duvara çarpan piyon yerinde kalır, duvar ortaya çıkar ve sıra rakibe geçer. Duvarlar yalnız rakibi durdurur. Yapay zekâ senin duvarlarını bilmeden oynar.

| Çarpılan duvar ortaya çıkar | Telefonda diziliş |
|---|---|
| ![Gizli duvarlar](screenshots/26-gizli-duvarlar.png) | <img src="screenshots/27-gizli-dizilis.png" width="240" alt="Telefonda duvar dizme ekranı"> |

## Kim önde? Maç incelemesi

Oyun sırasında tahtanın yanındaki çubuk kimin önde olduğunu, panel de son hamlenin ne kadar doğru olduğunu gösterir. Maç bitince kazanma ihtimali grafiği, iki tarafın doğruluk oranı, hatalar ve daha iyi olacak hamleler açılır. Maç tek bir linkle paylaşılır: açan kişi hamle hamle izler, istediği konumdan kendisi devam eder.

![Maç incelemesi](screenshots/20-mac-inceleme.png)

| İstatistik | Telefonda inceleme |
|---|---|
| ![İstatistik sayfası](screenshots/21-istatistik.png) | <img src="screenshots/23-mobil-inceleme.png" width="240" alt="Telefonda maç incelemesi"> |

Oranlar sitenin kendi yapay zekâsının tahminidir. Yapay zekâ kendisiyle oynatılıp skorlarının sonucu ne kadar bildirdiği ölçüldü, ihtimaller buna göre hesaplanıyor.

## Oyunlar

| Oyun | Neler var |
|---|---|
| Satranç | Rok, geçerken alma, terfi, pat, üç kez tekrar, 50 hamle kuralı |
| Dama | Türk daması ve klasik çapraz dama, zorunlu alma |
| Tavla | Kırma, kapı, toplama, mars; 1, 3, 5 ya da 7 sayılık maç |
| Quoridor | 9x9 tahta, kişi başı 10 duvar, yolu tamamen kapatma yasağı |
| Reversi | 8x8 tahta, hamlesi olmayanın sırası kendiliğinden geçer |
| Gomoku | 15x15 tahta, beş ya da daha uzun dizi kazanır |
| Hex | 7x7, 9x9 ve 11x11 tahta, isteğe bağlı ilk taşı devralma kuralı |

## Özellikler

- **Zorluk:** Acemi, Kolay, Orta, Zor, Usta
- **Süre:** süresiz, hazır süreler ya da kendi dakikan ve hamle başına ek saniyen
- **Görünüm:** tahta, taş ve duvar renkleri, açık ve koyu sayfa, tam ekran
- **Dersler:** önemli bölgeler, açılışlar, taktikler, final maçları
- **Oyun içinde:** geri alma, ipucu, eski hamlelere dönme, hamle listesi, sürükleyip bırakma
- **Maç incelemesi:** kim önde çubuğu ve grafiği, hamle doğruluğu, daha iyi hamle önerisi
- **Paylaşma:** biten maç bir linke sığar, sunucuya hiçbir şey gönderilmez
- **İstatistik:** oyuna ve seviyeye göre kazanma oranı, galibiyet serisi, son 100 maç
- **Uygulama olarak yükleme:** ana ekrana eklenir, internetsiz de çalışır
- **Dil:** Türkçe ve İngilizce, dersler ve final maçları dahil
- Yarım kalan oyun, ayarlar ve skor tarayıcıda saklanır
- Fare, dokunmatik ve klavye ile oynanır (ok tuşları ve Enter)

## Yapay zekâ nasıl çalışıyor?

Yapay zekâ ayrı bir iş parçacığında (Web Worker) düşünür, bu yüzden sayfa donmaz.

- **Satranç, dama, Quoridor, Reversi, Gomoku:** alfa-beta budamalı, kademeli derinleşen arama. Her oyunun kendi konum değerlendirmesi var.
- **Hex:** Monte Carlo ağaç araması (MCTS + RAVE). Konumu binlerce kez sonuna kadar oynayıp en çok kazandıran hamleyi seçer.
- **Tavla:** kendi kendine yaklaşık 1,6 milyon el oynayarak (TD öğrenme) eğitilmiş küçük bir sinir ağı. Usta seviyesi, rakibin atabileceği 21 farklı zarı da hesaba katar.

## Bilgisayarında çalıştırma

```bash
git clone https://github.com/muba14/BoardChef.git
cd BoardChef
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini aç. Derleme adımı ve bağımlılık yok.

## Testler

```bash
npm test
```

Kurallar, bilinen hamle sayılarıyla (perft) ve özel konumlarla denetlenir. Derslerdeki ve final maçlarındaki her hamle de kural motorundan geçirilir. Paylaşım kodlarının bozulmadan açıldığı, çevrilmemiş metin kalmadığı ve internetsiz listesinin tam olduğu da denetlenir. Seviyeleri birbirine karşı oynatmak için: `node test/engine.test.js mac`. Testler her push'ta GitHub Actions üzerinde de çalışır.

## Klasör yapısı

```
index.html            sayfa
css/style.css         görünüm
js/app.js             arayüz ve oyun akışı
js/draw.js            tahta ve taş çizimleri (SVG)
js/ai.js              ortak arama motoru
js/worker.js          yapay zekânın çalıştığı iş parçacığı
js/chess.js ...       her oyunun kuralları ve değerlendirmesi
js/tavla-net.js       eğitilmiş tavla ağı
js/analysis.js        konum değerlendirme sırası ve hamle doğruluğu
js/review.js          maç incelemesi ekranı
js/gizli.js           Quoridor'un gizli duvarlı türü
js/online.js          online oda: MQTT bağlantısı ve şifreleme
js/share.js           maçı link koduna çevirir
js/stats.js           istatistik sayfası
js/i18n.js            dil desteği ve arayüzün İngilizcesi
js/learn-en.js        derslerin İngilizcesi
sw.js                 internetsiz çalışma
manifest.webmanifest  uygulama olarak yükleme bilgileri
js/learn.js           ders ve maç ekranı
js/learn-data.js      ders içeriği
js/learn-core.js      yazılı hamleleri konuma çevirir
js/matches.js         final maçları ve oyuncular
tools/train_tavla.c   tavla ağını eğiten program
test/engine.test.js   testler
```

## Lisans

[MIT](LICENSE)
