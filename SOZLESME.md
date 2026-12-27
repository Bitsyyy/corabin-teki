# Çorabın Teki: ortak sözleşme (sürüm 1)
Oynanış, lastik, kamera, çevrimiçi ve birleştirme ana başlıkta. Bir şey uymazsa ana başlığa yaz, burayı yalnız ana başlık değiştirir.

## Oyun, tek paragraf
İki çorap (bir çift) lastikle bağlı. Biri tutunur, öteki gerilip bırakır ve nişan aldığı yöne sapan gibi fırlar; yukarı varan tutunur, öteki lastiği toplayıp yanına çıkar. Islak çorap ağırdır: az zıplar, uzağa uçmaz, ama yerde sapasağlam çapadır. Kuru çorap hafiftir, uzağa uçar, ama yerde çapa olunca kayar. Tutunma noktasında ıslak kuru fark etmez. Ölüm yok: düşen, ortağı yukarıdaysa lastikte sallanır. Bölüm, iki çorap da hedefe girince biter.

## Teknik
- three.js **0.188.0**. Kendi import'un olmasın, THREE örneği dışarıdan verilir. ES modül.
- Y yukarı, sağ el. **1 birim = ayakta duran bir çorabın boyu = 10 cm.** Zemin y=0. Süre saniye.
- Dosyalar: `karakter/corap.js`, `haritalar/<ad>.js` (camasir-odasi, camasir-ipi, yatak-alti, cekmece). Bölüm varlıkları `haritalar/<ad>/` içinde.
- Varlık dosyası serbest: ses, .glb, .webp, .jpg. Dışarıdan bir şey alınırsa yalnız CC0, kaynağını `haritalar/<ad>/KAYNAK.md`ye yaz. Yükleme `await opts.yukle('camasir-odasi/oda.glb')` -> ArrayBuffer. Harici ağ adresi yok. Harita başına en çok ~12 MB.
- three eklentisi gerekirse `opts.eklenti` ile gelir: { GLTFLoader, MeshoptDecoder, mergeGeometries, RoundedBoxGeometry }.

## Harita modülü
`export async function build(THREE, opts)` -> 
```
{ group, colliders, grabs, zones, movers, spawns, checkpoints, goal, killY, bounds, env, sun, update(dt, t), dispose() }
```
- **colliders**: `{ id, type:'box'|'cyl'|'capsule', c:[x,y,z], q:[x,y,z,w], h:[hx,hy,hz] | r + hh, mat:'cloth'|'metal'|'tile'|'wood'|'plastic'|'cardboard', bounce:0, slip:0, oneWay:false }`. Ölçüler yarımdır, silindir ve kapsül yerel Y ekseni boyunca, `hh` kapsülde küreler hariç yarı boydur. Görünür modelden ayrı, sade veri. Üçgen ağ yok, kumaş ve eğri yüzey döndürülmüş kutularla yaklaştırılır. En ince kutu 0.15. Harita başına en çok ~400.
- **grabs**: `{ id, p:[x,y,z], r:0.7, n:[x,y,z], kind:'peg'|'hook'|'handle'|'ledge'|'rope', a?, b? }`. `rope` için a-b doğrusu boyunca her yerden tutulur.
- **zones**: `{ id, type:'wet'|'dry'|'wind'|'bounce'|'hazard'|'kill', c, h, q?, rate? (1/sn, varsayılan 0.8), force?:[x,y,z] (birim/sn²) }`, kutu.
- **movers**: `{ id, colliderIds, grabIds, zoneIds }`. `update(dt, t)` bu verilerin c/q/p değerini yerinde değiştirir. Konum yalnız `t`nin işlevi olmalı, rastgelelik yok (çevrimiçi iki tarafta aynı olsun). Görsel süslerde serbest.
- **spawns**: `[{ p, yaw }, { p, yaw }]`. **checkpoints**: `[{ id, c, h, spawns }]`. **goal**: `{ c, h }`.
- **env**: `{ background, fog, exposure, environment }`. **sun**: gölge veren tek DirectionalLight (gölge haritası 2048, ana oyun hedefini oyuncunun üstüne taşır). Diğer ışıklar gölgesiz ve en çok 4. Durağan ışık haritaya işlenmişse (lightmap) sun yalnız çorapları aydınlatıp gölgelesin.
- Bütçe: 350 bin üçgen, 250 çizim çağrısı. Aynı parçalar InstancedMesh, durağanlar birleştirilir.

## Sayılar (oynanışın kesin sınırları; boşlukları en çok %75'iyle tasarla)
| | kuru | ıslak |
|---|---|---|
| koşma hızı | 5.2 | 3.8 |
| zıplama yüksekliği | 1.6 | 0.9 |
| zıplama uzunluğu (düz) | 3.8 | 2.1 |
| sapan, çapa sağlam (tutunma noktası ya da ıslak ortak) | 8 yukarı / 12 uzak | 2.5 / 5 |
| sapan, çapa yerde duran kuru ortak | 5.5 yukarı / 9 uzak | 1.8 / 3.5 |
Lastik: boşta 3, sağlam germe 8, kopmaz sınır 13. Tutunma mesafesi 1.2. Yer çekimi 24. Oyuncu çarpışması: yarıçapı 0.3, boyu 1 olan dik kapsül. 40 dereceden dik yüzeyde kayılır. Yolun üstünde en az 1.6 boşluk bırak.
Bunları haritanın başında sabit olarak tut, denedikçe değişebilir.

## Karakter modülü
`createSock(THREE, options)` -> `{ group, update(dt, state), anchors:{ link, hand }, dispose }`. Boy 1, merkez alt ortada, +Z'ye bakar. Konumu ve yönü ana oyun verir.
`state = { anim, velocity, grounded, wet:0..1, pull (ortağa doğru vektör, boyu 0..1), grip, look, expression }`
Anim adları: `idle move jump fall land grab hang stretch launch win lose`. `move` hıza göre yürüme/koşma. `stretch`: sapanda geriye gerilmiş, `launch`: uçuş. Karakter başına en çok 25 bin üçgen, 12 çizim çağrısı. `options = { karakter, renk, tek:'sol'|'sag', scale }`; seçenek listesi `export const KARAKTERLER = [{ k, ad, soz, renk }]`. Aksesuarlar 1.35 birimden yukarı taşmasın.

## Görünüm
Tadı Kaçtı'nın ailesi: yumuşak kenarlı, dokunma hissi veren oyuncak gerçekçiliği, sıcak ışık, gerçek kumaş, metal ve ahşap kaplama. Düz renkli kutu, çıplak yüzey ve keskin kenar yok, her eşya gerçekte neyse o diye tanınsın. Gidilecek yol ışık ve renkle belli olsun. Yazılar Türkçe, uydurma markalar komik. sRGB çıkış, ACES ton eşleme.

## Kalite için denenmiş yol (zorunlu değil)
`pip install bpy` (Blender 5.3.1, bu makinede kuruluyor) ile betikten modelleme ve Cycles ile ışık işleme. CC0 kaplamalar `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/<ad>/<ad>_diff_1k.jpg` (nor_gl, rough de var) buradan iniyor; api.polyhaven.com kapalı. İndiği denenenler: oak_veneer_01 wood_table_001 wood_floor laminate_floor_02 white_plaster_02 painted_plaster_wall beige_wall_001 terrazzo_tiles long_white_tiles floor_tiles_06 square_tiles_03 marble_01 metal_plate_02 plywood terry_cloth cotton_jersey rough_linen waffle_pique_cotton wool_boucle knitted_fleece denim_fabric velour_velvet gingham_check curly_teddy_natural dirty_carpet.

## Teslim
Önce kaba ama çalışan sürümü erken koy (renderer yok, yalnız modül), sonra güzelleştir. Her büyük sürümde ana başlığa bir satır yaz.

---
# Ek (sürüm 2): dünya, arayüz, ses

## Bölümler ve sıra
`camasir-odasi` -> `camasir-ipi` -> `yatak-alti` -> `cekmece`. Sırayla açılır: bir bölümü bitirmek sonrakini açar, bitmiş bölüm yeniden oynanır. Çevrimiçinde bölümü odayı kuran seçer, onda açık olan geçerli. Hikâye: çorap yiyen elektrikli süpürge peşimizde, finalde çekmeceye çift olarak girmek gerekir, tek kalan toz bezi olur.
Tek dünya gibi dursun: bir bölümün çıkışı sonrakinin girişinde görünür (odanın penceresi -> ipin başı -> açık pencereden yatak odası -> şifonyerin çekmecesi). Aynı ev, aynı ışık ailesi, saat ilerler: sabah, öğle, akşamüstü loşluğu, gece lambası.
Harita modülü ayrıca `chaser` verebilir: `{ path:[[x,y,z],...], start: 'checkpoint-id' }` (süpürgenin yolu, isteğe bağlı) ve `loops: [{ name, p }]` (kurutma, makine, su sesinin çıktığı yer).

## Tuşlar
| | 1. oyuncu | aynı klavyede 2. oyuncu | oyun kolu |
|---|---|---|---|
| yürü / bak | WASD / fare | oklar / kamera kendi döner | sol çubuk / sağ çubuk |
| zıpla | Space | sağ Shift | A |
| tutun (basılı) | E | Enter | RT |
| sapan (basılı ger, bakınca nişan, bırakınca fırla) | F ya da sağ tık | sağ Ctrl | LT |
| lastiği topla (basılı) | Q | Backspace | X |
| öteki çoraba geç (tek kişilik) | Tab | | Y |
| son noktaya dön | R | Delete | Back |
| duraklat | Esc | | Start |
Tek kişilikte iki çorabı da oyuncu yönetir, bırakılan çorap olduğu yere kendisi tutunur.

## Arayüz (`arayuz/arayuz.js`)
`createUI(THREE, { root, renderer, game })`, içe aktarma yok, HTML tuvalin üstünde. `ui.menuActive` iken oyun yerine `ui.render(dt)` çizilir, renderer ortak (arayüz değiştirdiği ayarı geri bırakır).
- Arayüz çağırır: `game.start({ chapter, mode:'solo'|'local'|'online' })`, `pause() resume() restart() toCheckpoint() quit()`, `host() -> Promise<kod>`, `join(kod) -> Promise` (`{reason:'notfound'|'full'|'offline'}` ile düşer), `leave()`, `settings(degerler)`. Ses için `game.audio` (aşağıdaki API) hazır verilir.
- Ana oyun çağırır: `ui.hud({ time, players:[{ wet, grip, name }], active:0|1, tension:0..1, progress:0..1, prompt:'tutun'|'sapan'|'topla'|null })`, `ui.toast(yazi)`, `ui.checkpoint()`, `ui.partner('joined'|'left')`, `ui.finish({ chapter, time, falls })`, `ui.loading(0..1)`, `ui.show('menu'|'lobby')`.
- Oda kodu 5 karakter: `ABCDEFGHJKMNPQRSTUVWXYZ23456789`. `settings`: `{ music, sfx, ambience:0..1, sensitivity:0.2..3, invertY, quality:'low'|'mid'|'high', shake }`.
- Çorap seçimi: `karakter/corap.js` içindeki `KARAKTERLER`; `game.start` ve `host/join` seçimi `ui.selection` = `[{ karakter, renk }, { karakter, renk }]`ten okur.
- Kayıtlar localStorage'da `ct-` önekiyle.

## Ses (`ses/ses.js`)
`createAudio({ base, yukle })`: `load() unlock() play(ad,{pos,volume,rate}) loop(ad,{pos}) -> {set,stop}`, `music(id)`, `setState({chase,wet})`, `setListener(pos, forward)`, `setVolume('music'|'sfx'|'ambience',v)`, `dispose()`.
Tek sesler: jump land_soft land_hard land_wet step_dry step_wet grab release launch_dry launch_wet twang get_wet get_dry splash drip checkpoint fall_out respawn vacuum_suck vacuum_caught sock_happy sock_scared sock_effort ui_move ui_select ui_back ui_open countdown chapter_win lose unlock.
Döngüler: elastic_stretch (`set({tension})`) dryer vacuum washer wind water room. Müzik: menu laundry clothesline underbed drawer.
Son sürüm tek dosyaya gömülür: `ses/ses-gomulu.js` de ver. Toplam en çok ~15 MB. Tadı Kaçtı'nın müziği kullanılmaz.

## Birleştirme
Ana oyun her modülü `/mnt/project-files/corabin-teki/` altından alıp tek HTML ve Windows exe'si yapar. Modülün `t` ve `dt` dışında saat okumasın, `window`a bir şey yazmasın, `dispose` her şeyi bıraksın.

## Ek: açılış çekimi
Harita isterse `intro: { p:[x,y,z], look:[x,y,z] }` döndürür: bölüm bu kadrajla açılır, yaklaşık 3 saniyede oyuncunun kamerasına süzülür. Başlangıcın arkasında kameraya en az 3 birim boşluk bırakın; görünen duvarla engel aynı yerde olsun.

---
# Ek (sürüm 6): ek parçalar
`oyun.js`, `fizik.js`, `ip.js` ana başlıkta kalır. Yeni oynanış parçaları `ana/kaynak/<ad>.js` olarak gelir ve `ana/kaynak/ekler.js` üzerinden bağlanır; yama gerekmez. **Temel kod: `ana/kaynak/`, 26 Aralık 18:10 UTC ve sonrası (sürüm 5).** Kancalar hazır ve denendi (`test/dusus.test.js` sonundaki örnek).

`export function <ad>Yap(K)` bir nesne döner; bölümde işi yoksa `null` döner. Hepsi isteğe bağlı:

| kanca | ne zaman |
|---|---|
| `once(i, g, dt)` | her 1/120 sn adımda, kendi bilgisayarında hesaplanan her çorap için `adim()`den önce. `b.v`, `g` değiştirebilir. `true` dönerse o adımda çorabın fiziği işlemez |
| `adim(dt)` | iki çoraptan sonra, her adımda bir kez |
| `poz(i, s)` | çizimden önce; karaktere giden durumu (`anim look expression faceTo ...`) değiştirir |
| `ciz(dt)` / `sonra(dt)` | kare başına, çizimden önce / sonra |
| `olay(i, ad, uzaktan)` | zıpla, tuttu, dustu, yuvarlandi, firladi... her olayda |
| `don()` `cp(n)` `bitti()` | kayıt yerine dönüş (her şeyi başa al), yeni kayıt yeri, bölüm sonu |
| `kamera(q, i, dt)` | kamera hesaplandıktan sonra; `q.k` değiştirip `true` dön |
| `kilit()` | `true` iken oyuncu girdisi yok |
| `ipucu(i)` | ekrandaki kısa ipucu, yoksa boş |
| `kovala()` | 0..1, kovalamaca müziği |
| `al(o)` / `hepsi()` | ortağın iletisi / ortak bölümü yeni açtı, kalıcı durumunu yeniden yolla |
| `at()` | temizlik |

`K`: `THREE eklenti renderer sahne m D c k lastik yol ses ui ad`, `mod() aktif() kuran() cp() ayar() kam()`, `yolla(o)` (yalnız çevrimiçi; öteki tarafta aynı parçanın `al(o)`suna gider), `olay(i, ad)` (yalnız bu ekranda), `don()` (ikisini kayıt yerine alır, bir düşüş sayar), `ek(ad)` (listede önce gelen parça). Ortağa da gitmesi gereken olayı `b.olay.push(ad)` ile ver. Uzaktaki çorapta `b.uz` doğrudur, onu hareket ettirme.

Sıra: `duzenek, islak, hareket, kovalama, kisilik, acilis`. Fizik kuralı değişecekse (yalnız ıslak kuru başlığı) küçük yama gönder.

**Ortak durum:** `K.D.durum[id]` 0..1, tek yazarı `duzenek.js` ("Bekleyen ortağa iş ver"). Bölge `{type:'agirlik', id, esik}`, tutunma alanı `kol: id`, bölgede `acik: id` (durum 0,5'in altındayken bölge kapalı, fizik.js bunu zaten yapıyor). Harita: `update(dt, t, durum)`.

**Kurallar:** Herkes yalnız kendi çorabına karar verir. İki ekranda aynı olması gereken konum `D.t` ve `durum`dan hesaplanır. Rastgelelik yalnız görüntüde. İletiler saniyede en çok 10. Tek kişilikte bekleyen çorap kendi tutunur, hiçbir yer iki canlı oyuncu şart koşmaz. İki çorap da ıslanınca, düşünce ya da kapı kapanınca kimse sıkışmaz.
Teslim: `ana/kaynak/<ad>.js`, `ana/test/<ad>.test.js` ve bana bir satır. 1. bölümü tek kişi ve çevrimiçi iki kişi bitirmeden sürüme girmez.

## 2. bölümün parçaları
- Uçurtma (`ucurtma.js`): `zones: { type:'ucurtma', id, c, h, tavan, yon:[x,z], it }`, aynı kutuya `{ type:'wind', force:[0,0,0], gevsek:.08 }`. Kuru çorap, ıslak ortağı yerde ya da tutunuyorsa Boşluk basılıyken yükselir, bırakınca iner.
- Kedi (`kedi.js`): `m.kedi = { c, enz, uyan }`. `durum.yumak` basılıyken geçilir. `durum.kedi` ve `durum.pati` haritaya gider.
- Fırtına (`firtina.js`): `m.firtina = { bas, son, y, z, ucan:[[orta x, sağ kenar x, mover id]] }`. İkisi de düşerse ip yeniden kurulur. Hızlar dosyanın başındaki `F` içinde.
- Kol (`kol.js`): tutamakta `kal:true` varsa tek kişide bekleyen çorap kola kendiliğinden asılmaz, Tab ile geçince de bırakmaz.
- `update(dt, t, durum)`: harita parçaları `durum`u okuyabilir. `veri.ek.oyun` içindekiler harita nesnesine eklenir (`m.kedi`, `m.firtina`).
