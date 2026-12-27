// Çekmece Sarayı'nın huysuz çekmeceleri: kulpa asılınca eşi açılır, aralık duran öteki kapanır.
// Harita bunları update(dt, t, durum) ile oynatır; durum[id] (0..1) ve durum.sikis (0..1, zorlanan çekmecenin titremesi) burada yazılır.
//
// Harita verisi
//   m.cekmeceler: [{ id, p:[x,y,z], sure:.9, kapanma:2, esik:.5, kalici:false, kayar:0 }]
//     esik: kulpta asılı olması gereken ağırlık (kuru 1, ıslak 2.3). 2'den büyükse çekmece sıkışıktır, tek kuru çorap açamaz
//     kayar: kulp bu kadar saniye sonra elden kayar. Tek kişilikte kaymaz: bekleyen çorap işini bırakmaz
//   grabs: { ..., kulp:id }          burada asılı çorap çekmeceyi çeker
//   checkpoints: { ..., acik:id }    bu kayıt yerine varılınca çekmece açık takılı kalır
// Yük iletisi yok: ortağın tuttuğu yer ve ıslaklığı zaten geliyor, iki ekran aynı toplamı bulur. Yalnız kalıcı açılma ayrıca iletilir.
import { YUK } from './duzenek.js';
const VAR = { sure: .9, kapanma: 2, esik: .5, kalici: false, kayar: 0 }, TOZ = 28;
const DIL = {
  tr: { ac: 'Biri açıldı, öteki küsüp kapandı! Bırakma, ortağın çekmeceye çıksın.', acTek: 'Bu çorap kulpu bırakmaz. Tab ile ötekine geç, açılan çekmeceye uç!', sikis: 'Sıkışmış meret! Kuru çorap hafif kalıyor. Islan da öyle asıl!', cift: 'Ha gayret, çok az kaldı! Biriniz ıslansın.', acildi: 'GÜÜÜM! Çekmece ağırlığa dayanamadı.', kayiyor: 'Kulp elinden kayıyor! Ortağın acele etsin!', kaydi: 'Kaydı gitti! Yeniden asıl.' },
  en: { ac: 'One opened, so the other sulked shut! Hold on while your partner climbs in.', acTek: 'This sock keeps holding the handle. Tab to the other one and fly to the open drawer!', sikis: 'It is stuck! A dry sock is too light. Get soaked, then pull!', cift: 'So close! One of you should get wet.', acildi: 'BOOM! The drawer gave in to the weight.', kayiyor: 'The handle is slipping! Tell your partner to hurry!', kaydi: 'It slipped! Grab it again.' },
  de: { ac: 'Eine ging auf, die andere ist beleidigt zu! Festhalten, bis dein Partner drin ist.', acTek: 'Diese Socke hält den Griff. Mit Tab zur anderen wechseln und in die offene Schublade fliegen!', sikis: 'Sie klemmt! Eine trockene Socke ist zu leicht. Mach dich nass und zieh!', cift: 'Fast! Einer von euch sollte nass sein.', acildi: 'RUMMS! Die Schublade hat nachgegeben.', kayiyor: 'Der Griff rutscht dir weg! Dein Partner soll sich beeilen!', kaydi: 'Abgerutscht! Greif noch mal zu.' },
};

export function cekmecelerYap(K) {
  const { THREE, sahne, m, D, c, ses, ui } = K, liste = m.cekmeceler; if (!liste?.length) return null;
  const durum = D.durum, CP = m.checkpoints || [], L = liste.map(x => ({ ...VAR, ...x, v: 0, bas: false, acik: false, kilit: false })), bul = id => L.find(d => d.id === id), son = {}, tutus = [0, 0]; let saat = 0, zor = 0, zorBek = 0, kayit = new Set();
  for (const d of L) durum[d.id] = 0; durum.sikis = 0;
  const uzak = i => K.mod() === 'online' && i !== K.aktif(), cal = (a, p, volume, rate) => ses?.play(a, { pos: p, volume, rate });
  const yaz = (k, ara = 1e9) => { if (saat - (son[k] ?? -1e9) < ara) return; son[k] = saat; let d = 'tr'; try { d = JSON.parse(localStorage.getItem('ct-dil')) || 'tr'; } catch { /* kayıt yoksa Türkçe */ } ui?.toast?.((DIL[d] || DIL.tr)[k]); };
  // ---- açılıp kapanınca kalkan toz
  let ag = null; const toz = [], M = THREE && new THREE.Matrix4();
  if (THREE && sahne) { ag = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshStandardMaterial({ color: '#e9dcc4', roughness: 1, transparent: true, opacity: .55, depthWrite: false }), TOZ); ag.count = 0; ag.frustumCulled = false; sahne.add(ag); }
  const puf = p => { if (ag) for (let i = 0; i < 14; i++) { if (toz.length >= TOZ) toz.shift(); const s = Math.random() - .5; toz.push({ p: [p[0] - Math.random() * 3, p[1] - 3 + Math.random() * 6, p[2] + s * 15], v: [-1.5 - Math.random() * 2, .4 + Math.random(), s * 2], t: .8 }); } };
  const kilitle = (d, yolla) => { if (d.kilit) return; d.kilit = true; if (yolla && K.mod() === 'online') K.yolla({ k: d.id }); };
  const yuk = d => c.reduce((t, b) => t + (b.tut?.g?.kulp === d.id ? b.w >= .5 ? YUK(1) : YUK(b.w) : 0), 0); // yarı ıslak çorap tam ağır sayılır: kulpa gelene dek biraz kurusa da yeter

  return {
    durum: L,
    adim(dt) {
      saat += dt; let sik = null;
      for (const d of L) {
        const y = yuk(d), bas = d.kilit || y > 0 && y >= d.esik * (d.bas ? .85 : 1), eski = d.v;
        if (bas && !d.bas) { cal('release', d.p, .8, .6); if (!d.kilit) yaz(K.mod() === 'solo' ? 'acTek' : 'ac'); } d.bas = bas;
        d.v = bas ? Math.min(1, d.v + dt / d.sure) : Math.max(0, d.v - dt / d.kapanma);
        if (d.v >= 1 && !d.acik) { d.acik = true; cal('land_hard', d.p, .9, .7); puf(d.p); if (d.kalici && !d.kilit) { kilitle(d, true); yaz('acildi'); cal('unlock', d.p, .7, 1); } }
        if (d.v <= 0 && eski > 0) { d.acik = false; cal('land_hard', d.p, .8, .85); puf(d.p); }
        if (y > 0 && !bas) sik = { d, y }; durum[d.id] = d.v * d.v * (3 - 2 * d.v);
      }
      // sıkışık çekmece: titrer, gıcırdar, açılmaz
      zor += ((sik ? 1 : 0) - zor) * (1 - Math.exp(-dt * 9)); durum.sikis = zor < .01 ? 0 : zor; zorBek -= dt; if (sik && zorBek <= 0) { zorBek = .75; cal('sock_effort', sik.d.p, .6, 1); cal('twang', sik.d.p, .35, .5); yaz(sik.y > 1.7 ? 'cift' : 'sikis', 14); }
      // kaygan kulp
      for (let i = 0; i < 2; i++) { const b = c[i], d = bul(b.tut?.g?.kulp); if (!d?.kayar || d.kilit || uzak(i) || K.mod() === 'solo') { tutus[i] = 0; continue; } const e = tutus[i]; tutus[i] += dt; if (e < d.kayar - 2.5 && tutus[i] >= d.kayar - 2.5) { yaz('kayiyor', 5); cal('sock_scared', b.p, .8, 1); } if (tutus[i] >= d.kayar) { tutus[i] = 0; b.tut = null; b.tutBek = .8; b.olay.push('birakti'); yaz('kaydi', 5); } }
    },
    poz(i, s) { const d = bul(c[i].tut?.g?.kulp); if (d && !d.kilit) s.expression = d.bas && !(tutus[i] > d.kayar - 2.5 && d.kayar) ? 'effort' : 'scared'; },
    ciz(dt) { if (!ag) return; let n = 0; for (let i = toz.length - 1; i >= 0; i--) { const q = toz[i]; if ((q.t -= dt) <= 0) { toz.splice(i, 1); continue; } for (let e = 0; e < 3; e++) q.p[e] += q.v[e] * dt; const s = .3 * Math.sin(q.t / .8 * Math.PI) + .01; M.makeScale(s, s, s).setPosition(...q.p); ag.setMatrixAt(n++, M); } ag.count = n; ag.instanceMatrix.needsUpdate = true; },
    // varılan kayıt yerinin çekmecesi açık takılı kalır; dönünce yalnız o kayda kadar açılanlar açık başlar
    cp(n) { for (let k = 0; k < n; k++) { const d = bul(CP[k]?.acik); if (d) kilitle(d); } kayit = new Set(L.filter(d => d.kilit).map(d => d.id)); },
    don() { for (const d of L) { const a = kayit.has(d.id); Object.assign(d, { v: +a, bas: a, acik: a, kilit: a }); durum[d.id] = +a; } zor = durum.sikis = 0; tutus[0] = tutus[1] = 0; },
    hepsi() { K.yolla({ v: Object.fromEntries(L.map(d => [d.id, [d.v, +d.kilit]])) }); },
    al(o) { if (typeof o?.k === 'string') { const d = bul(o.k); if (d) kilitle(d); } if (o?.v && typeof o.v === 'object') for (const d of L) { const a = o.v[d.id]; if (Array.isArray(a) && Number.isFinite(a[0])) { d.v = Math.max(d.v, Math.min(1, Math.max(0, a[0]))); if (a[1]) kilitle(d); } } },
    at() { if (ag) { ag.removeFromParent(); ag.geometry.dispose(); ag.material.dispose(); } },
  };
}
