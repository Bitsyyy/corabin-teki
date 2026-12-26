// Özel hareketler: tahterevalli, yaylı minder, ipten kayma. Hepsi harita verisiyle açılır, veri yoksa hiçbir şey yapmaz.
// ekler.js bağlar: her yerel çorap için fizik.js'teki adim()'dan hemen önce hareketAdim() çalışır. Konum ve hız zaten geliyor; yalnız sert iniş ayrıca iletilir ({ v, k }),
// çünkü gecikmeli gelen konumdan iniş hızı güvenilir okunmuyor: fırlatma ara sıra kaçıyordu.
//   zone   { type: 'yayli', guc, enCok, hedef }                    zamanında zıplayan her seferinde daha yükseğe çıkar
//   grab   { kind: 'rope', a, b, kay: { hiz } }                  a'dan b'ye kayılır (b aşağıda)
//   map.tahterevalli [{ id, colliderId, eksen, boy, egim, hedef }] düşen ortak, öbür uçtakini hedefe fırlatır
import { S, donus } from './fizik.js';
const kis = (v, a, b) => v < a ? a : v > b ? b : v, kar = (a, b, w) => a + (b - a) * w;
export const H = {
  YAY_ZAMAN: .2, YAY_EK: 3.2, YAY_ILERI: 5, YAY_ISLAK: .35,       // yaylı minder: tuş payı (sn), her doğru zıplamanın kattığı hız
  KAY_IVME: 15, KAY_HIZ: [9.5, 12], KAY_SON: 5,                    // ipten kayma: [kuru, ıslak] en yüksek hız, ipin sonunda yukarı atış
  TAHTA_ENAZ: 4, TAHTA_KAT: 2.3, TAHTA_EK: 10, TAHTA_CAP: 23, TAHTA_VUR: 6, // tahterevalli: sayılan en küçük düşüş hızı, fırlatma = düşüş*KAT + EK
};

class Hareket {
  constructor(m) {
    this.t = -1; this.iz = [0, 1].map(() => ({ hava: false, vy: 0, indi: 0, uzak: null, kol: 0 })); this.bekle = [null, null];
    this.yayli = (m.zones || []).filter(z => z.type === 'yayli');
    const C = new Map((m.colliders || []).map(c => [c.id, c]));
    this.tahta = (m.tahterevalli || []).map(t => { t.c = C.get(t.colliderId); t.aci = t.egim; t.hiz = 0; dondur(t); return t; });
  }
  don() { this.bekle = [null, null]; for (const t of this.tahta) { t.aci = t.egim; t.hiz = 0; dondur(t); } for (const z of this.iz) { z.hava = false; z.indi = 0; z.uzak = null; } }
  // dünya adımı başına bir kez: iki çorabın inişlerini izler, tahtaları yürütür
  dunya(c, dt) {
    c.forEach((b, i) => { const z = this.iz[i]; z.indi = z.kol = 0; if (b.uz) { z.hava = false; if (z.uzak) { z.indi = z.uzak.v; z.kol = z.uzak.k; z.n = z.uzak.n; z.uzak = null; } return; } if (!b.yer) { z.hava = true; z.vy = b.v[1]; } else if (z.hava) { z.hava = false; z.indi = -z.vy; } });
    for (const t of this.tahta) this.tahtaAdim(t, c, dt);
  }
  // yerel çorap tahtaya ya da yaylıya sert indiyse ortağın bilgisayarına gidecek ileti
  iletisi(c, i) {
    const b = c[i], v = this.iz[i].indi; if (v < H.TAHTA_ENAZ) return null; let k = 0, n = 0; this.tahta.forEach((t, j) => { const u = ustunde(t, b.p); if (u) { k = u; n = j; } });
    return k || this.yayli.some(z => icinde(z, b.p)) ? { v, k, n } : null;
  }
  al(i, o) { if (Number.isFinite(o?.v) && Number.isFinite(o.k)) this.iz[i].uzak = { v: kis(o.v, 0, 40), k: kis(o.k, -1.2, 1.2), n: o.n | 0 }; }
  tahtaAdim(t, c, dt) {
    const kol = c.map((b, i) => { const z = this.iz[i]; return z.kol ? this.tahta[z.n] === t ? z.kol : 0 : b.yer ? ustunde(t, b.p) : 0; });
    for (const i of [0, 1]) {
      const vur = this.iz[i].indi, j = 1 - i; if (vur < H.TAHTA_ENAZ || Math.abs(kol[i]) < .1) continue;
      t.hiz = -Math.sign(kol[i]) * H.TAHTA_VUR;
      if (kol[j] * kol[i] < 0 && Math.abs(kol[j]) > .25) this.bekle[j] = { v: firlatma(t, c[j], vur * (1 + .15 * c[i].w), Math.abs(kol[j])), sn: .3 };
    }
    // ağır taraf iner; boşken b ucu (eksi yan) aşağıdadır
    let tork = .35; for (const i of [0, 1]) tork -= kol[i] * kar(...S.KUTLE, c[i].w);
    t.hiz = kis(t.hiz + tork * 9 * dt, -H.TAHTA_VUR, H.TAHTA_VUR) * Math.exp(-dt * 1.2);
    t.aci += t.hiz * dt; if (Math.abs(t.aci) > t.egim) { t.aci = Math.sign(t.aci) * t.egim; t.hiz *= -.12; if (Math.abs(t.hiz) < .25) t.hiz = 0; }
    dondur(t);
  }
}
// Tahta x ekseni boyunca uzanır, `yon` kadar Y çevresinde döner, `aci` eğimidir (artı: +x ucu yukarıda)
function dondur(t) { const a = t.aci / 2, y = (t.yon || 0) / 2, q = t.c.q, sa = Math.sin(a), ca = Math.cos(a), sy = Math.sin(y), cy = Math.cos(y); q[0] = sy * sa; q[1] = sy * ca; q[2] = cy * sa; q[3] = cy * ca; }
// Çorap tahtanın üstündeyse kolu (-1..1), değilse 0
function ustunde(t, p) {
  const c = t.c, x = p[0] - c.c[0], y = p[1] - c.c[1], z = p[2] - c.c[2], cy = Math.cos(t.yon || 0), sy = Math.sin(t.yon || 0), X = x * cy - z * sy, Z = x * sy + z * cy, ca = Math.cos(t.aci), sa = Math.sin(t.aci), u = X * ca + y * sa, d = -X * sa + y * ca - c.h[1];
  return Math.abs(u) < c.h[0] + .3 && Math.abs(Z) < c.h[2] + .3 && d > -.25 && d < .5 ? u / c.h[0] || 1e-6 : 0;
}
// Yeterince sert düşüş hedefe tam oturtur, zayıf düşüş aynı yöne kısa atar. Islaklık kısaltmaz: ilk durak, yanında su birikintisi var ve çorap ancak dakikalar içinde kurur
function firlatma(t, b, vur, kol) {
  const vy = Math.min(H.TAHTA_CAP, (vur * H.TAHTA_KAT + H.TAHTA_EK) * (.7 + .3 * Math.min(1, kol))), h = t.hedef, dx = h[0] - b.p[0], dz = h[2] - b.p[2], u = Math.hypot(dx, dz) || 1, dy = h[1] - b.p[1], k = vy * vy - 2 * S.G * dy, vh = k > 0 ? u / ((vy + Math.sqrt(k)) / S.G) : 2.2;
  return [dx / u * vh, vy, dz / u * vh];
}

// Yaylıdan hedefe doğru ve yeterince yükseğe zıplayan tam üstüne iner; yanlış yöne ya da alçak zıplayana yardım yok
function hedefe(p, h, vy, g) { const dx = h[0] - p[0], dz = h[2] - p[2], u = Math.hypot(dx, dz) || 1, k = vy * vy - 2 * S.G * (h[1] + .4 - p[1]); if (k < 0 || (g.x * dx + g.z * dz) / u < .8 * Math.hypot(g.x, g.z)) return null; const sn = (vy + Math.sqrt(k)) / S.G; return { v: [dx / sn, vy, dz / sn], sn }; }
const icinde = (z, p) => Math.abs(p[0] - z.c[0]) <= z.h[0] + .1 && Math.abs(p[1] - z.c[1]) <= z.h[1] + .1 && Math.abs(p[2] - z.c[2]) <= z.h[2] + .1;

export function hareketAdim(b, o, g, D, dt) {
  const k = D.hareket ||= new Hareket(D.m), i = b.no ? 1 : 0; if (k.t !== D.t) { k.t = D.t; k.dunya(i ? [o, b] : [b, o], dt); }
  const h = b.hk ||= { son: 0, sonT: 0, bas: 0, uc: 0, kv: 0 }, v = b.v;
  if (h.uc) { b.ucus = Math.max(b.ucus, h.uc); h.uc = 0; }

  // lastik bir eşyanın üstünden aşmış, iki çorap iki yandan sarkıyor: kimse tutunamadığı için hiçbir tuş kurtarmıyordu. Alttaki kayıp iner, öbürünü yukarı çeker
  const bos = c => !c.yer && !c.tut && !c.topla; h.asili = bos(b) && bos(o) && b.ucus <= 0 && b.gerim > 0 && Math.hypot(...v) < 3 ? (h.asili || 0) + dt : 0;
  if (h.asili > 1 && (b.p[1] < o.p[1] - .05 || Math.abs(b.p[1] - o.p[1]) <= .05 && !b.no)) { b.ucus = .8; h.asili = 0; }

  // uzun uçuştan inen çorap olduğu yere tutunur: gerilen lastik onu hemen geri çekmesin. Tuşa basınca bırakır
  if (k.iz[i].indi && h.ucan) { h.ucan = 0; if (b.yer && !b.tut && !b.topla && b.mes > 5 && !k.yayli.some(z => icinde(z, b.p))) { b.tut = { g: null, oto: 1 }; h.kal = .35; b.olay.push('tuttu'); } }
  // yaylıya uzaktan gelen (gergin lastikle inen) çorap sekmez, tutunur; yoksa lastik onu geri kaçırıyordu
  if (k.iz[i].indi && b.yer && !b.tut && !b.topla && b.gerim > .15 && k.yayli.some(z => icinde(z, b.p))) { b.tut = { g: null, oto: 1 }; h.kal = .35; b.olay.push('tuttu'); }
  if (h.kal > 0) { h.kal -= dt; if (b.tut && !b.tut.g) g.x = g.z = 0; } if (b.tut?.g || b.topla) h.ucan = 0;

  if (h.yonlu) { if (b.yer || b.tut || b.topla || b.ucus <= 0 || g.x * h.yonlu[0] + g.z * h.yonlu[2] < 0) h.yonlu = null; else g.x = g.z = 0; } // hedefe giderken ileri tuşu yolu bozmaz, geri basmak yardımı bitirir

  // tahtanın kalkık ucunda zıplayan aynı uca iner: gerilen lastik onu havada ortaya çekip fırlatmayı boşa çıkarıyordu. Yön tuşu yardımı bitirir
  if (b.yer) { h.uca = null; if (g.zip && !b.tut) for (const t of k.tahta) { const u = ustunde(t, b.p), u2 = ustunde(t, o.p); if (u * t.aci > 0 && Math.abs(u) > .25 && u * u2 < 0) { const w = Math.sign(u) * Math.max(Math.abs(u), .7) * t.c.h[0]; h.uca = [t.c.c[0] + w * Math.cos(t.yon || 0), t.c.c[2] - w * Math.sin(t.yon || 0)]; } } }
  else if (h.uca) { if (b.tut || b.topla || g.x || g.z) h.uca = null; else { v[0] = (h.uca[0] - b.p[0]) * 7; v[2] = (h.uca[1] - b.p[2]) * 7; } }

  // tahterevallinin fırlattığı çorap
  const f = k.bekle[i]; if (f) { k.bekle[i] = null; if (!b.topla && !b.tut?.g) { ucur(b, f.v, 1.3); h.ucan = 1; b.tutBek = .35; b.olay.push('firladi'); } }

  // yaylı minder
  h.bas = g.zip ? H.YAY_ZAMAN : Math.max(0, h.bas - dt); h.sonT = Math.max(0, h.sonT - dt); if (k.iz[i].indi) { h.son = k.iz[i].indi; h.sonT = H.YAY_ZAMAN; }
  if (g.zip && b.tut?.oto && !b.tut.g && b.yer && k.yayli.some(z => icinde(z, b.p))) b.tut = null;
  if (k.yayli.length && b.yer && !b.topla) {
    const z = k.yayli.find(z => icinde(z, b.p)); if (z) {
      g.sapan = false; b.sapan = 0; // yumuşak yerden sapan gerilmez, zıplanır
      const w = 1 - H.YAY_ISLAK * b.w, gel = h.sonT > 0 ? h.son : 0, or = k.iz[1 - i].indi; let y = 0, tam = false;
      if (h.bas > 0 && !b.tut) { y = Math.min(z.enCok, Math.max(z.guc, gel + H.YAY_EK)); tam = true; } // zamanında bastı
      else if (or > 5 && !b.tut && icinde(z, o.p)) { y = Math.min(z.enCok, or + H.YAY_EK); tam = true; }           // ortağı yanına düştü, onu havaya attı; tutunan yerinde kalır
      else if (k.iz[i].indi > 5 && !b.tut) y = k.iz[i].indi * .5;                                       // kendi hâline bırakınca söner
      if (b.yer) z.ez = Math.max(z.ez || 0, y ? 1 : .25);
      if (y) { const n = tam && (g.x || g.z) && !b.tut, u = n && z.hedef ? hedefe(b.p, z.hedef, y * w, g) : null; if (u) { ucur(b, u.v, u.sn + .1); h.yonlu = u.v; } else ucur(b, [n ? g.x * H.YAY_ILERI : v[0] * .6, y * w, n ? g.z * H.YAY_ILERI : v[2] * .6], tam ? 1.1 : 0); if (tam) h.ucan = 1; g.zip = false; h.bas = 0; h.sonT = 0; b.olay.push('yay'); }
    }
  }

  // ipten kayma
  const T = b.tut, G = T?.g; if (G?.kay) {
    const a = G.a, e = G.b, X = e[0] - a[0], Y = e[1] - a[1], Z = e[2] - a[2], l = Math.hypot(X, Y, Z), ayni = o.tut?.g === G, yatay = Math.hypot(X, Z) || 1;
    // yokuş aşağı basınca ya da aynı ipteki ortak kaymaya başlayınca yola çıkar
    if (h.ip !== T) { h.ip = T; h.kv = Math.max(0, (v[0] * X + v[1] * Y + v[2] * Z) / l); h.os = ayni ? o.tut.s : 1; h.git = h.kv > 1.5; }
    if (!b.sapan && (g.x * X + g.z * Z) / yatay > .4 || ayni && o.tut.s > h.os + .02) h.git = true; if (!ayni) h.os = 1; else h.os = Math.min(h.os, o.tut.s);
    const cok = (G.kay.hiz || 1) * kar(...H.KAY_HIZ, b.w), uz = b.gerim >= 1 && capa(o) && !ayni ? 1 : 0; // lastik sonuna kadar gerildiyse ortak tutar
    h.kv = h.git && !b.sapan ? h.kv + (cok * (1 - .75 * uz) - h.kv) * (1 - Math.exp(-dt * H.KAY_IVME / 9)) : 0;
    const birak = T.oto ? g.zip || (g.x || g.z) && !g.sapan && !g.topla && !h.git : !g.tut || g.zip, ux = X / l, uy = Y / l, uz2 = Z / l;
    if (T.oto && h.git) T.oto = 0, g.tut = true;                                                         // toplanıp gelen çorap da kayabilsin
    if (birak) { v[0] += ux * h.kv; v[1] += Math.max(uy * h.kv, -3); v[2] += uz2 * h.kv; h.uc = .7; b.ucus = .7; h.ip = null; }
    else if (h.kv > 0) {
      const s = Math.min(1, T.s + h.kv * dt / l), d = (s - T.s) * l; T.s = s; b.p[0] += ux * d; b.p[1] += uy * d; b.p[2] += uz2 * d; b.kayar = h.kv; b.yaw = donus(b.yaw, Math.atan2(ux, uz2), dt * 6);
      if (s >= 1) { ucur(b, [ux * h.kv * (G.kay.son ?? 1), H.KAY_SON, uz2 * h.kv * (G.kay.son ?? 1)], .5); b.tutBek = .6; h.ip = null; b.olay.push('birakti'); }
    }
  } else { h.ip = null; b.kayar = 0; }
}
const capa = o => !!o.tut;
function ucur(b, v, sn) { b.v[0] = v[0]; b.v[1] = v[1]; b.v[2] = v[2]; b.p[1] += .05; b.tut = null; b.yer = false; b.zemin = null; b.coy = b.zb = 0; b.zk = false; b.sapan = 0; b.ucus = sn; }

// ---------- oyuna bağlanış (SOZLESME.md, "Ek parçalar")
export function hareketYap(K) {
  const { D, c, m } = K; const iplar = (m.grabs || []).filter(g => g.kay); if (!iplar.length && !m.tahterevalli?.length && !(m.zones || []).some(z => z.type === 'yayli')) return null;
  D.hareket = new Hareket(m); const kd = [0, 0], son = [null, null]; let ruz = null; const V = K.THREE.Vector3;
  return {
    once(i, g, dt) { hareketAdim(c[i], c[1 - i], g, D, dt); const o = c[1 - i].uz && D.hareket.iletisi(c, i); if (o) K.yolla(o); },
    al(o) { const j = c.findIndex(b => b.uz); if (j >= 0) D.hareket.al(j, o); },
    don() { D.hareket.don(); for (const b of c) b.hk = null; },
    poz(i, s) { // ipte kayan çorap yolun ucuna bakar; ortağınki ekranda gördüğümüz hızdan anlaşılır
      const b = c[i], G = b.tut?.g; kd[i] = G?.kay ? b.uz ? Math.hypot(...b.v) : b.kayar || 0 : 0; if (kd[i] > 2) { s.look = new V(...G.b); s.expression = kd[i] > 7 ? 'happy' : 'normal'; }
    },
    kamera(q, i, dt) { if (!(kd[i] > 3)) return false; q.k.fov += dt * 5 * kd[i]; q.k.updateProjectionMatrix(); return true; },
    sonra() { const i = K.aktif(), v = kd[i] / 10, p = c[i].p; if (v > .2 && !ruz) ruz = K.ses.loop('wind', { pos: p }); if (ruz) { ruz.set?.({ volume: v * .7, rate: .8 + v * .5, pos: p }); if (v <= .2) { ruz.stop?.(); ruz = null; } } },
    ipucu(i) {
      const b = c[i], o = c[1 - i]; if (b.tut?.g?.kay) return b.kayar ? null : 'kay';
      const z = D.hareket.yayli.find(z => icinde(z, b.p)); if (z && b.yer) return 'yayli'; for (const t of D.hareket.tahta) { const k = b.yer ? ustunde(t, b.p) : 0; if (Math.abs(k) > .25) return k * t.aci > 0 ? 'atla' : 'bekle'; } return null;
    },
    at() { ruz?.stop?.(); },
  };
}
