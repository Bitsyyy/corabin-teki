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
