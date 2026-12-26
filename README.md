# Çorabın Teki
Lastikle birbirine bağlı bir çift çorabın 3B parkur oyunu. Çoraplardan biri tutunur, öteki kendini sapan gibi fırlatır. Islanan çorap ağır ve sağlam bir çapadır, kuru çorap hafiftir ve uzağa uçar. Tek başına, aynı klavyede iki kişi ya da çevrimiçi oynanır.

## Klasörler
- `ana/`: oynanış, fizik, kamera, çevrimiçi oyun, birleştirme (`yap.js`), testler, `exe/` Windows kabuğu
- `haritalar/`, `ana-kit/`: bölümler ve ortak harita kiti
- `karakter/`: çoraplar ve animasyonlar
- `arayuz/`: menü ve ekranlar
- `ses/`: müzik ve sesler
- `SOZLESME.md`: parçaların ortak kuralları, `BOLUMLER.md`: bölüm planı

## Derleme
```
cd ana
npm install
node yap.js                 # cikti/corabin-teki.html (tek dosya)
cp cikti/corabin-teki.html exe/oyun.html
cd exe && npm install && npx electron-builder --win dir   # cikti/win-unpacked/Corabin-Teki.exe
```
`node test/fizik.test.js` fizik denetimidir. Tarayıcılı testler playwright-core ve Chromium ister.

## Lisans notu
Müzikteki çalgıların bir kısmı: FluidR3 GM soundfont, © 2000-2002, 2008 Frank Wen, MIT.
Tam liste: `LISANSLAR.md`.

## Yayın
`ana/exe/package.json` içindeki `surum` artırılır, oyun derlenir, `node yayin.js <surum>` ile `yayin/` hazırlanır. `surum.json`, `oyun-N.html.gz` ve klasörlü oyunun zip'i yeni bir GitHub Release'e konur. Oyun açılışta en son Release'e bakıp kendini günceller.
