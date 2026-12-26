// Islak kuru kuralının görünen yüzü: sıkılan su, ağırlık pedalının tepkisi, makine sesi ve kısa ipuçları.
// Kuralın kendisi fizik.js'te (ISLAK_UZAK, ISLAK_UZA, SIKMA). Burada hiçbir konum ya da hız değişmez, o yüzden iletiye gerek yok.
//
// Harita verisi (hepsi isteğe bağlı)
//   zones:   { type:'agirlik', id, esik, c, h }  esik 2'den büyükse yalnız ıslak çorap basar: kuru çorap basınca ipucu çıkar
//   checkpoints: { ..., ister:id }  durum[id] bir kez açılmadan bu kayıt yeri, sonrakiler ve bitiş sayılmaz (engel); böylece ıslanmadan geçilemez
//   m.sesler6: [{ name, p, acik }]  durum[acik] açıkken duyulan döngü sesleri (kurutucu, sıcak hava)
const DIL = {
  tr: { hafif: 'Kuru çoraba pedal gülüyor. Islan da gel!', bas: 'Şlap! Pedal bastı. Kuru olan sıcak havaya!', engel: 'Kurutucu hâlâ uyuyor. Onu ıslak bir çorap uyandırır!', engel_trapez: 'Kestirme yok! Önce sepet sizi trapeze fırlatsın.', capa: 'Islak ortak çapa gibi: daha uzağa uçarsın!', sik: 'Fırladıkça suyun sıkılıyor.' },
  en: { hafif: 'The pedal laughs at a dry sock. Go get soaked!', bas: 'Splat! The pedal is down. Dry one, into the hot air!', engel: 'The dryer is still asleep. Only a wet sock can wake it!', engel_trapez: 'No shortcuts! Let the basket fling you to the trapeze first.', capa: 'A wet partner is a real anchor: you fly farther!', sik: 'Every launch wrings some water out of you.' },
  de: { hafif: 'Über eine trockene Socke lacht das Pedal. Mach dich nass!', bas: 'Platsch! Das Pedal ist unten. Die trockene Socke in die Heißluft!', engel: 'Der Trockner schläft noch. Nur eine nasse Socke weckt ihn!', engel_trapez: 'Keine Abkürzung! Lasst euch erst vom Korb zum Trapez schleudern.', capa: 'Ein nasser Partner ist ein echter Anker: Du fliegst weiter!', sik: 'Jeder Abschuss wringt etwas Wasser aus dir heraus.' },
};
const icinde = (z, p) => Math.abs(p[0] - z.c[0]) <= z.h[0] + .2 && Math.abs(p[1] + .5 - z.c[1]) <= z.h[1] + .45 && Math.abs(p[2] - z.c[2]) <= z.h[2] + .2;
const COK = 72;

export function islakYap(K) {
  const { THREE, sahne, m, D, c, ses, ui } = K, pedal = (m.zones || []).filter(z => z.type === 'agirlik' && z.esik > 2), soyle = new Set(), son = {}, bek = [0, 0]; let saat = 0;
  const yaz = (k, ara = 0) => { if (ara ? saat - (son[k] ?? -99) < ara : soyle.has(k)) return; soyle.add(k); son[k] = saat; let d = 'tr'; try { d = JSON.parse(localStorage.getItem('ct-dil')) || 'tr'; } catch { /* kayıt yoksa Türkçe */ } ui?.toast?.((DIL[d] || DIL.tr)[k]); };
  // ---- su damlaları
  let ag = null; const su = []; const M = THREE && new THREE.Matrix4();
  if (THREE && sahne) { ag = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: '#8fd3ff', roughness: .12, metalness: 0, transparent: true, opacity: .85 }), COK); ag.count = 0; ag.frustumCulled = false; sahne.add(ag); }
  const damla = (p, v, n, guc) => { if (!ag) return; for (let i = 0; i < n; i++) { if (su.length >= COK) su.shift(); const a = Math.random() * 6.283, r = guc * (.4 + Math.random() * .8); su.push({ p: [p[0] + Math.cos(a) * .2, p[1] + .15 + Math.random() * .6, p[2] + Math.sin(a) * .2], v: [Math.cos(a) * r + v[0] * .25, 1 + Math.random() * 2.2 * guc * .5, Math.sin(a) * r + v[2] * .25], t: .75, b: .03 + Math.random() * .04 }); } };
  // ---- düzeneğe bağlı sesler
  const dongu = []; for (const s of m.sesler6 || []) try { const l = ses.loop(s.name, { pos: s.p }); l?.set?.({ volume: 0 }); dongu.push({ s, l, v: 0 }); } catch { /* bilinmeyen ses */ }
  const basili = {}; for (const z of pedal) basili[z.id] = false;

  // ---- atlanmasın: istenen düzenek bir kez çalışmadan kayıt yeri ve bitiş sayılmaz
  const CP = m.checkpoints || [], ister = new Set(CP.map(k => k.ister).filter(Boolean)), oldu = new Set();
  const eksik = n => { for (let k = K.cp?.() || 0; k <= Math.min(n, CP.length - 1); k++) if (CP[k].ister && !oldu.has(CP[k].ister)) return CP[k].ister; return null; };

  return {
    engel(n) { const e = eksik(n); if (e) yaz(DIL.tr['engel_' + e] ? 'engel_' + e : 'engel', 6); return !!e; },
    cp(n) { for (let k = 0; k < n; k++) if (CP[k]?.ister) oldu.add(CP[k].ister); }, // ortağın vardığı kayıt yeri bizde de açılır
    hepsi() { if (oldu.size) K.yolla({ oldu: [...oldu] }); }, al(o) { if (Array.isArray(o?.oldu)) for (const a of o.oldu) if (ister.has(a)) oldu.add(a); },
    olay(i, ad) {
      const b = c[i], o = c[1 - i];
      if (ad === 'sikildi') { damla(b.p, b.v, 14 + Math.round(b.w * 16), 2.2); ses.play('splash', { pos: b.p, volume: .5, rate: 1.3 }); if (!b.uz) yaz('sik'); }
      else if (ad === 'firladi' && o.w > .5 && b.w < .5 && !b.uz) yaz('capa');
      else if (ad === 'kondu' && b.w > .5) damla(b.p, [0, 0, 0], 6, 1.6);
    },
    adim(dt) {
      saat += dt; for (const a of ister) if (!oldu.has(a) && D.durum[a] >= .5) { oldu.add(a); K.yolla?.({ oldu: [a] }); }
      for (const z of pedal) {
        const ac = D.durum[z.id] >= .5; if (ac !== basili[z.id]) { basili[z.id] = ac; ses.play(ac ? 'land_wet' : 'release', { pos: z.c, volume: 1 }); if (ac) { damla([z.c[0], z.c[1] - z.h[1], z.c[2]], [0, 0, 0], 16, 2.4); yaz('bas'); } }
        for (let i = 0; i < 2; i++) { const b = c[i], hafif = !ac && !b.uz && b.yer && b.w < .5 && icinde(z, b.p); bek[i] = hafif ? bek[i] + dt : 0; if (bek[i] > .5) { yaz('hafif', 12); bek[i] = -12; } }
      }
    },
    ciz(dt) {
      for (const d of dongu) { const h = d.s.acik ? D.durum[d.s.acik] || 0 : 1; d.v += (h - d.v) * (1 - Math.exp(-dt * 4)); d.l?.set?.({ volume: d.v }); }
      if (!ag) return; let n = 0; for (let i = su.length - 1; i >= 0; i--) { const q = su[i]; if ((q.t -= dt) <= 0) { su.splice(i, 1); continue; } q.v[1] -= 16 * dt; for (let e = 0; e < 3; e++) q.p[e] += q.v[e] * dt; const s = q.b * Math.min(1, q.t * 3); M.makeScale(s, s * 1.5, s).setPosition(q.p[0], q.p[1], q.p[2]); ag.setMatrixAt(n++, M); } ag.count = n; ag.instanceMatrix.needsUpdate = true;
    },
    don() { bek[0] = bek[1] = 0; su.length = 0; },
    at() { for (const d of dongu) d.l?.stop?.(); if (ag) { ag.removeFromParent(); ag.geometry.dispose(); ag.material.dispose(); } },
  };
}
