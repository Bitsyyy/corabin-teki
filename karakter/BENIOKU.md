# corap.js
`createSock(THREE, { karakter, renk: 0..3 ya da hex, tek: 'sol'|'sag', scale, fur, shadows })`
-> `{ group, update(dt, state), anchors: { link, hand }, dispose }`. Sözleşmedeki arayüz. Dışa açılanlar: KARAKTERLER, ANIMS, EXPRESSIONS, PATTERNS.
- Önce group.position/rotation, sonra update. Tek karede 2,5 birimden uzun sıçrama ışınlanma sayılır, gövde savrulmaz.
- `grip` dünya noktasıdır: lastik ağzı o noktada kapanır. `pull` dünya yönü, boyu 0..1.
- `land` iniş anında bir kez, yaklaşık 0,4 sn; sonra idle/move. `launch` ekseninde kendisi döner. `win`/`lose` bölüm sonu.
- `expression` boşsa yüz animasyondan seçilir. `wet` renk, kırışık, damla ve ağırlığı kendisi ayarlar.
- `tek:'sag'` takıları aynalar, bilek lastiğini pembe yapar.
- Yaklaşık 19 bin üçgen, 8 çizim çağrısı. Düşük kalitede `fur:false`.
- Yeni karakter: KARAKTERLER'e satır; takılar `buildAccessories` içindeki KINDS.
