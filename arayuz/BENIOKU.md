# Arayüz (arayuz.js)
```js
const ui = createUI(THREE, { root, renderer, game, createSock, KARAKTERLER, par });
await ui.ready;                         // yazı tipleri ve menü sahnesi hazır
// her karede: if (ui.menuActive) ui.render(dt); else { oyunu çiz; ui.hud({...}); }
```
Sözleşmedeki "Arayüz" bölümünün tamamı var. Üstüne:
- `createSock` ver: menüdeki çoraplar gerçek karakter olur. Verilmezse sade bir yedek çizilir.
- `KARAKTERLER`: `karakter/corap.js`'den aynen ver (17 çorap, dörder renk). `ui.selection[i]` = `{ karakter, renk: 0..3 }`, `tek` ekleyip createSock'a ver. Liste yalnız oradan okunur, yeni çorap eklenince menüye kendiliğinden gelir. Verilmezse tek yedek çorap var.
- `par`: bölüm başına ikinci mandalın süresi, saniye. Varsayılan 240 / 300 / 300 / 360. Bölümler bitince ayarlanmalı.
- `ui.loading(p)`: p<1 yükleme ekranını, 1 oyun içi göstergeyi açar. Davetli tarafta da bölüm başlarken bunu çağır, ekran kendiliğinden geçer.
- Duraklatma: oyundayken Esc, Start ya da fare kilidinin kalkması pause ekranını açar ve `game.pause()` çağırır. Kendi Esc'ini dinleme. Elle açmak için `ui.pause()`.
- `resume()` içinde fare kilidini yeniden iste. "Son mandala dön" ve "baştan al" önce `resume()` çağırır.
- Çevrimiçi: davetli bölümü seçemez ve baştan alamaz.
- `game.canQuit === false` ise "Çık" gizlenir. `game.exit()` varsa pencereyi o kapatır.
- `settings` sesleri genel sesle çarpılmış gelir, `game.audio.setVolume` da çağrılır.
- Menü ses adları: ui_move ui_select ui_back ui_open checkpoint unlock chapter_win final_win get_wet sock_happy, müzik `menu`.
- Diller: tr, en, de. Yazılar `kaynak/i18n.js` içinde.
- Kaynak `kaynak/`, derleme: `npx esbuild kaynak/main.js --bundle --format=esm --charset=utf8 --loader:.css=text --loader:.woff2=dataurl` (@fontsource/sofia-sans ve sofia-sans-extra-condensed gerekir, OFL).

## Oyun içi yol gösterme (`kaynak/rehber.js`)
Oyun her karede, `ui.hud(...)` çağrısından hemen sonra bunu çağırır (yalnız okunur):
```js
ui.guide?.({ mode: B.mod, chapter: B.ad, active: i, socks: c, cp: B.cp, checkpoints: m.checkpoints, goal: m.goal, cameras: B.kam.map(x => x.k), over: !!B.bitti, intro: B.kam[i].giris > 0 });
```
- 1. bölümde adım adım öğretici (tek kişi, aynı klavye, çevrimiçi ayrı sırayla), her bölümde hedef yazısı ve sıradaki mandalın işareti. Geçme: H, kolda B.
- Hedef yazıları `i18n.js` içinde `h_<bölüm>_<checkpoint id>`, son hedef `h_<bölüm>_son`. Checkpoint id'si değişirse yazı da değişmeli.
- Ayarlar > İpuçları kapatır; yeniden açınca öğretici baştan gelir. Kayıt: localStorage `ct-rehber`, `ct-ipucu`.

## Alttaki çorapların yüzü (`kaynak/surat.js`)
`ui.hud({ tension })` 0..1: .12'ye kadar rahat, .5'te ıkınma, .95'te panik. Tutunan (`players[i].grip`) panikte dişini sıkar, öbürü bağırır. Ek veri gerekmez.

## Seçim lastiği
Yalnız menü ekranlarında durur: `hud` ve `load` ekranında hem mantık hem CSS (`data-ekran`) kapatır.

## Tam ekran ayarı
Satır durumu pencere boyundan okur (F11 ve kabuğun açtığı tam ekran da görünür). Electron'da `window.open('ct-ekran:tam')` / `('ct-ekran:pencere')` ister; kabuk `setWindowOpenHandler` içinde `p.setFullScreen(url === 'ct-ekran:tam')` yapar. Kabuk bunu bilmiyorsa F11 önerilir.

## Tekrar oynama (`kaynak/tekrar.js`)
- `ui.runStart({ chapter, mode, map, scene, elastic, found })`: bölüm kurulunca, gölgelendirici derlenmeden önce. Bulunmuş düğmeleri gizler ve `found`a ekler, seçili lastik desenini `elastic.o.material.map` tuvaline çizer, en iyi turun hayaletini sahneye koyar.
- `ui.pickup(id)`: düğme toplanınca. Bildirimi arayüz gösterir.
- Kayıt: `ct-ilerleme` (`dugme`, `toplam`, `ara`, `imza`, `lastikler`), `ct-lastik`, `ct-hayalet-<bölüm>`, `ct-hayalet-acik`.
- Rekor, ara süreler ve hayalet, checkpoint ya da hedef konumu değişince silinir (`imza`). Mandallar ve düğmeler kalır.
- Lastikler ve şartları `tekrar.js` başındaki `LASTIK` listesinde. Düğme yerlerinin çevirisi `i18n.js` içinde `k_<ad>`; yoksa Türkçesi yazılır.
- `hud({ prompt })`: 'tutun' | 'sapan' | 'topla' | 'kay' | 'yayli' | 'atla' | 'bekle' dışındaki metin, kaçışlanıp düz yazı olarak gösterilir. Öğretici kartı açıkken gizlidir.

## Duraklatma ve çevrimiçi durumlar
| Durum | Girdiler |
|---|---|
| Tek kişi, aynı klavye | Devam, Son mandal, Baştan al, Bölüm seç, Ayarlar, Ana menü |
| Odayı kuran | aynısı, sonda Odayı kapat. Baştan al, Bölüm seç ve Odayı kapat iki basış ister |
| Katılan | Devam, Son mandal, Ayarlar, Odadan ayrıl |
| Ortak kopunca | tek kişi menüsü. Kuranda oda kodu yazar; katılanda "Odaya yeniden katıl" çıkar |
- `ui.partner('joined', { oyunda })`, `ui.partner('left', { ayrildi })`: bildirimi arayüz gösterir, menüyü ve bitiş düğmelerini yeniler.
- `ui.partnerState({ menu, weak })`: "Arkadaşın menüde" ve "bağlantı zayıf" yazısı.
- Oyun tarafı: `python3 cevrim-yama.py <kaynak klasörü>` (ag.js ve oyun.js'yi değiştirir, beklediği satırı bulamazsa durur). Yeni iletiler: `ayril`, `mola`, `don2`. Deneme: `ana/test/menu-iki.test.js`.
