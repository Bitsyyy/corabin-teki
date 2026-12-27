// Fırtına: dönüş ipinde cephe arkadan gelir, mandallar patlar, gerisinde kalan çamaşır uçar. Üstünde kalan düşer; kurallar yalnız çamaşırın yerinden doğar, kimse ayrıca cezalandırılmaz.
// Harita verisi: m.firtina = { bas: cephenin çıkış x'i, son: durduğu x, y: en az yükseklik, z: ipin z'si, ucan: [[orta x, sağ kenar x, mover id], ...] }. Yol -x yönündedir. TEK: iki çorabı da kendisi taşıyan tek oyuncuya yavaş hız.
// durum.firtina: 0 sakin, 1 + kat edilen yol (harita çamaşırı buna göre uçurur). Çevrimiçinde kuran yürütür, saniyede 4 ileti.
export const F = { HIZ: .95, TEK: .7, YETIS: 4, ARA: 16, PAY: 14 };
const DIL = { tr: 'FIRTINA! Mandallar patlıyor, KOŞ!', en: 'STORM! The pegs are popping, RUN!', de: 'STURM! Die Klammern platzen, LAUF!' };
const soz = () => { try { return DIL[JSON.parse(localStorage.getItem('ct-dil'))] || DIL.tr; } catch { return DIL.tr; } };
export function firtinaYap(K) {
  const V = K.m.firtina; if (!V) return null; const { c, D, ses, ui, m } = K, d = D.durum, boy = V.bas - V.son; let yol = -1, bek = 0, k = 0, patla = 0, dedi = false; d.firtina = 0;
  const sirali = [...V.ucan].sort((a, b) => b[1] - a[1]), ipte = b => b.p[1] > V.y && Math.abs(b.p[2] - V.z) < 5, r = K.renderer, poz0 = r?.toneMappingExposure, gunes0 = m.sun?.intensity, ruz = ses?.loop?.('wind', { volume: 0 }); ruz?.set?.({ volume: 0 });
  const yaz = () => { d.firtina = yol < 0 ? 0 : 1 + yol; kapa(); }, basla = y => { yol = y; patla = V.ucan.filter(u => u[1] > V.bas - y).length; if (!dedi) { dedi = true; ui?.toast?.(soz()); } ses?.play?.('launch_wet', { pos: [V.bas, V.y, V.z], volume: .8, rate: .6 }); yaz(); };
  const yolla = () => K.yolla?.({ y: +yol.toFixed(2) });
  // mandallar çamaşırla birlikte gider: gidenin mandalına tutunan bırakır, yeniden tutunamaz
  const mandal = (m.movers || []).flatMap(q => { const u = V.ucan.find(u => u[2] === q.id); return u ? (m.grabs || []).filter(g => q.grabIds?.includes(g.id)).map(g => ({ g, u, r: g.r })) : []; });
  const kapa = () => { for (const { g, u, r } of mandal) { const gitti = yol >= 0 && u[1] > V.bas - yol; g.r = gitti ? -99 : r; if (gitti) c.forEach((b, i) => { if (b.tut?.g === g && !b.uz) { b.tut = null; b.olay.push('birakti'); } }); } };
  return {
    adim(dt) {
      if (yol < 0) { if (K.kuran() && c.some(b => ipte(b) && b.p[0] < V.bas - 7 && b.p[0] > V.son)) { basla(donYol()); yolla(); } return; }
      if (K.kuran() && dustuler()) { K.don?.(); return; } // çamaşır uçmuşken tek tek doğup sonsuza dek düşmesinler: ikisi birden döner, ip yeniden kurulur
      const x = V.bas - yol, geri = Math.max(...c.map(b => b.p[0])); yol = Math.min(boy, yol + dt * (x - geri > F.ARA ? F.YETIS : K.mod() === 'solo' ? F.TEK : F.HIZ)); yaz();
      while (patla < V.ucan.length && sirali[patla][1] > V.bas - yol) { const u = sirali[patla++]; for (let i = 0; i < 3; i++) ses?.play?.('twang', { pos: [u[1] - i, V.y + 3, V.z], volume: .8, rate: 1 + i * .25 }); }
      if (K.kuran() && (bek -= dt) <= 0) { bek = .25; yolla(); }
    },
    al(o) { if (!Number.isFinite(o?.y) || K.kuran()) return; if (o.y < 0) { yol = -1; yaz(); } else if (yol < 0) basla(o.y); else { const f = o.y - yol; yol += Math.abs(f) > 3 ? f : f * .3; } },
    hepsi() { yolla(); }, don() { yol = -1; yaz(); if (K.kuran()) yolla(); }, kovala: () => yol >= 0 && yol < boy ? .9 : 0,
    ciz(dt) { k += ((yol >= 0 ? 1 : 0) - k) * (1 - Math.exp(-dt * .8)); if (r) r.toneMappingExposure = poz0 * (1 - .42 * k); if (m.sun) m.sun.intensity = gunes0 * (1 - .65 * k); ruz?.set?.({ volume: k }); },
    at() { if (r) r.toneMappingExposure = poz0; if (m.sun) m.sun.intensity = gunes0; ruz?.stop?.(); d.firtina = 0; },
  };
  function dustuler() {
    const alt = Math.min(...c.map(b => b.p[1])), ust = Math.max(...c.map(b => b.p[1])); if (alt > V.y - 12) return false; if (ust < V.y - 3) return !c.some(b => b.yer || b.tut?.g);
    const s = m.checkpoints[(K.cp?.() || 0) - 1]?.spawns; return alt < V.y - 20 && !!s && s.some(q => V.bas - yol < q.p[0] + 3); // biri düştü, doğacağı çamaşır da gitti
  }
  // kayıt yerinden yeniden başlarken cephe, oradaki çamaşırın biraz gerisinden gelir
  function donYol() { const en = Math.max(...c.map(b => b.p[0])); return Math.max(0, Math.min(V.bas - en - F.PAY, boy)); }
}
