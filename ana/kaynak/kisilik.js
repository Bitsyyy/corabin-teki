// Çorapların oyun sırasındaki kişiliği: kime bakacakları, hangi yüzü takınacakları ve ne diyecekleri.
// Ek parça (SOZLESME.md, sürüm 6). Yalnız okur, fiziğe ve ağa dokunmaz; laflar her ekranda ayrı seçilir.
// Kovalamaca varsa K.ek('kovalama') üstünden yakinlik (0..1), yer ([x,y,z]) ve takili (çorap no ya da -1) okunur.

// huy: cesur | korkak | havali | sakin | neseli | huysuz
// f fırlama, k konma, d düşme, i ıslanma, b bekleme, t tehlike, w kazanma
export const KISILIK = {
  corap: { huy: 'neseli', f: ['Eşim, geliyorum!', 'Bu sefer bulacağım!'], k: ['Burada da yokmuş.', 'Eşimi gören oldu mu?'], d: ['Kaybolmaya alışkınım.', 'Yine mi yatağın altı?'], i: ['Gözyaşı değil, su bu.'], b: ['Yedi yıldır bekliyorum.', 'Beklemek benim işim.'], t: ['Tek kalanı yiyor bu!', 'Beni bırakma lan!'], w: ['Artık tek değilim!'] },
  muz: { huy: 'huysuz', f: ['Bunu toplantıda konuşuruz!', 'Mesaiye sayılsın bu!'], k: ['Hedef tutturuldu.', 'Raporunu yaz, imzalarım.'], d: ['Düşüş trendindeyiz.', 'Bunu kimse görmedi.'], i: ['Takım elbisem!', 'Kuru temizleme faturası sana.'], b: ['Zaman nakittir.', 'Seni mi bekleyeceğiz?'], t: ['Bütçe kesintisi geliyor!', 'Önce stajyeri alsın!'], w: ['Prim yok ama tebrikler.'] },
  kapibara: { huy: 'sakin', f: ['Hmm. Uçuyoruz.', 'Rüzgâr güzelmiş.'], k: ['İyi oldu.', 'Vardık galiba.'], d: ['Yer de güzel.', 'Olur öyle.'], i: ['Oh, kaplıca.', 'Su tam kıvamında.'], b: ['Acelemiz yok.', 'Bir mandalina olsaydı.'], t: ['Gürültücü biriymiş.', 'Koşalım madem.'], w: ['Güzeldi.'] },
  ordek: { huy: 'cesur', f: ['Bir tekrar daha!', 'Karın kasını sık!'], k: ['Temiz iniş, temiz form!', 'Üç set daha!'], d: ['Yer şınavı bu!', 'Acı yoksa kazanç yok!'], i: ['Ter bu, ter!', 'Vak! Ördeğe su işlemez.'], b: ['Dinlenme bitti, kalk!', 'Esneme yapıyorum.'], t: ['Kardiyo zamanı!', 'Diz çek, diz çek!'], w: ['Şampiyon kim? VAK!'] },
  kaktus: { huy: 'huysuz', f: ['Tutan pişman olur!', 'Dikenime dikkat!'], k: ['Battı mı?', 'Kimse sarılmasın.'], d: ['Toprağı özlemişim.', 'Saksım nerede?'], i: ['Yılda bir kere yeter!', 'Boğulacağım be!'], b: ['Kırk yıl beklerim.', 'Güneşi kesme.'], t: ['Yut da görelim!', 'Boğazında kalırım!'], w: ['Çiçek açtım lan!'] },
  yumurta: { huy: 'korkak', f: ['KIRILACAĞIIIM!', 'İndir beni İNDİR!'], k: ['Çatladım mı? Bak bakayım!', 'Yaşıyor muyum?'], d: ['OMLET OLDUM!', 'Kabuğum! KABUĞUM!'], i: ['Haşlanıyorum!', 'Kaç dakika oldu? KAÇ?'], b: ['Çok mu yüksek burası?', 'Bir şey duydun mu?'], t: ['KOŞ KOŞ KOŞ!', 'BİZİ GÖRDÜ!'], w: ['Bitti mi? Gerçekten mi?'] },
  kedi: { huy: 'havali', f: ['Zarafetle, lütfen.', 'Şapkam! Şapkamı tutun!'], k: ['Dört ayak üstüne. Bir ayak.', 'Alkış bekliyorum.'], d: ['Bilerek yaptım.', 'Bundan söz edilmeyecek.'], i: ['SU MU? Barbarlar!', 'İpeğe su değdi!'], b: ['Bekletilmeye alışık değilim.', 'Çayım nerede?'], t: ['Uşak! Şunu kapat!', 'Baronlar koşmaz. Kaçar.'], w: ['Elbette kazandım.'] },
  nine: { huy: 'cesur', f: ['ROCK\'N\'ROLL evladım!', 'Sahneye atlıyorum!'], k: ['Dizlerim yok, ağrımıyor!', 'Daha hızlı at beni!'], d: ['Bizim zamanımızda yer sertti.', 'Pogoda daha beterini yedim.'], i: ['Terliğini giy, üşütürsün!', 'Islandı canım yünüm.'], b: ['Sana bir atkı öreyim.', 'Aç mısın evladım?'], t: ['Şişimi getir, şişimi!', 'Benim gürültüm daha fazla!'], w: ['Bis! BİS!'] },
  zorp: { huy: 'neseli', f: ['Dünya turu başlasın!', 'Pencere kenarı istemiştim!'], k: ['Burası Kapadokya mı?', 'Fotoğrafımı çek!'], d: ['Tatil köyü böyle değildi.', 'Bir yıldız veriyorum.'], i: ['Havuz varmış!', 'Şezlong kapan kapana.'], b: ['Rehber nerede?', 'Magnet alacaktım.'], t: ['Yerel hayvanlar saldırgan!', 'Kaçırılma sırası bende mi?'], w: ['Beş yıldız! Yine gelirim.'] },
  rulo: { huy: 'sakin', f: ['Sargım açılıyor!', 'Firavun böyle uçmadı.'], k: ['Üç bin yılın en iyi inişi.', 'Toz kalktı. Benden.'], d: ['Beni burada gömün.', 'Mezar daha rahattı.'], i: ['İLK BANYOM!', 'Üç bin yıllık kir gitti!'], b: ['Beklerim. Alışkınım.', 'Bir asır daha verin.'], t: ['Lanetim var bak!', 'Tozumu alacak bu!'], w: ['Piramidime dönebilirim.'] },
  kopek: { huy: 'neseli', f: ['Yüzgeç açıldı!', 'Uçan köpekbalığı!'], k: ['Kimseyi ısırmadım!', 'Yosun var mı?'], d: ['Karaya vurdum!', 'Balıkları rahat bırakın.'], i: ['EVİM! EVİM!', 'Oh be, solungaç açıldı.'], b: ['Marul getiren var mı?', 'Dün dündar, dün dündar...'], t: ['Bu benden aç!', 'Ben ot yiyorum, bu ne yiyor?'], w: ['Zafer salatası!'] },
  tv: { huy: 'huysuz', f: ['Sinyal gidiyoooor!', 'Canlı yayındayız!'], k: ['Görüntü geldi.', 'Yayına devam ediyoruz.'], d: ['Teknik bir arıza oldu.', 'Tepesine bir vur, düzelirim.'], i: ['KISA DEVRE!', 'Bzzt! Fişi çek!'], b: ['Reklamlardan sonra...', 'Yükleniyor. Yüzde 4.'], t: ['Son dakika: KAÇ!', 'Şimdi yolda durum: berbat!'], w: ['Reyting rekoru!'] },
  seytan: { huy: 'havali', f: ['Yol masrafı yazıldı!', 'Bunu vergiden düşerim!'], k: ['Bilanço tuttu.', 'Bir ruh, bir iniş.'], d: ['Zarar hanesine yaz.', 'Cehennem bir alt kat.'], i: ['Ateşim söndü!', 'KDV\'si de ıslandı.'], b: ['Faiz işliyor, haberin olsun.', 'Şunu imzalar mısın?'], t: ['Haciz geldi, HACİZ!', 'Bu benden kötüymüş!'], w: ['Kârla kapattık. Muhahaha.'] },
  kardan: { huy: 'korkak', f: ['Eriyorum, çabuk!', 'Havuç düşmesin!'], k: ['Hâlâ katı mıyım?', 'Oh, gölge var mı?'], d: ['Birikinti oldum.', 'Beni kürekle toplayın.'], i: ['O su BENİM!', 'Bir parçam eksik!'], b: ['Şu an eriyorum yalnız.', 'Buzluğa uğrasak mı?'], t: ['Sıcak üflüyor bu!', 'Pipetle içecek beni!'], w: ['Kış geldi! KIŞ!'] },
  ahtapot: { huy: 'cesur', f: ['Borda! Bordaaa!', 'Tam yol ileri!'], k: ['Kara göründü!', 'Demir atın!'], d: ['Gemi battı, kaptan burada!', 'Adam denize düştü!'], i: ['Deniz suyu! Memleket!', 'Ambar su alıyor!'], b: ['Rüzgâr bekliyoruz.', 'Papağanım kayıp.'], t: ['Canavar iskelede!', 'Topları doldurun!'], w: ['Hazine bizimdir! Arr!'] },
  flamingo: { huy: 'havali', f: ['Beni çekin, BENİ!', 'Sahne benim!'], k: ['Poz veriyorum, çek.', 'Tek ayak, on puan.'], d: ['Dublörüm düştü o.', 'Kimse paylaşmasın!'], i: ['Tüylerim! Fönüm!', 'Makyajım aktı!'], b: ['Kulisimi beğenmedim.', 'Işığım nerede?'], t: ['Hayranım mı bu? İMDAT!', 'İmza vermiyorum!'], w: ['Ödül konuşmam uzun.'] },
  kurbaga: { huy: 'havali', f: ['Kral uçar, halk bakar!', 'Vraaak!'], k: ['Burası da krallığım.', 'Diz çökebilirsin.'], d: ['Tahtım devrildi!', 'Bu bataklık benim.'], i: ['Kraliyet banyosu!', 'Nilüfer getirin!'], b: ['Kral bekletilmez.', 'Öpme, çorap olursun.'], t: ['Muhafızlar! MUHAFIZLAR!', 'Kellesini... yok kafası!'], w: ['Çekmecenin kralı benim!'] },
};
const ORTAK = {
  basla: ['Hazır mısın eşim?', 'Elimi bırakma. Yok elim.', 'Birlikte girip birlikte çıkacağız.'],
  capa: ['Tutuyorum, bas git!', 'Bileğim kopacak!', 'Ger ger ger!', 'Acele etme. Et. ET!'],
  asili: ['Ağzım yoruldu.', 'Mmmf! Mmmmf!', 'Aşağı bakma dedim ya!'],
  kuru: ['Oh, tüy gibiyim!', 'Kuruyunca çektim biraz.'],
  takili: ['ÇEK BENİ! ÇEEEK!', 'Lastiği çek, LASTİĞİ!'],
  kurtul: ['Verilmiş sadakam varmış.', 'Bir parça tiftiğim gitti!'],
  cevap: { neseli: ['Hahaha!', 'Bir daha, bir daha!'], korkak: ['Bağırma, duyacak!', 'Eve gitmek istiyorum.'], havali: ['Aman ne komik.', 'Sus da örgün düzelsin.'], sakin: ['Hmm.', 'Olur.'], cesur: ['Hadi hadi hadi!', 'Az konuş, çok zıpla!'], huysuz: ['Of.', 'Bıktım senden.'] },
};
const YABANCI = {   // kısa ve ortak, karaktere özel değil
  en: { f: ['Wheee!', 'Catch me!'], k: ['Nailed it.', 'Still in one piece!'], d: ['Ouch.', 'I meant to do that.'], i: ['I weigh a ton now!'], b: ['Any day now...', 'Still here.'], t: ['RUN!', 'It eats single socks!'], w: ['A pair again!'], basla: ['Stay close, partner.'], capa: ['I got you, go!'], asili: ['Mmmf!'], kuru: ['Light as a feather!'], takili: ['PULL ME OUT!'], kurtul: ['That was close!'] },
  de: { f: ['Juhuuu!', 'Fang mich!'], k: ['Perfekt gelandet.', 'Noch alles dran!'], d: ['Autsch.', 'Das war Absicht.'], i: ['Ich wiege eine Tonne!'], b: ['Heute noch?', 'Ich warte...'], t: ['LAUF!', 'Der frisst einzelne Socken!'], w: ['Wieder ein Paar!'], basla: ['Bleib bei mir!'], capa: ['Ich halte dich, los!'], asili: ['Mmmpf!'], kuru: ['Leicht wie eine Feder!'], takili: ['ZIEH MICH RAUS!'], kurtul: ['Das war knapp!'] },
};
// huya göre yüz: uçuş, konma, düşme, ıslanma, beklerken, ortak gerilirken, tehlike
const YUZ = {
  neseli: { f: 'happy', k: 'happy', d: 'dizzy', i: 'surprised', b: 'neutral', c: 'happy', t: 'scream' },
  korkak: { f: 'scream', k: 'dizzy', d: 'scream', i: 'scream', b: 'scared', c: 'scared', t: 'scream' },
  havali: { f: 'neutral', k: 'happy', d: 'angry', i: 'angry', b: 'neutral', c: 'neutral', t: 'scared' },
  sakin: { f: 'neutral', k: 'neutral', d: 'neutral', i: 'happy', b: 'sleepy', c: 'neutral', t: 'surprised' },
  cesur: { f: 'happy', k: 'happy', d: 'effort', i: 'surprised', b: 'neutral', c: 'effort', t: 'effort' },
  huysuz: { f: 'scared', k: 'neutral', d: 'angry', i: 'angry', b: 'sad', c: 'angry', t: 'scared' },
};

export function kisilikYap(K) {
  const { THREE, c, k } = K; let L = 'tr'; { try { L = JSON.parse(localStorage.getItem('ct-dil') || '"tr"'); } catch { L = localStorage.getItem('ct-dil') || 'tr'; } }
  const V3 = THREE.Vector3, son = {}, rnd = (a, b) => a + Math.random() * (b - a);
  const kisi = [0, 1].map((i) => { const p = KISILIK[k[i].options?.karakter] || KISILIK.corap; return { p, yuz: YUZ[p.huy], dur: 0, bakis: null, kalan: 0, sonra: rnd(2, 4), ifade: null, ifadeT: 0, uctu: false, asili: 0, bekle: rnd(6, 10), face: new V3(), look: new V3(), gerildi: false }; });
  let saat = 0, sessiz = 1.4, basladi = false, tehlikeVar = false, takili = -1, sira = null;

  const katman = document.createElement('div'); katman.setAttribute('aria-hidden', 'true');
  katman.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1'; (document.getElementById('arayuz') || document.body).append(katman);
  const balon = [0, 1].map(() => {
    const e = document.createElement('div'), y = document.createElement('span'), u = document.createElement('i');
    e.style.cssText = 'position:absolute;left:0;top:0;max-width:15em;padding:.38em .75em .46em;border-radius:.8em;background:#fff6e4;color:#33231c;font:800 clamp(15px,2.3vh,25px)/1.12 "CT Dar","Sofia Sans Extra Condensed",sans-serif;text-align:center;text-wrap:balance;box-shadow:0 .16em .5em rgba(3,18,24,.38);outline:.09em dashed rgba(194,58,46,.55);outline-offset:-.24em;opacity:0;visibility:hidden;will-change:transform';
    u.style.cssText = 'position:absolute;left:50%;top:calc(100% - .32em);width:.62em;height:.62em;margin-left:-.31em;background:#fff6e4;transform:rotate(45deg);border-radius:.1em;z-index:-1';
    e.append(u, y); katman.append(e); return { e, y, u, t: 0, sure: 0, k: 0 };
  });
  const uc = new V3(), bas = new V3();

  function sec(liste, ad) { if (!liste?.length) return null; let n = Math.floor(Math.random() * liste.length); if (liste.length > 1 && n === son[ad]) n = (n + 1) % liste.length; son[ad] = n; return liste[n]; }
  function soyle(i, ne, sans = 1, onemli = false) {
    if (!onemli && (sessiz > 0 || Math.random() > sans)) return false;
    const p = kisi[i].p, yab = YABANCI[L], s = sec(yab ? yab[ne] : p[ne] || ORTAK[ne], ne + i); if (!s) return false;
    goster(i, s); if (!yab && !onemli && Math.random() < 0.3) sira = { i: 1 - i, t: 1.5 }; return true;
  }
  function goster(i, s) { const b = balon[i]; b.y.textContent = s; b.t = 0; b.sure = 1.5 + s.length * 0.045; balon[1 - i].sure = Math.min(balon[1 - i].sure, balon[1 - i].t + 0.15); sessiz = b.sure + rnd(3.5, 6.5); }
  const yuzTak = (i, e, t) => { kisi[i].ifade = e; kisi[i].ifadeT = t; };
  const bak = (i, ne, t) => { kisi[i].bakis = ne; kisi[i].kalan = t; };

  // oyunun olay() adları
  function olay(i, a) {
    const q = kisi[i], Y = q.yuz;
    if (a === 'firladi') { q.uctu = true; yuzTak(i, Y.f, 1.4); soyle(i, 'f', 0.4); }
    else if (a === 'kondu' && q.uctu) { q.uctu = false; yuzTak(i, Y.k, 1.7); bak(i, 'kamera', 1.5); soyle(i, 'k', 0.45); }
    else if (a === 'tuttu' || a === 'vardi') q.uctu = false;
    else if (a === 'dustu' || a === 'yuvarlandi') { q.uctu = false; yuzTak(i, Y.d, 2); bak(i, 'kamera', 1.8); soyle(i, 'd', 0.8); }
    else if (a === 'islandi') { yuzTak(i, Y.i, 1.6); bak(i, 'kamera', 1.4); soyle(i, 'i', 0.65); }
    else if (a === 'kurudu') { yuzTak(i, 'happy', 1.2); soyle(i, 'kuru', 0.45); }
    else if (a === 'carpti') { yuzTak(i, 'dizzy', 1.2); }
    else if (a === 'takildi') { yuzTak(i, 'scream', 3); soyle(i, 'takili', 1, true); }
    else if (a === 'kurtuldu') { yuzTak(i, 'dizzy', 1.6); soyle(i, 'kurtul', 1, true); }
  }

  const kov = () => K.ek('kovalama') || K.ek('final') || BOS, BOS = {}, kamP = new V3();
  // s: karaktere giden durum; look, faceTo ve expression burada değişir
  function poz(i, s) {
    const yerel = K.mod() === 'local', o = c[1 - i], b = c[i], dt = kare; kamP.copy(K.kam()[yerel ? i : K.aktif()].k.position);
    const r = sec1(i, { b, o, dt, kam: kamP.clone(), tehlike: kov().yakinlik || 0, tehlikeP: kov().yer || null, taban: s.expression, nisan: b.sapan ? s.look : null });
    s.faceTo = r.faceTo; if (r.look) s.look = r.look; s.expression = r.expression; return s;
  }
  function sec1(i, s) {
    const q = kisi[i], { b, o, dt, kam } = s, hiz = Math.hypot(b.v[0], b.v[2]), kork = s.tehlike || 0, asili = !!b.tut?.g;
    const durgun = (b.yer || asili) && hiz < 0.6 && !b.sapan && !b.uzan && !b.topla; q.dur = durgun ? q.dur + dt : 0; q.asili = asili ? q.asili + dt : 0;
    q.kalan -= dt; q.ifadeT -= dt; if (q.kalan <= 0) q.bakis = null;
    if (b.kazandi) { q.kazandi = (q.kazandi || 0) + dt; if (!q.dedi && q.kazandi > (i ? 1.7 : 0.2)) { q.dedi = true; soyle(i, 'w', 1, true); } return { faceTo: null, look: kam, expression: 'happy' }; }
    let ne = q.bakis, ifade = q.ifadeT > 0 ? q.ifade : null;
    const oIs = o.sapan > 0.05 || o.ucus > 0 || o.topla;
    if (o.sapan > 0.3 && !q.gerildi && (b.tut || b.yer)) { q.gerildi = true; soyle(i, 'capa', 0.3); } else if (!o.sapan) q.gerildi = false;
    if (kork > 0.35) { ne = (saat + i * 0.9) % 2.3 < 0.95 && b.yer ? 'tehlike' : hiz > 1 ? null : 'tehlike'; ifade ||= q.yuz.t; }
    else if (b.sapan) { ne = b.sapan > 0.55 && (q.p.huy === 'korkak' || q.p.huy === 'neseli') ? 'kamera' : null; ifade ||= b.sapan > 0.5 && q.p.huy === 'korkak' ? 'scared' : 'effort'; }
    else if (oIs && (durgun || asili)) { ne = 'ortak'; ifade ||= q.yuz.c; }
    else if (!ne) {
      if (q.dur > 0.45 || asili) ne = q.dur > 4 && (saat + i * 3.1) % 7.5 < 2 ? 'ortak' : 'kamera';
      else if (hiz > 1 && b.yer) { q.sonra -= dt; if (q.sonra <= 0) { bak(i, Math.random() < 0.3 ? 'ortak' : 'kamera', rnd(1.2, 1.8)); q.sonra = rnd(2.6, 5); ne = q.bakis; } }
    }
    if (q.dur > 1.5 && !ifade && !oIs) ifade = q.dur > 14 ? 'sleepy' : b.w > 0.6 && q.p.huy !== 'sakin' ? 'sad' : q.dur > 3 ? q.yuz.b : null;
    if (q.dur > q.bekle && !oIs && kork < 0.2) { q.bekle = q.dur + rnd(14, 22); soyle(i, asili ? 'asili' : 'b', 0.8); } else if (!q.dur) q.bekle = rnd(6, 10);
    let faceTo = null, look = s.nisan || null;
    if (ne === 'kamera') { faceTo = q.face.copy(kam); look = kam; }
    else if (ne === 'ortak') { q.face.set(o.p[0], o.p[1] + 0.7, o.p[2]); faceTo = look = q.face; }
    else if (ne === 'tehlike' && s.tehlikeP) { Array.isArray(s.tehlikeP) ? q.face.fromArray(s.tehlikeP) : q.face.copy(s.tehlikeP); faceTo = look = q.face; }
    const taban = s.taban && s.taban !== 'normal' ? s.taban : null;
    return { faceTo, look, expression: ifade || (taban === 'happy' && b.ucus > 0 ? q.yuz.f : taban) || 'normal' };
  }

  let kare = 1 / 60;
  // kameralar yerleştikten sonra: balonları çorapların başına koy
  function sonra(dt) {
    kare = dt; const gizle = dt === 0 || !!K.ek('acilis')?.kilit(), corap = k, tehlike = kov().yakinlik || 0, takilan = kov().takili ?? -1, W = innerWidth, H = innerHeight, yerel = K.mod() === 'local';
    const gor = [0, 1].map((j) => yerel ? { k: K.kam()[j].k, x: j * W / 2, y: 0, w: W / 2, h: H } : { k: K.kam()[K.aktif()].k, x: 0, y: 0, w: W, h: H });
    if (gizle) dt = 0;
    saat += dt; sessiz -= dt;
    if (!basladi && saat > 1.2 && !gizle) { basladi = true; soyle(0, 'basla', 1, true); }
    if (sira && (sira.t -= dt) <= 0) { const i = sira.i; sira = null; const c = ORTAK.cevap[kisi[i].p.huy]; if (tehlike < 0.35) goster(i, sec(c, 'c' + i)); }
    if (tehlike > 0.35 && !tehlikeVar) { tehlikeVar = true; soyle(Math.random() < 0.5 ? 0 : 1, 't', 1, true); } else if (tehlike > 0.35) { if (sessiz < 0) soyle(Math.random() < 0.5 ? 0 : 1, 't', 1); } else if (tehlike < 0.1) tehlikeVar = false;
    if (takilan !== takili) { if (takilan >= 0) olay(takilan, 'takildi'); else if (takili >= 0) olay(takili, 'kurtuldu'); takili = takilan; }
    for (let i = 0; i < 2; i++) {
      const b = balon[i], g = gor[i]; b.t += dt; let a = b.t < b.sure && !gizle ? 1 : 0;
      if (a && g) {
        corap[i].anchors.hand.getWorldPosition(bas); bas.y += 0.3; uc.copy(bas).project(g.k);
        const uzak = bas.distanceTo(g.k.position); if (uc.z > 1 || Math.abs(uc.x) > 1.15 || Math.abs(uc.y) > 1.25 || uzak > 26 || uzak < 1) a = 0;
        else {
          const w = b.e.offsetWidth, h = b.e.offsetHeight, x = g.x + (uc.x * 0.5 + 0.5) * g.w, y = g.y + (0.5 - uc.y * 0.5) * g.h, X = Math.min(g.x + g.w - w / 2 - 10, Math.max(g.x + w / 2 + 10, x)), Yy = Math.min(g.y + g.h * 0.8, Math.max(g.y + g.h * 0.19 + h, y));
          const s = Math.min(1, b.t / 0.13), zip = s < 1 ? 0.6 + 0.5 * s : 1 + 0.1 * Math.exp(-(b.t - 0.13) * 9) * Math.cos((b.t - 0.13) * 22), kuc = Math.min(1, Math.max(0.85, 9 / uzak));
          b.u.style.transform = `translateX(${Math.max(-w * 0.36, Math.min(w * 0.36, x - X)).toFixed(1)}px) rotate(45deg)`;
          b.e.style.transform = `translate(${(X - w / 2).toFixed(1)}px,${(Yy - h - 8).toFixed(1)}px) scale(${(zip * kuc).toFixed(3)}) rotate(${i ? 1.5 : -1.5}deg)`; b.e.style.transformOrigin = '50% 100%';
        }
      }
      b.k = gizle ? 0 : b.k + (a - b.k) * (1 - Math.exp(-dt * (a ? 30 : 14))); const gorun = b.k > 0.02; b.e.style.visibility = gorun ? 'visible' : 'hidden'; b.e.style.opacity = gorun ? b.k.toFixed(2) : 0;
    }
  }
  return { olay, poz, sonra, soyle: (i, s) => goster(i, s), at() { katman.remove(); } };
}
