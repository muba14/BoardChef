// Gerçek şampiyona maçları. Her hamle sitenin kural motorundan geçirildi (test/engine.test.js).
self.MATCHES = {
 quoridor: [
  {"id": "ornek-quoridor", "t": "Örnek maç: Usta - Usta", "ev": "BoardChef örnek maçı, gerçek bir final değil", "w": "BoardChef Usta", "k": "BoardChef Usta ", "r": 1, "mv": "e2 e8 e3 e7 e4 e6 d3h d6h f3h f6h d5v e5 d4h b4h e4v e6 h3h a5h f7v b3v d4 c2h c4 e2h g5v g2h c3 f6 d3 f5 e3 g5 f3 g4 g3 h4 h3 h5 i3 h6 i2 h7 h7v h8 g8h h7 h2 h6 g2 i6 f2 i7 e2 i8 d2 i9 c2 h9 b2 g9 a2 f9 a3 e9 a4 e8 a5 e7 b5 d7 c5 c7 c6 c5 c7 b5 c8 c8h b8 a8h c8 a5 d8 a4 e8 a3 e9", "sample": true, "n": {}}],
 chess: [
  {"id": "carlsen-2016", "t": "Carlsen - Karjakin", "ev": "2016 Dünya Şampiyonası, New York, son maç (hızlı eşitlik bozma)", "w": "Magnus Carlsen", "k": "Sergey Karjakin", "r": 1, "mv": "e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 f2f3 e7e5 d4b3 f8e7 c2c4 a7a5 c1e3 a5a4 b3c1 e8g8 b1c3 d8a5 d1d2 b8a6 f1e2 a6c5 e1g1 c8d7 a1b1 f8c8 b2b4 a4b3 a2b3 a5d8 c1d3 c5e6 d3b4 d7c6 f1d1 h7h5 e2f1 h5h4 d2f2 f6d7 g2g3 a8a3 f1h3 c8a8 b4c2 a3a6 c2b4 a6a5 b4c2 b7b6 d1d2 d8c7 b1d1 e7f8 g3h4 e6f4 e3f4 e5f4 h3d7 c7d7 c2b4 a5a3 b4c6 d7c6 c3b5 a3b3 b5d4 c6c4 d4b3 c4b3 f2e2 f8e7 g1g2 b3e6 h4h5 a8a3 d2d3 a3a2 d3d2 a2a3 d2d3 a3a7 d3d5 a7c7 e2d2 e6f6 d5f5 f6h4 d1c1 c7a7 d2f4 a7a2 g2h1 h4f2 c1c8 g8h7 f4h6", "src": "Açık PGN arşivi", "n": {"0": "12 klasik oyun 6-6 bitti, unvan hızlı oyunlara kaldı.", "10": "Karjakin merkezden e5 ile vuruyor.", "60": "Siyahın iki fili var, buna karşılık şahının önü açılıyor.", "93": "Vezir f4 piyonunu aldı, f7 tehdit altında.", "97": "Kale son sıradan şah çekiyor.", "99": "Vezir fedası! Şah alırsa kale h8, piyon alırsa kale f7 mat eder. Karjakin bıraktı, Carlsen unvanını korudu."}},
  {"id": "kasparov-1985", "t": "Karpov - Kasparov", "ev": "1985 Dünya Şampiyonası, Moskova, 24. ve son maç", "w": "Anatoli Karpov", "k": "Garri Kasparov", "r": -1, "mv": "e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6 f1e2 e7e6 e1g1 f8e7 f2f4 e8g8 g1h1 d8c7 a2a4 b8c6 c1e3 f8e8 e2f3 a8b8 d1d2 c8d7 d4b3 b7b6 g2g4 d7c8 g4g5 f6d7 d2f2 e7f8 f3g2 c8b7 a1d1 g7g6 e3c1 b8c8 d1d3 c6b4 d3h3 f8g7 c1e3 e8e7 h1g1 c8e8 f1d1 f7f5 g5f6 d7f6 h3g3 e7f7 e3b6 c7b8 b6e3 f6h5 g3g4 h5f6 g4h4 g6g5 f4g5 f6g4 f2d2 g4e3 d2e3 b4c2 e3b6 b7a8 d1d6 f7b7 b6a6 b7b3 d6e6 b3b2 a6c4 g8h8 e4e5 b8a7 g1h1 a8g2 h1g2 c2d4", "src": "Açık PGN arşivi", "n": {"0": "Kasparov 12-11 önde. Karpov'un unvanını koruması için kazanması şart.", "29": "Karpov piyonlarını şaha doğru sürüyor.", "50": "Kasparov f5 ile oyunu açıyor.", "56": "Piyon verip taşlarını hareketlendiriyor.", "68": "Atlar saldırıya geçti.", "84": "Karpov bıraktı. Kasparov 22 yaşında, o güne kadarki en genç dünya şampiyonu oldu."}},
  {"id": "fischer-1972", "t": "Spassky - Fischer", "ev": "1972 Dünya Şampiyonası, Reykjavik, 21. ve son maç", "w": "Boris Spassky", "k": "Bobby Fischer", "r": -1, "mv": "e2e4 c7c5 g1f3 e7e6 d2d4 c5d4 f3d4 a7a6 b1c3 b8c6 c1e3 g8f6 f1d3 d7d5 e4d5 e6d5 e1g1 f8d6 d4c6 b7c6 e3d4 e8g8 d1f3 c8e6 f1e1 c6c5 d4f6 d8f6 f3f6 g7f6 a1d1 f8d8 d3e2 a8b8 b2b3 c5c4 c3d5 e6d5 d1d5 d6h2 g1h2 d8d5 e2c4 d5d2 c4a6 d2c2 e1e2 c2e2 a6e2 b8d8 a2a4 d8d2 e2c4 d2a2 h2g3 g8f8 g3f3 f8e7 g2g4 f6f5 g4f5 f7f6 c4g8 h7h6 f3g3 e7d6 g3f3 a2a1 f3g2 d6e5 g8e6 e5f4 e6d7 a1b1 d7e6 b1b2 e6c4 b2a2 c4e6 h6h5 e6d7", "src": "Açık PGN arşivi", "n": {"0": "Fischer 11,5 - 8,5 önde, bir galibiyet unvanı getiriyor.", "8": "Fischer bu kez gözdesi Najdorf'u değil, başka bir Sicilya hattını seçti.", "36": "c4: siyah, beyazın piyonlarını parçalıyor.", "42": "Siyah bir file karşılık kale kazandı, oyun sonu başlıyor.", "81": "Spassky bu hamleyi zarfa koydu, ertesi gün devam etmek yerine telefonla bıraktı. Fischer dünya şampiyonu."}}],
 checkers: [
  {"id": "ornek-turk", "t": "Örnek maç: Usta - Orta", "ev": "BoardChef örnek maçı, gerçek bir final değil", "w": "BoardChef Usta", "k": "BoardChef Orta", "r": 1, "mv": "h3h4 b6b5 a3a4 d6d5 g3g4 b5a5 a2a3 b7b6 b3b4 e6e5 g4g5 g6g4 h4f4 e7e6 c3c4 a7b7 b2b3 g7g6 c2c3 h7g7 h2h3 e5f5 f4e4 d5e5 g2g3 g7h7 h3h4 h7g7 g3g4 f7e7 f3f4 f5f3f1 e2f2 f1f4d4 d3d5f5f7h7 g6g5 g4g6 h6f6 h7h8 e6e5 h8h5 e5d5 h5c5 d7d6 c5h5 c7d7 h5h8 f6e6 h4h5 e6e5 h8a8 e7e6 h5h6 e5f5 h6h7 c6c5 c4c6 e6e5 c6e6 d7d6 e6c6 b6d6 b4b5 a5c5 a8a5d5d7a7 f5f4 h7h8 e5d5 h8h4 f4f3 e3g3 d5e5 a7a5 e5e4 h4d4", "sample": true, "n": {}, "v": "turkish"},
  {"id": "wyllie-1847", "v": "classic", "t": "Anderson - Wyllie", "ev": "1847 şampiyonluk maçı, Edinburgh, 14. oyun", "w": "Andrew Anderson", "k": "James Wyllie", "r": 1, "mv": "11-15 22-17 8-11 23-19 9-13 17-14 10x17 21x14 15-18 26-23 13-17 19-15 4-8 24-19 6-9 28-24 9-13 25-21 2-6 32-28 18-22 23-18 11-16 27-23 22-25 29x22 17x26 31x22 6-10 15x6 1x10x17x26 24-20 7-11 18-14 26-31 14-10 31-27", "src": "Open Checker Archive (PDN)", "n": {"0": "Damanın kaydı kalmış en eski büyük maçlarından.", "31": "Zincirleme üç taş alındı.", "35": "Anderson dama çıktı.", "37": "Wyllie bıraktı."}}],
 reversi: [
  {"id": "fukuchi-2018-3", "t": "Aunchulee - Fukuchi, 3. oyun", "ev": "2018 Dünya Şampiyonası finali, Prag, son oyun", "k": "Piyanat Aunchulee", "w": "Keisuke Fukuchi", "r": 1, "mv": "f5 d6 c3 d3 c4 f4 f6 f3 e6 e7 f7 c5 b6 g6 g5 c6 e8 b5 d2 e3 h5 e2 b3 b4 c2 d1 a4 a6 a5 a3 g4 g3 c7 c8 d7 d8 b8 f8 g8 h3 h4 c1 h2 g7 f2 b7 e1 h7 a8 a7 b2 a1 b1 a2 h8 g1 h6 f1 g2 h1", "src": "WTHOR, Fransız Othello Federasyonu", "n": {"0": "Seride durum 1,5 - 0,5. Fukuchi beyaz.", "5": "Kaplan kuruluşu.", "60": "34-30. 11 yaşındaki Keisuke Fukuchi tarihin en genç dünya şampiyonu oldu."}},
  {"id": "fukuchi-2018-1", "t": "Fukuchi - Aunchulee, 1. oyun", "ev": "2018 Dünya Şampiyonası finali, Prag, ilk oyun", "k": "Keisuke Fukuchi", "w": "Piyanat Aunchulee", "r": -1, "mv": "f5 d6 c3 d3 c4 f4 f6 f3 g4 g3 e6 b3 f2 e3 e2 c5 c6 e7 c7 h4 g5 h5 g6 d2 b6 d7 b4 e1 e8 a4 d8 b5 c2 f8 g8 f7 a6 a5 a3 b8 g7 a7 h3 b1 d1 a2 g2 b2 a1 c1 h7 f1 g1 h8 a8 h6 b7 c8 pas h1 h2", "src": "WTHOR, Fransız Othello Federasyonu", "n": {"0": "Finalin ilk oyunu. Fukuchi siyah.", "5": "Kaplan kuruluşu.", "61": "35-29 siyah kazandı. İkinci oyun 32-32 bitti."}}],
 gomoku: [
  {"id": "laube-2009", "t": "Demján - Laube", "ev": "2009 Dünya Şampiyonası final etabı, 1. tur", "k": "Attila Demján", "w": "Pavel Laube", "r": 1, "mv": "h8 j9 m10 k9 k10 j10 l9 j11 j8 i11 l8 k8 h11 h9", "src": "RenjuNet, Attila Demján'ın final günlüğü", "n": {"3": "Turnuva kuralı: ilk üç taştan sonra renk seçilir.", "14": "Demján bıraktı. Laube yalnız 7 taşla kazandı. Sonradan 2023 ve 2025 dünya şampiyonu oldu."}},
  {"id": "demjan-2009", "t": "Demján - Tamioła", "ev": "2009 Dünya Şampiyonası final etabı, 5. tur", "k": "Attila Demján", "w": "Artur Tamioła", "r": -1, "mv": "g10 e9 h13 f8 h10 f9 h9 f11 f10 i10 g11 d10 g7", "src": "RenjuNet, Attila Demján'ın final günlüğü", "n": {"13": "Beyaz bıraktı."}}],
 hex: [
  {"id": "mohex-six", "t": "MoHex - Six", "ev": "2009 Bilgisayar Olimpiyatı, Pamplona", "k": "MoHex", "w": "Six", "r": -1, "mv": "a9 f5 g5 g4 h4 i2 j2 i3 j3 i4 j4 i6 b10 h2 i5 h6 b7 e2 h5 f6 g6 f7 g7 f9 f8 d9 e9 e10 d10 j1 k1 c11 d11", "src": "Benzene projesi, Alberta Üniversitesi", "n": {"33": "Siyah üstten alta ulaştı. MoHex olimpiyatın altın madalyasını aldı."}},
  {"id": "wolve-mohex", "t": "Wolve - MoHex", "ev": "2009 Bilgisayar Olimpiyatı, Pamplona", "k": "Wolve", "w": "MoHex", "r": 1, "mv": "c1 f6 g6 g5 i4 i3 h4 h3 g4 g3 d4 e4 d5 e5 d6 d7 e6 e7 b8 b9 c8 c9 d8 d9 e8 e9 g8 f8 h6 g9 f9 e11 f10 f11 g10 f5 k3 j2 f7 c7 b7 c6 b6 c3 f3 e2 a5 b4 a4 b2 f4 g1 d2 d3 c2 b3 a2 a3 k1 k2 f1 f2 g2 h1 h2 i1 j1 i2", "src": "Benzene projesi, Alberta Üniversitesi", "n": {"4": "Beyaz (MoHex) ortayı aldı.", "68": "Beyaz soldan sağa bağlandı."}},
  {"id": "six-mohex", "t": "Six - MoHex", "ev": "2009 Bilgisayar Olimpiyatı, Pamplona", "k": "Six", "w": "MoHex", "r": 1, "mv": "a4 b10 g6 g5 i4 i3 h4 h3 g4 g3 f4 f3 e4 e3 k2 j3 k3 d9 j4 k1 j2 j1 i2 f8 i7 i1 h2 h9 i9 i8 e9 h1 c5 e8 g8 i6 j7 c4 g2 j5 g7 h5 f6 f5 e6 e5 d6 d5 c6 d4 b5 b2 b3 c2 i5 h6 e2 c3 k4 k5 a2 a3", "src": "Benzene projesi, Alberta Üniversitesi", "n": {"62": "Beyaz soldan sağa bağlandı."}}],
 tavla: [
  {"id": "mochy-2009", "t": "Mochizuki - Trabolt", "ev": "2009 Dünya Şampiyonası finali, Monte Carlo, 26. ve son el", "w": "Masayuki Mochizuki", "k": "Lars Trabolt", "r": 1, "mv": "31:8/3,6/1 42:8/4,6/2 32:13/3,24/2 63:24/6,18/3 65:25/5,24/6 55:15/5,10/5,8/5,8/5 53:25/5 44:25/4,13/4,13/4,9/4 22:25/2,25/2,6/2,6/2 31:25/3,6/1 52:18/2,16/5 42:25/2,13/4 41:11/4,7/1 42:9/4,24/2 51:13/5,6/1 65:22/6,16/5 54:23/5,18/4 31:25/1,5/3 11:25/1,24/1,4/1,4/1 44:25/4,25/4,13/4,6/4 33 61:9/6,3/1 44 31:21/3,24/1 66 63:21/6,18/3 66 51:23/5,15/1 31:25/1,14/3 62:25/2,15/6 54:13/5,11/4 62:25/2,13/6 42:13/4,9/2 54:7/5,9/4 32:13/3,8/2 65:6/5 21:25/1,10/2 22:25/2,23/2,23/2,6/2 62:24/6,18/2 43:5/4,4/3 62:16/6,10/2 42:5/4,5/2 53:8/5,8/3 62:21/6,15/2 65:7/6,6/5 41:13/4,9/1 21:7/2,5/1 54:25/4,21/5 53:25/5,20/3 62:25/2,16/6 42:17/2,15/4 21:25/2,2/1 33:11/3,8/3,8/3,8/3 61:23/6,17/1 53:25/5,20/3 22:16/2,14/2,12/2,10/2 51:25/5,20/1 43:8/4,4/3 44:19/4,15/4,11/4,7/4 41:3/1 65:6/6,6/5 51:23/5,18/1 22:5/2,5/2,5/2,3/2 31:17/3,14/1 62:5/6,3/2 62:13/6,7/2 44:5/4,5/4,5/4,3/4 51:23/5,18/1 63:3/6,3/3 43:17/4,13/3 32:3/3,3/2 41:10/4,23/1 11:1/1,1/1,1/1,1/1 53:22/5,17/3 44:1/4,1/4,1/4,1/4 61:14/6,8/1 21:1/2", "src": "Hardy Hübener maç arşivi", "n": {"0": "25 sayılık finalin son eli. Durum 22-20, Mochizuki önde.", "8": "Trabolt da vurarak giriyor, oyun kızıştı.", "21": "Mochizuki giremedi. Trabolt küpü ikiye katladı, Mochizuki kabul etti: elin değeri iki katına çıktı.", "77": "Mars! Mochizuki maçı 25-20 kazandı ve Japonya'nın ilk dünya şampiyonu oldu."}}]
};
self.PLAYERS = {
 "chess": [
  [
   "Magnus Carlsen",
   "Norveç",
   "Beş kez klasik dünya şampiyonu (2013-2021)."
  ],
  [
   "Garri Kasparov",
   "Rusya",
   "1985'ten 2000'e kadar dünya şampiyonu."
  ],
  [
   "Bobby Fischer",
   "ABD",
   "1972'de Sovyet hâkimiyetini bitirdi."
  ],
  [
   "Gukesh Dommaraju",
   "Hindistan",
   "2024'te 18 yaşında en genç dünya şampiyonu oldu."
  ]
 ],
 "checkers": [
  [
   "Faik Yıldız",
   "Türkiye",
   "Türk damasının en çok kazanan ustası. Aydınlık'ın 2026 haberine göre 31 büyük şampiyonluğu var.",
   "turkish"
  ],
  [
   "Marion Tinsley",
   "ABD",
   "Klasik damanın efsanesi: 1955-58 ve 1975-91 dünya şampiyonu, hiçbir unvan maçını kaybetmedi.",
   "classic"
  ],
  [
   "Chinook",
   "Kanada",
   "Alberta Üniversitesi'nin programı. 1994'te İnsan-Makine dünya unvanını aldı.",
   "classic"
  ]
 ],
 "tavla": [
  [
   "Masayuki \"Mochy\" Mochizuki",
   "Japonya",
   "2009 ve 2021 Monte Carlo dünya şampiyonu."
  ],
  [
   "Lars Trabolt",
   "Danimarka",
   "2008 dünya şampiyonu, 2009 finalisti."
  ]
 ],
 "reversi": [
  [
   "Yusuke Takanashi",
   "Japonya",
   "Beş kez dünya şampiyonu."
  ],
  [
   "Keisuke Fukuchi",
   "Japonya",
   "2018'de 11 yaşında şampiyon, en genç kazanan."
  ],
  [
   "Seiya Kurita",
   "Japonya",
   "2024 dünya şampiyonu, finalde Takanashi'yi yendi."
  ]
 ],
 "gomoku": [
  [
   "Pavel Laube",
   "Çekya",
   "2023 ve 2025 dünya şampiyonu."
  ],
  [
   "Attila Demján",
   "Macaristan",
   "2009 finalisti, final etabının günlüğünü tutan oyuncu."
  ]
 ],
 "hex": [
  [
   "MoHex",
   "Kanada",
   "Alberta Üniversitesi'nin programı. 2009'dan başlayarak Bilgisayar Olimpiyatı'nda art arda altın aldı."
  ]
 ],
 "quoridor": [
  [
   "Dvaaaa",
   "Çin",
   "Çevrimiçi Quoridor topluluğunun en güçlü oyuncularından."
  ],
  [
   "Mikk",
   "Rusya",
   "Dvaaaa ile beş oyunluk finali videoya çekildi."
  ]
 ]
};
self.MATCH_INFO = {
 "quoridor": [
  "Quoridor'un resmi bir dünya şampiyonası kaydı yok, hamleleri yazılı bir final bulunamadı. Aşağıdaki, sitenin Usta seviyesinin kendine karşı oynadığı örnek maç.",
  "https://www.youtube.com/watch?v=ljcFXoW2cJU",
  "Dvaaaa - Mikk finalini YouTube'da izle"
 ],
 "turkish": [
  "Türk daması finallerinin hamle kaydı herkese açık değil. Aşağıdaki, sitenin Usta ve Orta seviyelerinin birbirine karşı oynadığı örnek maç. Gerçek bir şampiyonluk maçı için klasik damaya geç."
 ]
};
