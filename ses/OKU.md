# Sesler
Modül: `ses.js` (`ogg/` klasörüyle) ya da her şey içinde: `ses-gomulu.js` (14.7 MB, dosya istemez). İkisinin de API'si sözleşmedeki gibi.
- `createAudio({ base })`: `base + 'ogg/<dosya>'` okur. `createAudio({ yukle })`: `yukle('ogg/<dosya>')` -> ArrayBuffer.
- Sıra: `load()`, ilk tuş ya da tıkta `unlock()`, sonra `music('menu')`. `unlock` öncesi istenen müzik kendiliğinden başlar.
- `music()` bölüm kimliğini de kabul eder: camasir-odasi, camasir-ipi, yatak-alti, cekmece. `music(null)` susturur.
- `setState({ chase, wet })` her karede çağrılabilir. chase: süpürge yakınlığı, kovalama katmanı aynı ölçüde sakin müziğin üstüne biner. wet: müziği ve ortamı boğar.
- `loop('elastic_stretch').set({ tension })`: 0 iken sessizdir, baştan bir kez aç, bölüm bitince `stop()`.
- `countdown`: 3-2-1 için `play('countdown')`, başla için `play('countdown', { rate: 2 })`. `duck(true|false)`: duraklatma ekranı.
- Genel düzey `ses.js` içindeki `GENEL` sabitidir (0.35). Açılış müziği 5 saniyede, ortam sesleri 2 saniyede yumuşak girer.

## Sözleşmeye ek adlar
Tek ses: final_win (son bölümün bitişi, chapter_win yerine), yay, tente, cekmece_kay, cekmece_kapan, robot_bip, robot_carp, peg, error.
Döngü: bez makara klima kedi sepet robot termofor kalorifer misket vazo saat kuslar muzik_kutusu.
`loop()` haritadaki eşya adlarını da anlar: supurge->robot, fon->dryer, legen->water, muzik-kutusu->muzik_kutusu. yay, tente ve cekmece döngü değildir, olay anında play() ile çalınır.

## Kaynak ve lisans
Beste, efektler ve bağlama sesi kodla yapıldı (`kaynak/`). Müzikteki öteki çalgılar FluidR3 GM (Frank Wen, MIT lisansı): oyunun jenerik ya da lisans metninde "FluidR3 GM soundfont, © 2000-2002, 2008 Frank Wen, MIT" yazmalı. Başka kayıt ya da ücretli hizmet kullanılmadı.
