# corap.js
`createSock(THREE, { karakter, renk: 0..3 ya da hex, tek: 'sol'|'sag', scale, fur, shadows })`
-> `{ group, update(dt, state), anchors: { link, hand, route }, dispose }`. Sözleşmedeki arayüz. Dışa açılanlar: KARAKTERLER, ANIMS, EXPRESSIONS, PATTERNS.
- Önce group.position/rotation, sonra update. Tek karede 2,5 birimden uzun sıçrama ışınlanma sayılır, gövde savrulmaz.
- `grip` dünya noktasıdır: lastik ağzı o noktada kapanır. `pull` dünya yönü, boyu 0..1.
- `land` iniş anında bir kez, yaklaşık 0,4 sn; sonra idle/move. `launch` ekseninde kendisi döner. `win`/`lose` bölüm sonu.
- `expression` boşsa yüz animasyondan seçilir. `wet` renk, kırışık, damla ve ağırlığı kendisi ayarlar.
- `tek:'sag'` takıları aynalar, bilek lastiğini pembe yapar.
- Yaklaşık 19 bin üçgen, 8 çizim çağrısı. Düşük kalitede `fur:false`.
- Yeni karakter: KARAKTERLER'e satır; takılar `buildAccessories` içindeki KINDS.
- `anchors.route(hedefDunya, out)`: bilekteki düğümden başlayıp gövdenin dışından hedefe giden 5 dünya noktası. Lastik bununla çizilir, yoksa ağzın içinden geçer. update ve updateMatrixWorld'den sonra çağır.
- `state.normal`: zemin normali (dizi ya da Vector3), ayak eğime yatar. `state.collide(x, y, z, r)`: dünya itme vektörü `[dx, dy, dz]` ya da null, gövde duvara ve öbür çoraba girmez. İkisi de isteğe bağlı.
- Yerde `grab` ile `grip` ayak hizasındaysa çorap çömelip direnir, ağzını yere uzatmaz. `expression:'normal'` boş sayılır.
- Oyuna bağlanmış örnek: oyun-baglantisi.patch (ana/kaynak/oyun.js için).
## Tutunma
- `anim:'reach'` + `state.reach` (dünya noktası): E basılı, henüz tutmuyor; yerde parmak ucuna kalkar, havada ağzını hedefe uzatır.
- `anim:'hang'` + `grip`, `hold: { kind, n }`: gövde `grip` ile group konumunun 0,3 üstü arasındaki doğrultuya yatar. group, tutacağın yaklaşık 1 birim altında sarkaç gibi gezsin, `velocity` gerçek hız olsun.
- Yakalama yaylanması, `pull` arttıkça titreyip uzama ve bırakınca ağzın pat diye açılması içeride hesaplanır, olay göndermek gerekmez. Yakalama sertliği tutmadan önceki `velocity`den gelir.
- `expression` 'normal' ya da boş kalsın, zorlanma yüzü kendiliğinden gelir.
