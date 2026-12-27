// 4. bölümün finali: HÜPLER 3000 ile üç raunt. 1: ıslak çorap yem olur, ortağı Q ile çeker. 2: hortumuna fön yedirilir. 3: iki çorap kabloya asılıp fişi çeker.
// Harita verisi (yoksa parça hiç kurulmaz):
//   m.final = { basla: bölge id, cp: kayıt yeri id, alan:{c,h}, su:[x,y,z], fon:{agiz,yon,boy,dugme,n}, priz:{p,n}, kablo:{a,b}, hortum:[[x,y,z] x3], govde:{p,yaw}, balon:{p,yaw} }
//   durum.saray burada yazılır: 0 kapalı, HÜPLER sönünce 1. Fön düğmesinin ve kablonun tutamağını bu parça ekler.
// Çevrimiçi: raundu, ağzın yerini ve vuruşları kuran yürütür; "beni kaptı" ve "kurtuldum" kararını herkes kendi çorabı için verir.
import { S } from './fizik.js'; import { YUK } from './duzenek.js'; import { supurgeYap } from './supurge.js'; import { hortumYap } from './hortum.js'; import { isin } from './kamera.js';
const kis = (v, a, b) => v < a ? a : v > b ? b : v, boy = (x, y, z) => Math.hypot(x, y, z), aci = a => Math.atan2(Math.sin(a), Math.cos(a)), yum = t => t * t * (3 - 2 * t), ara = (t, a, b) => yum(kis((t - a) / (b - a), 0, 1)), kar = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const F = {
  OLCEK: .86, UZANMA: 13.5, // başlığın ölçeği, çıkıştan en çok uzandığı yer
  DUZEN: { r1: [1.5, .9], r2: [1.7, 1.05], r3: [3.1, 1.2] }, HAMLE: .46, DINLEN: 1, HAMLE_HIZ: 13, // [dolaşma, derin nefes] süreleri
  EMIS: 6.2, SURUK: 2.3, HAVA: 14, YAKALA: 1.2, ISLAK: .45, // ISLAK: bu kadar ıslak çorap boğazına durur
  AGIZDA: 4, KURU_AGIZDA: 3, CIRPIN: .14, CIRPIN_EN: 1.1, SERSEM: 2.8, YUT: 1.3, VURUS: 2,
  FON_YARI: 2.3, YUDUM: 1.9, DOL: 3.6, FON_IT: 5, FON_KURU: .14, // yudum: bir kapışta yuttuğu süre, dol: torbayı dolduran toplam süre
  ESIK: 2.6, CEK: 3.4, CEK_GERI: 14, // iki kuru 2, tek ıslak 2,3, bir kuru bir ıslak 3,3
  DUSTU: 3, SURE: { gel: 4, dug: 2.8, sis: 5, son: 10 },
};
const YAZI = {
  tr: { gel: 'O homurtu da ne?.. HÜPLER GERİ DÖNDÜ!', r1: 'Boğazına dur!', r2: 'Fönü yedir!', r3: 'Fişini çek!', yem: 'Islan, sonra ağzına yem ol!', islan: 'Kuru çorap boğazından kayıyor, önce ISLAN!', cek: 'Ortağını kaptı, ÇEK!', ben: 'Seni kaptı! Zıpla tuşuyla ÇIRPIN!', iki: 'Kaptı! Öteki çorap ÇEKSİN!', bir: 'Öhö öhö! Bir daha!', dug: 'Hortumu düğüm oldu!', sis: 'Eyvah, balon gibi ŞİŞTİ!', yud: 'Fön boğazına kaçtı, bırakma!', hafif: 'Hafif kaldınız! Biriniz ıslansın.', son: 'FİŞİ ÇEKTİNİZ!', bitti: 'Tekler eşini buldu. Haydi saraya!', bar: 'ÇEK!', bar2: 'ÇIRPIN!', fis: 'ASILIN!',
    i_su: 'Birikintide ıslan', i_yem: 'Ağzının önünde dur, kapsın', i_cek: 'Kapınca Q ile çek', i_dug: 'Fönün düğmesine asıl', i_on: 'HÜPLER’i fönün önüne çek', i_tut: 'Asılı kal, ağzı gelince üflesin', i_kab: 'Zıpla, kabloya asıl', i_bek: 'Ortağın da asılsın' },
  en: { gel: 'What was that growl?.. HÜPLER IS BACK!', r1: 'Choke it!', r2: 'Feed it the hairdryer!', r3: 'Pull the plug!', yem: 'Get wet, then be the bait!', islan: 'A dry sock slips right down, get WET first!', cek: 'It got your partner, PULL!', ben: 'It got you! Mash jump to WRIGGLE!', iki: 'Got one! The other sock must PULL!', bir: 'Cough cough! Once more!', dug: 'Its hose is in a knot!', sis: 'Uh-oh, it blew up like a BALLOON!', yud: 'It is gulping hot air, hold on!', hafif: 'Too light! One of you must get wet.', son: 'PLUG PULLED!', bitti: 'Every single found its pair. To the palace!', bar: 'PULL!', bar2: 'WRIGGLE!', fis: 'HANG ON!',
    i_su: 'Get wet in the puddle', i_yem: 'Stand in front of its mouth', i_cek: 'When it bites, pull with Q', i_dug: 'Hang on the hairdryer button', i_on: 'Lure HÜPLER in front of the dryer', i_tut: 'Hold on until its mouth is there', i_kab: 'Jump and hang on the cable', i_bek: 'Your partner must hang too' },
  de: { gel: 'Was knurrt da?.. HÜPLER IST ZURÜCK!', r1: 'Bleib ihm im Hals stecken!', r2: 'Gib ihm den Föhn!', r3: 'Zieh den Stecker!', yem: 'Mach dich nass und spiel den Köder!', islan: 'Trockene Socken rutschen durch, erst NASS machen!', cek: 'Er hat deinen Partner, ZIEH!', ben: 'Er hat dich! Mit der Sprungtaste ZAPPELN!', iki: 'Geschnappt! Die andere Socke muss ZIEHEN!', bir: 'Hust, hust! Noch einmal!', dug: 'Sein Schlauch hat einen Knoten!', sis: 'Oje, er bläht sich auf wie ein BALLON!', yud: 'Er schluckt heiße Luft, festhalten!', hafif: 'Zu leicht! Einer muss nass sein.', son: 'STECKER GEZOGEN!', bitti: 'Alle Singles sind wieder Paare. Ab in den Palast!', bar: 'ZIEH!', bar2: 'ZAPPEL!', fis: 'HÄNGT EUCH REIN!',
    i_su: 'Mach dich in der Pfütze nass', i_yem: 'Stell dich vor sein Maul', i_cek: 'Wenn er zubeißt, zieh mit Q', i_dug: 'Häng dich an den Föhnknopf', i_on: 'Lock HÜPLER vor den Föhn', i_tut: 'Festhalten, bis sein Maul da ist', i_kab: 'Spring und häng dich ans Kabel', i_bek: 'Dein Partner muss auch ran' },
};
const yazi = a => { let l = 'tr'; try { l = JSON.parse(localStorage.getItem('ct-dil')) || 'tr'; } catch { /* dil kaydı yok */ } return (YAZI[l] || YAZI.tr)[a]; };
const FAZ = ['uyku', 'gel', 'r1', 'dug', 'r2', 'sis', 'r3', 'son', 'bitti'], SONRA = { gel: 'r1', dug: 'r2', sis: 'r3', son: 'bitti' };

export function finalYap(K) {
  const N = K.m.final || (K.dene && globalThis.__final?.(K.m)); if (!N) return null;
  const { THREE, c, D, ses, ui } = K, A = N.alan, Y0 = A.c[1], cpNo = (K.m.checkpoints || []).findIndex(k => k.id === N.cp), bolge = (K.m.zones || []).find(z => z.id === N.basla), kalite = K.ayar?.()?.quality;
  const model = supurgeYap({ THREE, eklenti: K.eklenti, kalite }), G = hortumYap({ THREE, eklenti: K.eklenti, kalite }), kafa = new THREE.Group(); kafa.scale.setScalar(F.OLCEK); kafa.add(model.kafa); K.sahne.add(model.group, G.kok, kafa); for (const a of ['halka', 'icB', 'kablo', 'fis']) model.parca[a].visible = false;
  // kamera ile çorabın arasına giren hortum ve başlık noktalı saydamlaşır
  const uOdak = { value: new THREE.Vector4(0, 0, 0, 0) }, delik = m => { if (m.userData.delik) return; m.userData.delik = true; m.onBeforeCompile = o => { o.uniforms.uOdak = uOdak; o.fragmentShader = o.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uOdak;').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
    { vec3 vp = -vViewPosition; float ko = length( vp ), l = length( uOdak.xyz ), u = dot( vp, uOdak.xyz ) / max( l, 0.001 ), yan = length( vp - uOdak.xyz * ( u / max( l, 0.001 ) ) ), a = smoothstep( 1.2, 2.6, ko ); if ( uOdak.w > 0.5 && u < l - 1.4 ) a = min( a, 0.12 + smoothstep( 0.7, 1.7, yan ) );
      if ( a < 0.99 ) { ivec2 px = ivec2( gl_FragCoord.xy ) & 3; int s = px.x ^ px.y, b = ( ( s & 1 ) << 3 ) | ( ( px.y & 1 ) << 2 ) | ( ( ( s >> 1 ) & 1 ) << 1 ) | ( ( px.y >> 1 ) & 1 ); if ( a < ( float( b ) + 0.5 ) / 16.0 ) discard; } }`); }; m.customProgramCacheKey = () => 'delik'; m.needsUpdate = true; };
  delik(G.hortumMat); delik(G.kabloMat); model.kafa.traverse(o => { for (const m of [].concat(o.material || [])) if (m.isMeshStandardMaterial) delik(m); });
  const dongu = { motor: ses.loop('vacuum', { volume: 0 }), fon: ses.loop('wind', { pos: N.fon.agiz, volume: 0 }) }, sesAyar = (d, v) => d?.set?.(v); sesAyar(dongu.motor, { volume: 0 }); sesAyar(dongu.fon, { volume: 0 });
  // tutamaklar: düğme hep tutulur, kablo yalnız 3. rauntta
  const KA = [...N.kablo.a], KB = [...N.kablo.b], gDugme = { id: 'final_dugme', p: [...N.fon.dugme], r: .7, n: N.fon.n || [-1, 0, 0], kind: 'handle' }, gKablo = { id: 'final_kablo', p: kar(KA, KB, .5), a: [...KA], b: [...KB], r: -99, n: [0, 0, 0], kind: 'rope' }; for (const g of [gDugme, gKablo]) if (!D.G.some(x => x.id === g.id)) D.G.push(g); D.durum.saray = 0;
  const kuran = () => K.kuran(), yerel = i => !c[i].uz, tekli = () => K.mod() === 'solo', ne = m => ui.toast?.(m), y2 = v => Math.round(v * 100) / 100, orta = b => [b.p[0], b.p[1] + .5, b.p[2]], sars = v => { if (K.ayar?.()?.shake !== false) for (const q of K.kam?.() || []) q.sar = Math.max(q.sar || 0, v); };
  const s = { faz: 'uyku', ft: 0, a: 0, hed: 0, sersem: 0, uc: [0, 0, 0], yon: [1, 0, 0], emis: 0, ofke: .3, cik: 0, vur: 0, dol: 0, cek: 0, yud: 0, n: 0, takili: -1, tt: 0, tek: 0, kur: 0, yutT: -1, uyar: false, fon: 0 };
  const O = { takili: -1, yakinlik: 0, yer: s.uc, durum: s, model, G, F, veri: N }, M = [0, 0, 0], cikP = [...N.hortum[0]], girdi = [null, null], sonraki = [], govde = { p: [...N.govde.p], yaw: N.govde.yaw, sis: 0, tilt: 0 };
  let kilitli = null, yollaT = 0, kurT = 0, sesT = 0, tk = -1, sallan = 0, dustu = 0, hafifT = 0, T0 = 0, dugK = 0, anlar = new Set(), once_ = {};
  const raunt = () => s.faz[0] === 'r' ? +s.faz[1] : 0, sahne = () => s.faz in SONRA, agz = () => { for (let i = 0; i < 3; i++) M[i] = s.uc[i] + s.yon[i] * .95; return M; }, dugmede = b => b.tut?.g === gDugme, kabloda = b => b.tut?.g === gKablo;
  const alanda = b => Math.abs(b.p[0] - A.c[0]) < A.h[0] + 2 && Math.abs(b.p[2] - A.c[2]) < A.h[2] + 2 && b.p[1] > Y0 - 1.5 && b.p[1] < Y0 + 7, renk = i => { const r = ui.selection?.[i]?.renk; return typeof r === 'string' && r[0] === '#' ? r : ['#e07a5f', '#3d7f8c'][i]; }, bekleyen = i => tekli() && i !== K.aktif();
  const disari = j => { const e = N.hortum[j], x = (e[0] - A.c[0]) / A.h[0], z = (e[2] - A.c[2]) / A.h[2]; return Math.abs(x) >= Math.abs(z) ? [Math.sign(x), 0, 0] : [0, 0, Math.sign(z)]; };

  // ---------- raunt akışı
  function sifir() { s.a = 0; s.vur = 0; s.dol = 0; s.cek = 0; s.yud = 0; s.sersem = 1.6; s.takili = O.takili = -1; s.kur = 0; s.yutT = -1; s.hed = 0; kilitli = null; dustu = 0; }
  function faz(f, sessiz) { if (s.faz === f) return; s.faz = f; s.ft = 0; anlar = new Set(); sifir(); if (sahne()) for (const b of c) if (!b.uz) { b.sapan = 0; }
    if (f === 'gel') { ses.play('robot_bip', { pos: N.hortum[0], rate: .5 }); ne(yazi('gel')); } else if (f === 'r1') ne(yazi('yem')); else if (f === 'dug') { ne(yazi('dug')); s.cik = 1; ses.play('twang', { pos: s.uc, rate: .5, volume: 1.4 }); } else if (f === 'sis') { for (const b of c) if (!b.uz && dugmede(b)) b.tut = null; ne(yazi('sis')); ses.play('vacuum_suck', { pos: s.uc, rate: .55, volume: 1.4 }); }
    else if (f === 'son') { ne(yazi('son')); for (const b of c) if (!b.uz && kabloda(b)) { b.tut = null; b.v = [N.priz.n[0] * 2, 3, 0]; } }
    else if (f === 'bitti') { ne(yazi('bitti')); ses.play('unlock', {}); }
    if (!sessiz) yolla(true); }
  const an = (t, ad, f) => { if (s.ft >= t && !anlar.has(ad)) { anlar.add(ad); f(); } };
  function vurus() { if (!kuran() || s.faz !== 'r1') return; s.vur++; if (s.vur >= F.VURUS) sonraki.push([1.1, () => s.faz === 'r1' && faz('dug')]); else { ne(yazi('bir')); s.cik = 1; } yolla(true); }

  // ---------- iletiler
  const yolla = hemen => { if (!kuran() || !hemen && yollaT > 0) return; yollaT = .11; K.yolla({ d: [FAZ.indexOf(s.faz), y2(s.ft), y2(s.a), s.hed, y2(s.sersem), s.cik, s.vur, y2(s.dol), y2(s.cek), y2(s.yud), s.n, s.uc.map(y2), s.yon.map(y2)] }); };
  function al(o) {
    if (!o || typeof o !== 'object') return; const i = c[0].uz ? 0 : 1; if (o.z === 1 && Number.isFinite(o.n) && !kuran()) s.n = o.n;
    if (Array.isArray(o.d) && !kuran()) { const [f, ft, a, hed, sr, cik, vur, dol, cek, yud, n, uc, yon] = o.d; if (n !== s.n || !FAZ[f] || !Array.isArray(uc) || !Array.isArray(yon)) return; const yeni = FAZ[f] !== s.faz; if (yeni) faz(FAZ[f], true); if (yeni || Math.abs(ft - s.ft) > .4) s.ft = ft; if (vur > s.vur && s.faz === 'r1' && vur < F.VURUS) ne(yazi('bir')); if (yud > 0 && s.yud <= 0) yudum();
      s.a = Math.abs(a - s.a) > .25 ? a : s.a + (a - s.a) * .3; s.hed = hed === 1 ? 1 : 0; s.sersem = sr; s.cik = kis(cik | 0, 0, N.hortum.length - 1); s.vur = vur; s.dol = dol; s.cek = cek; s.yud = yud; const u = boy(uc[0] - s.uc[0], uc[1] - s.uc[1], uc[2] - s.uc[2]), k = u > 5 ? 1 : .3; for (let e = 0; e < 3; e++) { s.uc[e] += (uc[e] - s.uc[e]) * k; s.yon[e] += (yon[e] - s.yon[e]) * k; } }
    if (o.y === 1) tak(i, true, +o.t || F.AGIZDA); if (o.b === 1 && s.takili === i) kurtul(i, true, o.h === 1); if (o.g === 1) { if (s.takili !== i) tak(i, true, 0); yut(true); }
    if (o.k !== undefined && s.takili >= 0) s.kur = kis(+o.k || 0, 0, 1); if (o.c === 1 && s.takili >= 0 && yerel(s.takili) && s.yutT < 0) kurtul(s.takili);
  }

  // ---------- kapma, kurtarma, yutma
  function tak(i, uzaktan, sure) {
    if (s.takili >= 0 || !raunt() && !uzaktan) return; const b = c[i], isl = b.w >= F.ISLAK; s.takili = O.takili = i; s.tek = 0; s.kur = 0; s.sersem = 0; s.yud = 0; s.yutT = -1; s.tt = sure ?? (isl ? F.AGIZDA : F.KURU_AGIZDA);
    if (!uzaktan) { Object.assign(b, { tut: null, sapan: 0, topla: 0, toplaY: null, ucus: 0, uzan: null, v: [0, 0, 0], yer: false, zemin: null }); K.yolla({ y: 1, t: s.tt }); }
    ses.play('vacuum_caught', { pos: s.uc }); ses.play('sock_scared', { pos: s.uc }); sars(.45); ne(s.faz === 'r1' && !isl ? yazi('islan') : yazi(K.mod() === 'local' ? 'iki' : K.mod() === 'online' && yerel(i) ? 'ben' : 'cek'));
  }
  function kurtul(i, uzaktan, h) {
    if (s.takili !== i) return; const b = c[i], o = c[1 - i], vur = uzaktan ? h : s.faz === 'r1' && b.w >= F.ISLAK; s.takili = O.takili = -1; s.kur = 0; s.sersem = F.SERSEM; s.a = 0; s.yutT = -1; if (tekli() && s.hed !== i) s.hed = i;
    model.oksur(vur ? 26 : 12); ses.play('peg', { pos: s.uc, volume: 1.4 }); ses.play('twang', { pos: s.uc }); ses.play('sock_happy', { pos: s.uc }); sars(vur ? .6 : .3); if (vur) { G.yumru(1, -.8, 1.1); sonraki.push([.35, () => { model.oksur(20); G.yumru(1, -.8, .8); ses.play('robot_carp', { pos: s.uc, rate: .6 }); }]); }
    if (!uzaktan) { let x = o.p[0] - b.p[0], z = o.p[2] - b.p[2]; if (!alanda(o)) { x = A.c[0] - b.p[0]; z = A.c[2] - b.p[2]; } const l = Math.hypot(x, z) || 1, hz = kis(l * 1.3, 4, 9); b.v = [x / l * hz, 6.5, z / l * hz]; b.ucus = .4; b.sers = 0; b.yer = false; K.yolla({ b: 1, h: vur ? 1 : 0 }); } if (vur) vurus(); if (kuran()) yolla(true);
  }
  function yut(uzaktan) { if (s.takili < 0 || s.yutT >= 0) return; s.yutT = 0; const r = renk(s.takili); ses.play('vacuum_suck', { pos: s.uc, volume: 1.3, rate: 1.2 }); sonraki.push([.32, () => { G.yumru(1, -.75, 1.5); model.yut(r); ses.play('vacuum_caught', { pos: s.uc, rate: .7 }); }]); if (!uzaktan) K.yolla({ g: 1 }); }
  function yudum() { ses.play('vacuum_suck', { pos: s.uc, rate: .7, volume: 1.3 }); ne(yazi('yud')); sars(.25); }

  // ---------- hortumun başı: dolaş, derin nefes, hamle, soluklan
  const fonda = p => { const f = N.fon, x = p[0] - f.agiz[0], y = p[1] - f.agiz[1], z = p[2] - f.agiz[2], u = x * f.yon[0] + y * f.yon[1] + z * f.yon[2]; return u > -.6 && u < f.boy && boy(x - f.yon[0] * u, y - f.yon[1] * u, z - f.yon[2] * u) < F.FON_YARI ? 1 - .55 * kis(u / f.boy, 0, 1) : 0; };
  function hedefSec() { // kuran seçer: işinin başında asılı duran en son hedeftir, 1. rauntta yem öne geçer, 3. rauntta sırayla
    const puan = i => { const b = c[i]; if (!alanda(b)) return 99; let p = boy(b.p[0] - s.uc[0], b.p[1] - s.uc[1], b.p[2] - s.uc[2]); if (dugmede(b)) p += 40; if (bekleyen(i)) p += 30; if (s.faz === 'r1' && b.w >= F.ISLAK) p -= 8; if (i !== s.hed) p += 1.5; return p; };
    const h = puan(1 - s.hed) < puan(s.hed) ? 1 - s.hed : s.hed; if (puan(h) >= 99) return false; s.hed = h; return true;
  }
  function baslik(dt) {
    const E = cikP, T = D.t, hE = N.hortum[s.cik], d0 = disari(s.cik); for (let i = 0; i < 3; i++) E[i] += (hE[i] - E[i]) * Math.min(1, dt * 2.6);
    const ic = [-d0[0], 0, -d0[2]], yan = [ic[2], 0, -ic[0]], yer = (u, y, e = 0) => [E[0] + ic[0] * u + yan[0] * e, Y0 + y, E[2] + ic[2] * u + yan[2] * e], b = c[s.hed], t = orta(b), dx = t[0] - E[0], dy = t[1] - E[1], dz = t[2] - E[2], d = boy(dx, dy, dz) || 1; let h, bak = t, v = 7, em = .2, of = .5;
    if (s.faz === 'uyku') { h = yer(-3, -14); em = of = 0; v = 40; }
    else if (s.faz === 'gel') { const k = ara(s.ft, .5, 2.4), k2 = ara(s.ft, 2.4, 3.1); h = yer(-2.4 + 3.6 * k2, -9 + 15 * k - 2.2 * k2, Math.sin(s.ft * 3) * .9 * (1 - k2)); bak = [A.c[0], Y0 + 3 + 5 * (1 - k), A.c[2]]; v = 22; em = k2; of = 1; }
    else if (s.faz === 'dug') { h = yer(1.6 + Math.sin(T * 17) * .5, 3.2 + Math.sin(T * 23) * .5, Math.cos(T * 14) * .9); bak = G.dugumYer.toArray(); em = .1; of = .2; v = 12; }
    else if (s.faz === 'sis') { h = yer(1.5 + Math.sin(T * 11) * .3, 3.6 + ara(s.ft, 1, 3), Math.sin(T * 8) * .6); bak = [govde.p[0], govde.p[1] + 4, govde.p[2]]; em = .1; of = 0; v = 6; }
    else if (s.faz === 'son') { const k = ara(s.ft, 1, 1.8); h = k <= 0 ? [...s.uc] : [govde.p[0] - 3 * Math.sin(T * 9), govde.p[1] - 3 + Math.sin(T * 12) * 2, govde.p[2] + 3 * Math.cos(T * 10)]; bak = [h[0] + Math.sin(T * 13) * 4, h[1] - 2, h[2] + Math.cos(T * 11) * 4]; em = 0; of = 0; v = 45; }
    else if (s.faz === 'bitti') { h = [govde.p[0] + 3, govde.p[1] + 1.2, govde.p[2]]; bak = [h[0] + 3, h[1] - 2, h[2]]; em = of = 0; v = 45; }
    else if (s.takili >= 0) { const k = s.yutT >= 0 ? kis(s.yutT / F.YUT, 0, 1) : 0; h = yer(3.2, 3.2 + Math.sin(T * 17) * .4 + Math.sin(k * Math.PI) * 2.5, Math.sin(T * 13) * .6); bak = k ? yer(6, 3 + 9 * Math.sin(k * Math.PI)) : orta(c[1 - s.takili]); em = s.yutT > F.YUT / 2 ? .2 : .9; of = 1; v = 7; }
    else if (s.yud > 0) { const f = N.fon, w = Math.sin(T * 26) * .12; h = [f.agiz[0] + f.yon[0] * 3 + w, f.agiz[1] + .1 + Math.abs(Math.sin(T * 9)) * .15, f.agiz[2] + f.yon[2] * 3 + w]; bak = f.agiz; em = 1; of = .1; v = 9; }
    else if (s.sersem > 0) { h = yer(1.8, 2 + Math.abs(Math.sin(T * 9)) * .5, Math.sin(T * 5) * .8); bak = [h[0] + ic[0] * 4 + Math.sin(T * 7) * 3, Y0 + .6, h[2] + ic[2] * 4 + Math.cos(T * 7) * 3]; em = 0; of = .1; v = 5; }
    else {
      const [DOL, NEF] = F.DUZEN[s.faz], var_ = alanda(b) && K.cp() > cpNo, on = kis(d - 3.4, 1.6, F.UZANMA); h = yer(2.4, 3.2 + Math.sin(T * 2.2) * .4, Math.sin(T * 1.6) * 2.5);
      if (!var_) { s.a = Math.min(s.a, DOL * .6); bak = yer(9, 2, Math.sin(T * .9) * 6); of = .6; }
      else if (s.a < DOL) { const g = Math.min(F.UZANMA - 1, Math.max(1.6, d - 4.6)), sal = Math.sin(T * 3.1) * 1; h = [E[0] + dx / d * g + yan[0] * sal, Math.max(Y0 + 1.1, t[1] + .8 + Math.sin(T * 2.2) * .3), E[2] + dz / d * g + yan[2] * sal]; s.a += dt; em = .28; v = 6; if (s.a >= DOL && kuran() && boy(t[0] - s.uc[0], t[1] - s.uc[1], t[2] - s.uc[2]) > 7.8) s.a = DOL - .1; kilitli = null; }
      else { s.a += dt; const k = s.a - DOL; if (k < NEF) { const g = Math.min(F.UZANMA - 1, Math.max(.8, d - 4.6)); h = [E[0] + dx / d * g, Math.max(Y0 + 1.7, t[1] + 1.2), E[2] + dz / d * g]; em = .35 + .65 * k / NEF; of = 1; kilitli = null; }
        else if (k < NEF + F.HAMLE) { if (!kilitli) kilitli = [...t]; const X = kilitli[0] - E[0], Y = kilitli[1] - E[1], Z = kilitli[2] - E[2], q = boy(X, Y, Z) || 1, g = Math.min(F.UZANMA, q - 1); h = [E[0] + X / q * g, Math.max(Y0 + .75, E[1] + Y / q * g), E[2] + Z / q * g]; bak = kilitli; em = 1; of = 1; v = F.HAMLE_HIZ; }
        else { em = .1; of = .5; v = 4; h = yer(Math.min(on, 4), 2.6); if (k > NEF + F.HAMLE + F.DINLEN) { s.a = 0; if (kuran()) { if (s.faz !== 'r1') s.cik = (s.cik + 1) % N.hortum.length; if (s.faz === 'r3' && !tekli() && alanda(c[1 - s.hed])) s.hed = 1 - s.hed; else hedefSec(); yolla(true); } } } }
      if (kuran() && s.a < DOL * .5 && s.faz !== 'r3') hedefSec(); else if (kuran() && !alanda(b)) hedefSec();
    }
    s.emis += (em - s.emis) * Math.min(1, dt * 9); s.ofke += (of - s.ofke) * Math.min(1, dt * 6); const U = [h[0] - s.uc[0], h[1] - s.uc[1], h[2] - s.uc[2]], l = boy(...U), ad = Math.min(l, v * dt * kis(l / .8, .15, 1)); if (l > 1e-4) for (let i = 0; i < 3; i++) s.uc[i] += U[i] / l * ad;
    const x = bak[0] - s.uc[0], y = bak[1] - s.uc[1], z = bak[2] - s.uc[2], r = boy(x, y, z) || 1, k = Math.min(1, dt * 9); s.yon[0] += (x / r - s.yon[0]) * k; s.yon[1] += (Math.max(y / r, s.uc[1] < Y0 + 1.4 && s.uc[1] > Y0 - 1 ? -.2 : -.8) - s.yon[1]) * k; s.yon[2] += (z / r - s.yon[2]) * k; const n = boy(...s.yon) || 1; for (let i = 0; i < 3; i++) s.yon[i] /= n;
  }
  const yuk = () => c.reduce((a, b) => a + (kabloda(b) ? YUK(b.w) : 0), 0);
  function kurallar(dt) { // kuran karar verir, öteki aynı adımı tahmin olarak yürütür
    const basili = c.some(dugmede); s.fon += ((basili && s.faz !== 'uyku' ? 1 : 0) - s.fon) * Math.min(1, dt * 5);
    if (s.faz === 'r2' && s.takili < 0) {
      if (s.yud > 0) { if (basili) { s.yud -= dt; s.dol = Math.min(1, s.dol + dt / F.DOL); if (Math.random() < dt * 7) G.yumru(1, -.9, .8); if (s.yud <= 0) { s.sersem = 1.8; s.a = 0; } } else { s.yud = 0; s.sersem = .8; s.a = 0; } if (kuran() && s.dol >= 1) faz('sis'); }
      else if (kuran() && s.fon > .6 && s.sersem <= 0 && s.a > F.DUZEN.r2[0] * .5 && s.a < F.DUZEN.r2[0] + F.DUZEN.r2[1] + F.HAMLE + .1 && fonda(agz())) { s.yud = F.YUDUM; s.a = 0; yudum(); yolla(true); }
    }
    if (s.faz === 'r3') { const y = yuk(), iki = c.every(kabloda); if (y >= F.ESIK && s.takili < 0) { s.cek = Math.min(1, s.cek + dt / F.CEK); if (Math.random() < dt * (2 + 14 * s.cek)) G.kivilcim(new THREE.Vector3(...N.priz.p), 3, 4); if (Math.random() < dt * 3) ses.play('sock_effort', { pos: c[0].p, volume: .7 }); if (kuran() && s.cek >= 1) faz('son'); } else s.cek = Math.max(0, s.cek - dt / F.CEK_GERI); hafifT = iki && y < F.ESIK ? hafifT + dt : 0; if (hafifT > .7) { hafifT = -4; ne(yazi('hafif')); } }
    gKablo.r = s.faz === 'r3' ? .7 : -99; if (s.faz !== 'r3') for (const b of c) if (!b.uz && kabloda(b)) b.tut = null; const es = s.faz === 'r3' ? .17 * yuk() + .25 * s.cek : 0; esne += (es - esne) * Math.min(1, dt * 6); gKablo.a[1] = KA[1] - esne; gKablo.b[1] = KB[1] - esne * .6; gKablo.p[1] = (gKablo.a[1] + gKablo.b[1]) / 2;
    if (kuran() && raunt()) { dustu = c.every(b => b.p[1] < Y0 - 1.6 && !b.tut?.g && b.yer) ? dustu + dt * (c.some(b => b.p[1] < Y0 - 3) ? 1 : .5) : 0; /* hemen alttaki çekmecede geri tırmanacak kadar süre var */ if (dustu > F.DUSTU) { dustu = 0; K.don(); } }
  }
  let esne = 0;

  // ---------- sahneler: gövdenin yeri ve anları
  function govdeAdim(dt) {
    const B = N.balon, g = govde, t = s.ft;
    if (s.faz === 'uyku' || s.faz === 'gel' || s.faz === 'r1' || s.faz === 'dug') { g.p = [...N.govde.p]; g.yaw = N.govde.yaw; g.sis = 0; g.tilt = 0; }
    else if (s.faz === 'r2') g.sis += (.22 * s.dol - g.sis) * Math.min(1, dt * 3);
    else if (s.faz === 'sis') { const k = ara(t, .2, 3.6), P = N.govde.p; g.p = [P[0] + (B.p[0] - P[0]) * ara(t, 0, 2.2), P[1] + (B.p[1] - P[1]) * k + Math.sin(k * Math.PI) * 1.5, P[2] + (B.p[2] - P[2]) * ara(t, 0, 2.4)]; g.yaw = N.govde.yaw + aci(B.yaw - N.govde.yaw) * k; g.sis = .22 + .78 * ara(t, 0, 2.8) + Math.sin(t * 9) * .03; g.tilt = Math.sin(t * 4) * .15; }
    else if (s.faz === 'r3') { const T = D.t; g.p = [B.p[0] + Math.sin(T * .7) * .5, B.p[1] + Math.sin(T * 1.1) * .7, B.p[2] + Math.sin(T * .5) * 1.2]; g.yaw = B.yaw + Math.sin(T * .6) * .12; g.sis = 1; g.tilt = Math.sin(T * 1.1 + 1) * .07 + .05 * s.cek * Math.sin(T * 30); }
    else if (s.faz === 'son') {
      const u = t - 1.1, U = 3.9; if (u < 0) { g.tilt = Math.sin(t * 40) * .06; g.sis = 1 + .06 * Math.sin(t * 30); } else if (u < U) { const k = u / U, a = k * k * 26 + k * 6, r = 6.5 * Math.sin(Math.min(1, k * 1.15) * Math.PI) + 1.2 * k; g.p = [B.p[0] - 1 + Math.cos(a) * r * .55, B.p[1] + 4 * k + Math.sin(a * .7) * 3 * (1 - k * .4), B.p[2] + Math.sin(a) * r * 1.5]; g.yaw = B.yaw + a * 1.3; g.tilt = Math.sin(a) * .7; g.sis = 1 - .62 * k + .09 * Math.sin(t * 45); }
      an(.5, 'fis', () => { ses.play('peg', { pos: N.priz.p, volume: 1.6, rate: .7 }); ses.play('twang', { pos: N.priz.p, rate: .7, volume: 1.4 }); G.fisCek(new THREE.Vector3(...N.priz.n)); G.kivilcim(new THREE.Vector3(...N.priz.p), 40, 7); sars(.7); }); // önce kamera prize yetişir
      an(1.1, 'vuu', () => ses.play('vacuum_suck', { pos: g.p, rate: .5, volume: 1.4 })); an(1.1 + U - .5, 'nefes', () => ses.play('countdown', { pos: g.p })); if (u >= U - .45 && u < U) g.sis += .5 * (u - U + .45);
      an(1.1 + U, 'pat', () => { const p = new THREE.Vector3(g.p[0], g.p[1] + 5, g.p[2]), sy = K.m.goal?.c || A.c; g.vy = 3; G.patla(p); model.puf(p, 26, 5); G.kivilcim(p, 30, 14); G.sac(p, (i, rn) => { if (i % 3 === 2) return [A.c[0] - A.h[0] + 1 + rn() * 2.4, Y0 + .45, A.c[2] + (rn() * 2 - 1) * (A.h[2] - 1.5)]; const a = rn() * 6.28; return [sy[0] + Math.cos(a) * 3.6, sy[1] + .3, sy[2] + Math.sin(a) * 4.6]; }); sars(1); for (const [ad, r] of [['land_hard', .5], ['twang', .5], ['launch_wet', .6]]) ses.play(ad, { pos: p, rate: r, volume: 1.6 }); });
      an(1.1 + U + .9, 'sev', () => ses.play('sock_happy', {})); an(1.1 + U + 1.7, 'sev2', () => ses.play('sock_happy', { rate: 1.25 })); an(1.1 + U + 2.6, 'saray', () => ses.play('cekmece_kay', { pos: K.m.goal?.c }));
      if (u >= U) dus(dt);
    } else if (s.faz === 'bitti') dus(dt); if (s.faz === 'bitti' || s.faz === 'son' && t > 7.6) D.durum.saray = Math.min(1, (D.durum.saray || 0) + dt / 1.6);
  }
  function dus(dt) { const g = govde; g.sis = 0; g.vy = (g.vy ?? 0) - 24 * dt; g.p[1] += g.vy * dt; if (g.p[1] <= 0) { if (g.vy < -6) ses.play('land_hard', { pos: g.p, rate: .6, volume: 1.4 }); g.p[1] = 0; g.vy = 0; } g.tilt += ((g.p[1] > 0 ? .5 : .12) - g.tilt) * Math.min(1, dt * 4); }

  // ---------- çizim
  const V = p => new THREE.Vector3(p[0], p[1], p[2]), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _u = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _m = new THREE.Matrix4(), YK = new THREE.Vector3(0, 1, 0), SIF = new THREE.Vector3(); let balonK = 0, sonBoy = 0;
  const yerelden = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(model.group.matrixWorld);
  function hortumYol() {
    const P = yerelden(0, 2.02, 3.5), P1 = yerelden(0, 2.3, 6), E = cikP, d = disari(s.cik), u = V(s.uc), y = V(s.yon), ense = u.clone().addScaledVector(y, -1.1), W = new THREE.Vector3(A.c[0] - A.h[0] - 17, Y0 + 3.5, E[2] + d[2] * 3), k = balonK, yk = Math.max(0, s.uc[1] - Y0);
    const A1 = P.clone().lerp(W, .35).setY(Y0 * .3), A2 = P.clone().lerp(W, .8).setY(Y0 * .72), kose = V(E).addScaledVector(V(d), 2.6).setY(Y0 + 5.4 + yk * .35), sal = Math.min(3.6, ense.distanceTo(kose) * .4), En = ense.clone().addScaledVector(y, -sal); En.y = Math.max(En.y + .8, Y0 + 1.1);
    if (k > 0) { A1.lerp(P1.clone().lerp(kose, .3).add(_v.set(0, -1.6, 0)), k); A2.lerp(P1.clone().lerp(kose, .6).add(_v.set(0, -.8, 1)), k); W.lerp(P1.clone().lerp(kose, .85), k); }
    if (s.faz === 'son' && s.ft > 1 || s.faz === 'bitti') { const n = [P, P1]; for (const f of [.3, .6, .85]) n.push(P1.clone().lerp(ense, f).add(_v.set(0, -1.5 * Math.sin(f * 3.14), 0))); n.push(ense); return n; }
    return [P, P1, A1, A2, W, kose, En, ense];
  }
  const kabloYer = () => { const [p, n] = [V(N.priz.p), V(N.priz.n)], z = N.hortum[2][2], y = Math.sign(z - A.c[2]) || 1, f = yerelden(0, .9, -3.5), g = N.govde.p; return [p, p.clone().addScaledVector(n, 1.8), new THREE.Vector3(p.x + n.x * 3, Y0 + .16, p.z + y * 2), new THREE.Vector3(p.x + n.x * 6, Y0 + .16, (p.z + z) / 2), new THREE.Vector3(p.x + n.x * 6, Y0 + .16, z - y * 1.4), new THREE.Vector3(p.x + n.x * 6.3, Y0 - 2, z + y * .1), new THREE.Vector3(p.x + n.x * 7, Y0 * .4, z + y * .6), new THREE.Vector3(p.x + n.x * 12, .16, z + y * .5), new THREE.Vector3(g[0] - 6, .16, (z + g[2]) / 2), new THREE.Vector3(f.x - 2, .2, f.z), f]; };
  const kabloGergin = () => { const p = V(N.priz.p), n = V(N.priz.n), a = V(gKablo.a), b = V(gKablo.b), f = yerelden(0, .9, -3.5), m = a.clone().lerp(yerelden(0, .4, 1), .5); m.y -= .8; const asi = c.map((x, i) => kabloda(x) ? x.tut.s : null).filter(v => v !== null).sort((x, y) => y - x), L = [p, p.clone().addScaledVector(n, 1.7), b]; for (const h of asi) if (h > .04 && h < .96) L.push(b.clone().lerp(a, 1 - h).add(_v.set(0, -.1, 0))); L.push(a, m, yerelden(0, .3, .5), f); return L; };

  // sol üstte HÜPLER'in fiş göstergesi, ortada kurtarma çubuğu, kenarda saldırı uyarısı
  const kap = document.createElement('div'); kap.style.cssText = 'position:fixed;inset:0;z-index:9;pointer-events:none;color:#fff1dc;font:800 clamp(15px,1.75vw,32px)/1 "CT Dar",sans-serif;text-shadow:0 .08em .2em #031218cc';
  kap.innerHTML = '<div data-a="ust" style="position:absolute;left:2.2%;top:3.2%;opacity:0;transition:opacity .4s"><div style="display:flex;gap:.55em;align-items:center"><span style="color:#ffc233">HÜPLER 3000</span><span data-a="can" style="display:flex;gap:.28em"></span></div><div data-a="is" style="margin-top:.28em;font-size:1.5em"></div><div data-a="dis" style="margin:.35em 0 0;width:9em;height:.5em;border-radius:1em;background:#062229d9;border:.09em solid #fff1dc;overflow:hidden"><i data-a="dol" style="display:block;height:100%;width:0;background:#ffc233"></i></div></div>'
    + '<div data-a="kurt" style="position:absolute;left:50%;top:60%;transform:translateX(-50%);text-align:center;display:none;font-size:1.5em"><div data-a="ky"></div><div style="margin:.3em auto 0;width:8em;height:.55em;border-radius:1em;background:#062229d9;border:.09em solid #fff1dc;overflow:hidden"><i data-a="kb" style="display:block;height:100%;width:0;background:#ffc233"></i></div><div style="margin:.16em auto 0;width:8em;height:.16em;border-radius:1em;background:#0622298c;overflow:hidden"><i data-a="kz" style="display:block;height:100%;width:100%;background:#e23f28"></i></div></div>'
    + [0, 1].map(i => `<div data-a="uy${i}" style="position:absolute;width:2.4em;height:2.4em;margin:-1.2em;border-radius:50%;background:#e23f28;border:.14em solid #fff1dc;display:none;font-size:1.3em;line-height:2.4em;text-align:center">!</div>`).join('');
  document.body.append(kap); const H = Object.fromEntries([...kap.querySelectorAll('[data-a]')].map(e => [e.dataset.a, e])); H.can.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="M7 1v6M17 1v6" stroke="#fff1dc" stroke-width="3" stroke-linecap="round"/><path d="M4 7h16v5a8 8 0 0 1-16 0z" fill="#e23f28" stroke="#fff1dc" stroke-width="2"/><path d="M12 20v4" stroke="#fff1dc" stroke-width="3"/></svg>'.repeat(3); const kon = (e, a, v) => { if (e['_' + a] !== v) { e['_' + a] = v; if (a === 'text') e.textContent = v; else e.style[a] = v; } };
  function gosterge(dt) {
    const r = raunt(), bit = { dug: 1, r2: 1, sis: 2, r3: 2, son: 3, bitti: 3 }[s.faz] || 0; kon(H.ust, 'opacity', r ? '1' : '0'); [...H.can.children].forEach((e, i) => kon(e, 'opacity', i < 3 - bit ? '1' : '.22')); if (r) { kon(H.is, 'text', yazi(s.faz)); kon(H.dol, 'width', Math.round((r === 1 ? s.vur / F.VURUS : r === 2 ? s.dol : s.cek) * 100) + '%'); }
    const v = s.takili >= 0 && s.yutT < 0; kon(H.kurt, 'display', v ? '' : 'none'); if (v) { kon(H.ky, 'text', yazi(K.mod() === 'online' && yerel(s.takili) ? 'bar2' : 'bar')); H.ky.style.transform = `scale(${1 + .09 * Math.sin(D.t * 14)})`; H.kb.style.width = s.kur * 100 + '%'; H.kz.style.width = kis(s.tt / F.AGIZDA, 0, 1) * 100 + '%'; }
  }
  function uyari(i, q, yari) { // ağız derin nefes alırken kadrajda değilse, geldiği yanı gösterir
    const e = H['uy' + i], [DOL, NEF] = F.DUZEN[s.faz] || [9, 9], v = raunt() && s.takili < 0 && s.sersem <= 0 && s.yud <= 0 && s.a > DOL && s.a < DOL + NEF + F.HAMLE; let g = false; if (v) { _v.set(...s.uc).applyMatrix4(q.k.matrixWorldInverse); const arka = _v.z > 0; _v.applyMatrix4(q.k.projectionMatrix); let x = _v.x, y = _v.y; if (arka) { x = -x; y = -y; } if (arka || Math.abs(x) > .92 || Math.abs(y) > .92) { g = true; const k = .86 / Math.max(Math.abs(x), Math.abs(y), .01); x *= k; y *= k; const W = yari ? innerWidth / 2 : innerWidth; e.style.left = (yari ? i * W : 0) + (x * .5 + .5) * W + 'px'; e.style.top = (.5 - y * .5) * innerHeight + 'px'; e.style.transform = `scale(${1 + .18 * Math.sin(D.t * 22)})`; } } kon(e, 'display', g ? '' : 'none');
  }
  // sahne kadrajları: [yer, bakış]
  function kadraj() {
    const t = s.ft, C = A.c, ic = -Math.sign(disari(0)[0]) || 1, a = V(cikP); if (s.faz === 'gel') return [new THREE.Vector3(C[0] + ic * 3.4, Y0 + 2.4 + t * .35, cikP[2] + 6.5 - t * .7), new THREE.Vector3(a.x + ic * ara(t, 2.2, 3) * 1.4, Y0 + ara(t, .3, 2) * 4.2, a.z)];
    if (s.faz === 'dug') { const p = G.dugumYer; return [new THREE.Vector3(C[0] + ic * 1.5, Y0 + 6.5, p.z + 7), p.clone().lerp(V(s.uc), .3)]; }
    if (s.faz === 'sis') { const p = V(govde.p); p.y += 5 * govde.sis + 1; p.y = Math.max(p.y, Y0 - 13); return [new THREE.Vector3(C[0] + ic * 4 * ara(t, 1, 3), Y0 + 5.6, C[2] - 1.5), p]; }
    if (s.faz === 'son') { const pr = V(N.priz.p), n = V(N.priz.n), yk = [pr.clone().addScaledVector(n, 6).add(_v.set(0, 1.2, 4)), pr.clone().addScaledVector(n, .8)], g = V(govde.p); g.y = Math.max(g.y + 4, Y0 + 3); const uz = [new THREE.Vector3(C[0] + ic * 5, Y0 + 5.6, C[2] - 1.5), g]; if (t < 1.05) return yk; if (t < 5.2) { s.gz = g; return uz; } const gl = V(K.m.goal?.c || C), k = ara(t, 6.6, 8.4), b = (s.gz || g).clone(); return [uz[0].clone().lerp(new THREE.Vector3(gl.x + ic * 7, Math.max(gl.y, Y0) + 10, gl.z - 6.5), k), b.lerp(gl, k)]; }
    return null;
  }

  function yerles() { const e = N.hortum[0]; s.uc.splice(0, 3, e[0] + disari(0)[0] * 3, Y0 - 14, e[2] + disari(0)[2] * 3); cikP.splice(0, 3, ...e); } yerles(); if (K.dene) globalThis.__fin = O;
  return Object.assign(O, {
    once(i, g, dt) {
      girdi[i] = { ...g }; const b = c[i], m = agz(); if (s.takili === i) { // ağızda: yeri başlığa bağlı
        if (g.zip && s.tek < F.CIRPIN_EN && s.yutT < 0) { s.tek += F.CIRPIN; s.tt += F.CIRPIN; sallan = .25; ses.play('sock_effort', { pos: m }); }
        const ic = s.yutT >= 0 ? kis(s.yutT / .35, 0, 1) * 1.3 : 0, o = c[1 - i]; Object.assign(b, { p: [m[0] - s.yon[0] * ic, m[1] - .45 - s.yon[1] * ic, m[2] - s.yon[2] * ic], v: [0, 0, 0], yaw: Math.atan2(s.yon[0], s.yon[2]), yer: false, zemin: null, tut: null, sers: 0, ucus: 0 }); b.mes = boy(o.p[0] - b.p[0], o.p[1] - b.p[1], o.p[2] - b.p[2]); b.gerim = kis((b.mes - S.RAHAT) / (S.GERME - S.RAHAT), 0, 1);
        if (s.yutT < 0) { s.tt -= dt; if (s.tt <= 0) yut(); } else if (s.yutT > F.YUT) K.don(); return true;
      }
      if (sahne()) { Object.assign(g, { x: 0, z: 0, zip: false, zipBas: false, tut: !!b.tut || b.yer, sapan: false, topla: false }); return false; }
      if (s.takili === 1 - i && tekli() && i !== K.aktif()) { const h = girdi[1 - i] || {}; Object.assign(g, { x: 0, z: 0, tut: true, topla: !!h.topla, sapan: false, zip: false }); } // kapılan bizsek tuşlar ortağa geçer
      if (s.takili >= 0 && s.yutT < 0) { const ger = b.gerim || 0, k = g.topla ? .5 + .6 * ger : ger > .3 && (b.tut && !bekleyen(i) || g.x || g.z) ? .3 * ger : -.12; s.kur = kis(s.kur + k * dt, 0, 1); if ((kurT -= dt) <= 0) { kurT = .15; if (s.kur > 0) K.yolla({ k: y2(s.kur) }); } if (g.topla && Math.random() < dt * 5) ses.play('sock_effort', { pos: b.p, volume: .6 }); if (s.kur >= 1) { if (yerel(s.takili)) kurtul(s.takili); else { K.yolla({ c: 1 }); s.kur = .9; } } }
      // fön: kuru çorabı sürükler, ıslağı kurutur
      if (s.fon > .3 && !b.tut?.g) { const k = fonda(orta(b)) * s.fon; if (k > 0) { const f = N.fon.yon, h = 1 - .8 * b.w, w = b.w; if (b.yer) for (const e of [0, 2]) b.p[e] += f[e] * F.FON_IT * k * h * (b.tut ? .5 : 1) * dt; else for (let e = 0; e < 3; e++) b.v[e] += f[e] * 26 * k * h * dt; b.w = Math.max(0, w - F.FON_KURU * k * dt); if (w >= .5 && b.w < .5) b.olay.push('kurudu'); } }
      if (raunt() && s.takili < 0 && s.sersem <= 0 && s.yud <= 0 && !bekleyen(i) && !dugmede(b)) {
        const t = orta(b), x = m[0] - t[0], y = m[1] - t[1], z = m[2] - t[2], d = boy(x, y, z) || 1, on = -(x * s.yon[0] + y * s.yon[1] + z * s.yon[2]) / d, hamle = s.a > F.DUZEN[s.faz][0];
        if (hamle && s.emis > .45 && d < F.YAKALA) { tak(i); return s.takili === i; }
        if (d < F.EMIS && on > .25 && !b.topla && !b.tut?.g) { const k = s.emis * (1 - d / F.EMIS) * (1 - .55 * b.w) * (on < .5 ? (on - .25) * 4 : 1); if (b.yer) { const q = F.SURUK * k * (b.tut ? .35 : 1) * dt; b.p[0] += x / d * q; b.p[2] += z / d * q; } else { const q = F.HAVA * k * dt; b.v[0] += x / d * q; b.v[1] += y / d * q * .6; b.v[2] += z / d * q; } }
      }
      return false;
    },
    adim(dt) {
      s.ft += dt; yollaT -= dt; sallan = Math.max(0, sallan - dt); s.sersem = Math.max(0, s.sersem - dt); if (s.yutT >= 0) s.yutT += dt;
      if (kuran()) { if (s.faz === 'uyku' && s.ft > .5 && (K.cp() > cpNo || bolge && K.cp() >= cpNo && c.some(b => b.yer && Math.abs(b.p[0] - bolge.c[0]) <= bolge.h[0] && Math.abs(b.p[1] + .5 - bolge.c[1]) <= bolge.h[1] + .5 && Math.abs(b.p[2] - bolge.c[2]) <= bolge.h[2]))) faz('gel'); else if (sahne() && s.ft > F.SURE[s.faz]) faz(SONRA[s.faz]); if (s.faz !== 'uyku' && s.faz !== 'bitti') yolla(); }
      if (s.takili >= 0 && !yerel(s.takili)) { if (s.yutT < 0) { s.tt -= dt; if (s.tt < -2.5) s.takili = O.takili = -1; } else if (s.yutT > F.YUT + 2.5) { s.takili = O.takili = -1; s.yutT = -1; } } // ortaktan haber gelmezse takılı kalma
      kurallar(dt); govdeAdim(dt); baslik(dt);
      const nefes = raunt() && s.takili < 0 && s.yud <= 0 && s.sersem <= 0 && s.a > F.DUZEN[s.faz][0]; if (nefes && !s.uyar) ses.play('vacuum_suck', { pos: s.uc, rate: .75 }); s.uyar = !!nefes;
      if (s.faz === 'gel') { an(.5, 'hom', () => ses.play('vacuum_suck', { pos: cikP, rate: .45, volume: 1.4 })); an(3, 'kuk', () => { ses.play('vacuum_suck', { pos: s.uc, rate: .9, volume: 1.5 }); ses.play('sock_scared', {}); sars(.6); }); }
      for (let i = sonraki.length; i--;) if ((sonraki[i][0] -= dt) <= 0) sonraki.splice(i, 1)[0][1]();
      const y = { gel: .7, dug: .6, sis: .7, son: .45 }[s.faz] || (raunt() ? .85 : 0); O.yakinlik += (y - O.yakinlik) * Math.min(1, dt * 2.5);
    },
    poz(i, q) {
      if (s.takili !== i) { if (raunt() && (!q.expression || q.expression === 'normal')) q.expression = s.takili >= 0 || c[i].tut?.g ? 'effort' : 'scared'; if (sahne()) { q.expression = s.faz === 'son' ? 'happy' : 'scared'; q.look = V(s.faz === 'sis' || s.faz === 'son' ? govde.p : s.uc); } return; }
      const k = K.k[i].group, m = model.agiz.getWorldPosition(_v), ic = s.yutT >= 0 ? kis(s.yutT / .35, 0, 1) : 0, w = Math.sin(D.t * 21) * (.2 + sallan * 1.4), w2 = Math.cos(D.t * 17) * .14; _z.set(...s.yon); // ağızda enine durur, çırpınır
      _x.set(s.yon[2], 0, -s.yon[0]).normalize(); _u.crossVectors(_z, _x); _y.copy(_x).addScaledVector(_u, .22 + w - ic * .5).addScaledVector(_z, .25 + w2 - ic * 2).normalize(); _x.crossVectors(_y, _z).normalize(); _z.crossVectors(_x, _y); _m.makeBasis(_x, _y, _z); k.quaternion.setFromRotationMatrix(_m); k.scale.setScalar(ic > .98 ? .001 : 1 - ic * .35); k.position.copy(m).addScaledVector(_z.set(...s.yon), .3 - ic * 1.7).addScaledVector(_y, -.52 * (1 - ic));
      const o = c[1 - i]; Object.assign(q, { anim: 'fall', grounded: false, expression: 'scared', collide: null, grip: null, hold: null, pull: new THREE.Vector3(), look: new THREE.Vector3(o.p[0], o.p[1] + .7, o.p[2]) });
    },
    ciz(dt) {
      for (let i = 0; i < 2; i++) if (tk === i && s.takili !== i) { K.k[i].group.scale.setScalar(1); K.k[i].group.rotation.set(0, c[i].yaw, 0); } tk = s.takili;
      const acikM = s.faz !== 'uyku'; model.group.visible = kafa.visible = acikM; const g = govde, bitik = s.faz === 'bitti' ? 1 : s.faz === 'son' ? kis(s.ft - 4.6, 0, 1) : 0; model.group.position.set(...g.p); model.group.rotation.set(g.tilt * .5, g.yaw, g.tilt, 'YXZ');
      const son = s.faz === 'son' || s.faz === 'bitti', t = c[s.takili >= 0 ? 1 - s.takili : s.hed]; model.update(dt, { hiz: 0, emis: s.emis, isik: s.faz === 'uyku' ? 0 : s.faz === 'gel' ? (s.ft > 2.6 || Math.sin(s.ft * 40) > .3 ? 1 : 0) : son && s.ft > .1 ? Math.max(0, Math.sin(s.ft * 33)) * .6 : 1, ofke: s.ofke, bakis: sahne() || s.sersem > 0 || s.yud > 0 ? [s.uc[0] + s.yon[0] * 5, s.uc[1] + s.yon[1] * 5, s.uc[2] + s.yon[2] * 5] : [t.p[0], t.p[1] + .6, t.p[2]], dolu: s.takili >= 0 && s.yutT < .6 || s.yud > 0, uyku: 0, bitik });
      const kf = model.kafa; kf.position.set(...s.uc).divideScalar(F.OLCEK); _m.lookAt(_v.set(...s.yon), SIF, YK); kf.quaternion.setFromRotationMatrix(_m); if (dt > 0 && s.emis > .3) kf.position.x += Math.sin(D.t * 38) * .03 * s.emis; model.group.updateMatrixWorld(true); kafa.updateMatrixWorld(true);
      balonK = s.faz === 'sis' ? ara(s.ft, .6, 3.4) : s.faz === 'r3' || son ? 1 : 0; dugK += ((s.faz === 'dug' && s.ft > .3 || s.faz === 'r2' || s.faz === 'sis' || s.faz === 'r3' ? 1 : 0) - dugK) * Math.min(1, dt * (son ? 6 : 3.5)); if (!acikM) G.kok.visible = true;
      G.hortum(dt, hortumYol(), { dugum: dugK, emis: s.emis, kivrim: son ? .5 : 1, sis: s.yud > 0 ? .8 : s.faz === 'sis' ? 1 - kis(s.ft - 3, 0, 1) : 0 }); G.kok.children[0].visible = acikM;
      const tg = yerelden(0, 4.3, -1.2); _q.setFromAxisAngle(YK, g.yaw); G.torbaCiz(tg, g.sis, _q); if (s.faz === 'son' && s.ft > 1.1 && g.sis > 0 && Math.random() < dt * 25) model.puf(yerelden(0, 2, -3.6), 1, 3);
      G.kablo(dt, kabloYer(), kabloGergin(), balonK, s.faz === 'r3' && yuk() >= F.ESIK ? 1 + 3 * s.cek : s.faz === 'sis' ? 1 : 0, yerelden(0, .9, -3.5), [A.c[0], Y0, A.c[2], A.h[0] + 3, A.h[2] + 3]); if (s.faz === 'r3' && s.cek > 0) { G.fis.position.addScaledVector(V(N.priz.n), s.cek * .45); G.fis.rotateZ(Math.sin(D.t * 40) * .06 * s.cek); }
      G.hava(dt, N.fon, s.fon); G.ufak(dt); G.yagmur(dt, (K.kam?.()?.[K.mod() === 'local' ? 0 : K.aktif()] || K.kam()[0]).k.quaternion);
      { const isl = c.some(b => b.w >= F.ISLAK), su = [N.su[0], N.su[1] + .9, N.su[2]], ust = (p, y) => [p[0], p[1] + y, p[2]], bos = s.takili >= 0; let a = null, b = null; if (!bos && s.faz === 'r1' && !isl) a = su; if (!bos && s.faz === 'r2') { if (!c.some(dugmede)) a = ust(N.fon.dugme, .8); else if (s.yud <= 0) b = [N.fon.agiz[0] + N.fon.yon[0] * 3.4, Y0 + 1.2, N.fon.agiz[2] + N.fon.yon[2] * 3.4]; } if (!bos && s.faz === 'r3') { if (!isl) a = su; if (!c.every(kabloda)) b = ust(kar(KA, KB, .5), .7); } G.ok(0, a, dt); G.ok(1, b, dt); }
      gosterge(dt); if ((sesT -= dt) <= 0) { sesT = .05; const t = s.ft, v = { uyku: 0, gel: kis(t / 2, 0, .8), dug: .5, sis: .8, son: t < 1.1 ? .8 : t < 5 ? .95 : 0, bitti: 0 }[s.faz] ?? .7, r = s.faz === 'son' ? (t < 1.1 ? 1.1 : Math.max(.3, 1.5 - (t - 1.1) * .3 + .25 * Math.sin(t * 6))) : s.faz === 'dug' ? .5 + .2 * Math.sin(D.t * 20) : s.takili >= 0 ? .78 + Math.sin(D.t * 25) * .07 : s.yud > 0 ? .6 + .3 * Math.sin(D.t * 13) : s.sersem > 0 ? .55 : .8 + .35 * s.emis; sesAyar(dongu.motor, { volume: v, rate: r, pos: s.faz === 'son' ? g.p : s.uc }); sesAyar(dongu.fon, { volume: s.fon * .9, rate: 1.5 + .3 * s.fon }); }
    },
    kamera(q, i, dt) {
      const yari = K.mod() === 'local'; { const b = c[i]; q.k.updateMatrixWorld(); _v.set(b.p[0], b.p[1] + .5, b.p[2]).applyMatrix4(q.k.matrixWorldInverse); uOdak.value.set(_v.x, _v.y, _v.z, sahne() || s.takili >= 0 || (q.fkv || 0) > .5 ? 0 : 1); } if (dt > 0 || !q.fkv) uyari(yari ? i : 0, q, yari); const kd = kadraj(), k = q.k; q.fkv = kis((q.fkv || 0) + (kd ? 1 : -1) * dt / .55, 0, 1); if (kd) { if (!q.fp || q.fz !== s.faz) { q.fp = q.fkv > .5 && q.fp || kd[0].clone(); q.fl = q.fkv > .5 && q.fl || kd[1].clone(); } q.fz = s.faz; const kes = s.faz === 'son' && s.ft > 1.05 && s.ft < 1.15 ? 1 : Math.min(1, dt * 7); q.fp.lerp(kd[0], kes); q.fl.lerp(kd[1], kes); }
      if (q.fkv > .001 && q.fp) { const w = yum(q.fkv); _q.copy(k.quaternion); _v.copy(k.position); k.position.copy(q.fp); k.lookAt(q.fl); _q2.copy(k.quaternion); k.position.lerpVectors(_v, q.fp, w); k.quaternion.slerpQuaternions(_q, _q2, w); if (q.sar > 0) { k.position.x += Math.sin(D.t * 71) * q.sar * .3; k.position.y += Math.sin(D.t * 93) * q.sar * .3; } k.updateMatrixWorld(); return true; }
      // kapma: ortağın arkasından ağza bakar, sonra oyuncunun kamerasına döner
      const t = s.takili, ben = t === i && !tekli(); q.kap = kis((q.kap || 0) + (t >= 0 ? 1 : -1) * dt / .4, 0, 1); if (q.kap < .001) return false; if (t >= 0) { const b = c[ben ? t : 1 - t], h = [b.p[0], b.p[1] + 1.2, b.p[2]], X = s.uc[0] - h[0], Y = s.uc[1] - h[1], Z = s.uc[2] - h[2], l = Math.hypot(X, Z) || 1; if (ben) _y.set(s.yon[0], .25, s.yon[2]).normalize(); else _y.set(-X / l, .42, -Z / l).normalize(); _x.set(...h); const u = isin(D, _x, _y, 6.2); _x.addScaledVector(_y, u); (q.kp ||= _x.clone()).lerp(_x, Math.min(1, dt * 8)); _w.set(ben ? h[0] : h[0] + X * .6, ben ? h[1] : h[1] + Y * .6, ben ? h[2] : h[2] + Z * .6); (q.kl ||= _w.clone()).lerp(_w, Math.min(1, dt * 8)); }
      if (!q.kp) return false; const w = yum(q.kap); _q.copy(k.quaternion); _v.copy(k.position); k.position.copy(q.kp); k.lookAt(q.kl); _q2.copy(k.quaternion); k.position.lerpVectors(_v, q.kp, w); k.quaternion.slerpQuaternions(_q, _q2, w); k.updateMatrixWorld(); if (t < 0 && q.kap <= 0) q.kp = q.kl = null; return true;
    },
    kilit: () => sahne(), engel: n => n >= (K.m.checkpoints?.length || 0) && s.faz !== 'bitti', kovala: () => s.faz === 'son' ? .2 : O.yakinlik,
    ipucu(i) {
      const r = raunt(), b = c[i], o = c[1 - i]; if (!r || !alanda(b) || b.sapan || b.topla) return null; if (s.takili >= 0) return null; const I = a => yazi('i_' + a);
      if (r === 1) return b.w >= F.ISLAK ? I('yem') : o.w >= F.ISLAK ? I('cek') : I('su'); if (r === 2) return dugmede(b) ? (o.tut?.g ? null : I('tut')) : dugmede(o) ? I('on') : I('dug'); if (kabloda(b)) return kabloda(o) ? null : I('bek'); return b.w < F.ISLAK && o.w < F.ISLAK ? I('su') : I('kab');
    },
    don() { s.n++; for (const q of K.k) { q.group.scale.setScalar(1); q.group.rotation.set(0, 0, 0); } for (const q of K.kam?.() || []) { q.kap = 0; q.kp = q.kl = null; } if (s.faz in SONRA && s.faz !== 'son') { if (kuran()) { faz(SONRA[s.faz]); } } else sifir(); s.cik = 0; if (kuran()) yolla(true); },
    hepsi() { if (!kuran()) return; K.yolla({ z: 1, n: s.n }); yolla(true); }, al,
    bitti() { kap.style.display = 'none'; },
    at() { for (const d of Object.values(dongu)) d?.stop?.(); model.dispose(); kafa.removeFromParent(); G.dispose(); kap.remove(); },
  });
}
