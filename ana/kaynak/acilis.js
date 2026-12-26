// Açılış sahnesi: 1. bölüm ilk kez açılınca 16 saniyelik kısa film. Çoraplar neden kaçıyor, kural ne?
// Yalnız çorap neşeyle zıplar, HÜPLER 3000 onu yutar; bizimkiler lastiği bileklerine takar, süpürge çifti yutamaz.
// Ek parça (SOZLESME.md, sürüm 6). Boşluk, Enter ya da tıklama geçer. localStorage 'ct-acilis' = '1' ise oynamaz.
import { createSock, KARAKTERLER } from './parcalar.js';
import { supurgeYap } from './supurge.js';

const SON = 16.4, GECIS = 1.5;             // film süresi, oyun kamerasına süzülme
const YAZI = {
  tr: { mirildan: 'La la laaa…', gok: 'Hı?', geger: 'Gaarp! Pardon.', tek: 'Tek kalanı yutuyor!', cift: 'Öyleyse çift olalım!', bogul: 'Öhö! Çift boğazıma takılıyor!', baslik: 'ÇORABIN TEKİ', kural: 'Tek kalanı yutar, çifti yutamaz. Birlikte kaçın!', gec: 'Geç', tus: 'Boşluk' },
  en: { mirildan: 'La la laaa…', gok: 'Huh?', geger: 'Buuurp! Pardon.', tek: 'It eats single socks!', cift: 'Then let’s be a pair!', bogul: 'Ack! Pairs get stuck in my throat!', baslik: 'ÇORABIN TEKİ', kural: 'It swallows singles, never a pair. Escape together!', gec: 'Skip', tus: 'Space' },
  de: { mirildan: 'La la laaa…', gok: 'Hä?', geger: 'Rülps! Verzeihung.', tek: 'Der frisst Einzelsocken!', cift: 'Dann sind wir eben ein Paar!', bogul: 'Öhö! Ein Paar bleibt mir im Hals stecken!', baslik: 'ÇORABIN TEKİ', kural: 'Einzelne verschluckt er, ein Paar nie. Flieht zusammen!', gec: 'Überspringen', tus: 'Leertaste' },
};
const oku = (a) => { try { return localStorage.getItem(a); } catch { return null; } };
const yaz = (a, v) => { try { localStorage.setItem(a, v); } catch { /* kapalı depolama */ } };

export function acilisYap(K) {
  if (K.ad !== 'camasir-odasi') return null;
  const cevrimici = K.mod() === 'online', kuran = K.kuran();
  if (K.dene && oku('ct-acilis') !== '0') return null;                          // ?dene: öbür denemeleri kilitlemesin, '0' yazılırsa oynar
  const gorulen = oku('ct-acilis') === '1'; if (!cevrimici && gorulen) return null;
  const { THREE, ses, sahne } = K, V3 = THREE.Vector3, V = (x, y, z) => new V3(x, y, z);
  const kis = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, yum = (t) => t * t * (3 - 2 * t), ara = (t, a, b) => yum(kis((t - a) / (b - a)));
  let F = null;                              // oynayan film; null ise parça uyur

  function kur(t0 = 0) {
    const L = YAZI[oku('ct-dil')] || YAZI.tr, secili = K.k.map((k) => k.options?.karakter), kar = KARAKTERLER.find((x) => x.k === 'corap' && !secili.includes(x.k)) || KARAKTERLER.find((x) => !secili.includes(x.k)) || KARAKTERLER[0];
    const at = [], tek = createSock(THREE, { karakter: kar.k, renk: 1, tek: 'sol', fur: K.ayar().quality !== 'low' }), renk = kar.renk?.[1] || '#e07a5f';
    const sup = supurgeYap({ THREE, eklenti: K.eklenti, kalite: K.ayar().quality }); sahne.add(tek.group, sup.group);
    const dugme = new THREE.Group(), dm = new THREE.MeshStandardMaterial({ color: '#ffc233', roughness: .35 }), dk = new THREE.MeshStandardMaterial({ color: '#6b4310', roughness: .8 }), dg = new THREE.CylinderGeometry(.3, .3, .09, 28), dh = new THREE.TorusGeometry(.27, .05, 10, 28), dd = new THREE.CylinderGeometry(.05, .05, .1, 10);
    dugme.add(new THREE.Mesh(dg, dm)); const kenar = new THREE.Mesh(dh, dm); kenar.rotation.x = Math.PI / 2; kenar.position.y = .05; dugme.add(kenar); for (const [x, z] of [[.09, .09], [-.09, .09], [.09, -.09], [-.09, -.09]]) { const d = new THREE.Mesh(dd, dk); d.position.set(x, 0, z); dugme.add(d); } dugme.traverse((o) => { o.castShadow = true; }); dugme.visible = false; sahne.add(dugme);
    at.push(() => { sahne.remove(tek.group, sup.group, dugme); tek.dispose(); sup.dispose(); dg.dispose(); dh.dispose(); dd.dispose(); dm.dispose(); dk.dispose(); });

    const kat = document.createElement('div'); kat.className = 'ct-acilis'; (document.getElementById('arayuz') || document.body).append(kat);
    kat.innerHTML = `<style>
.ct .hud{opacity:0!important}
.ct-acilis{position:absolute;inset:0;overflow:hidden;pointer-events:none;color:#fff1dc;font:800 max(16px,min(2vw,3.5vh))/1.1 "CT Dar",sans-serif}
.ct-acilis i{position:absolute;left:0;right:0;height:9%;background:#0b1114}.ct-acilis i.u{top:0}.ct-acilis i.a{bottom:0}
.ct-acilis b{position:absolute;left:0;top:0;background:#fff6e6;color:#22303a;padding:.32em .6em .38em;border-radius:.6em;white-space:nowrap;opacity:0;transform-origin:50% 100%;box-shadow:0 .15em .5em #0007}
.ct-acilis b.d{background:#d8262f;color:#fff}
.ct-acilis b:after{content:"";position:absolute;left:50%;bottom:-.34em;margin-left:-.4em;border:.4em solid transparent;border-top-color:#fff6e6;border-bottom:0}.ct-acilis b.d:after{border-top-color:#d8262f}
.ct-acilis .g{position:absolute;right:2.2em;bottom:9%;transform:translateY(calc(100% + (min(9vh,5em) - 100%)/2));font-size:.72em;opacity:.9}.ct-acilis .g kbd{font:inherit;background:#fff1dc;color:#0b1114;padding:.12em .5em;border-radius:.3em;margin-right:.45em}
.ct-acilis .t{position:absolute;left:6%;right:6%;top:17%;text-align:center;opacity:0;text-shadow:0 .06em .3em #000a}.ct-acilis .t h1{margin:0;font-size:4.2em;line-height:1;color:#ffc233}.ct-acilis .t p{display:inline-block;margin:.35em 0 0;font-size:1.25em;background:#0b3a45e8;padding:.35em .7em .42em;border-radius:.4em}
</style><i class="u"></i><i class="a"></i><b></b><div class="t"><h1></h1><p></p></div><div class="g"><kbd></kbd><span></span></div>`;
    const $ = (s) => kat.querySelector(s); $('h1').textContent = L.baslik; $('p').textContent = L.kural; $('kbd').textContent = L.tus; $('.g span').textContent = L.gec; at.push(() => kat.remove());
    const motor = ses.loop('vacuum', { pos: [6, 1, -3], volume: 0 }); at.push(() => motor?.stop?.());
    K.ek('kovalama')?.gizle?.(true); at.push(() => K.ek('kovalama')?.gizle?.(false)); at.push(() => { K.lastik.o.visible = true; });
    F = { t: t0, L, tek, renk, sup, dugme, kat, $, motor, at, oldu: new Set(), kam: new THREE.PerspectiveCamera(40, 16 / 9, .08, K.kam()[0].k.far), bal: null, durdu: false, sp: V(4, 0, -3.3), sy: -Math.PI / 2, tp: V(-22, 0, -3.6), ty: .5, dp: V(0, 0, 0), dv: V(0, 0, 0) };
    addEventListener('keydown', tus, true); addEventListener('pointerdown', tus, true); at.push(() => { removeEventListener('keydown', tus, true); removeEventListener('pointerdown', tus, true); });
  }
  function tus(e) {
    if (!F || F.durdu || document.querySelector('.ct .hud:not(.on)')) return;      // duraklatma ekranı açıkken tuşlar onundur
    if (e.type === 'keydown' && (e.repeat || !['Space', 'Enter', 'NumpadEnter'].includes(e.code))) return;
    gec(); if (cevrimici) K.yolla({ gec: 1 });
  }
  function gec() { if (F && F.t < SON - GECIS) { F.t = SON - GECIS; F.atla = true; F.bal = null; } }
  function kapat() { if (!F) return; const f = F; F = null; for (const x of f.at) x(); }

  // Olay bir kez çalışır
  const an = (t, ad, is) => { if (F.t >= t && !F.oldu.has(ad)) { F.oldu.add(ad); if (F.t < t + .6 && !F.atla) is(); } };
  const cal = (ad, p, volume = 1, rate = 1) => { try { ses.play(ad, { pos: p?.toArray?.() || p, volume, rate }); } catch { /* ses yok */ } };
  const de = (metin, yer, sure, d = false) => { F.bal = { metin, yer, t: 0, sure, d }; const b = F.$('b'); b.textContent = metin; b.className = d ? 'd' : ''; };
  const bas = (i) => () => V(K.c[i].p[0], K.c[i].p[1] + 1.25, K.c[i].p[2]);
  const agz = V(0, 0, 0), g0 = V(0, 0, 0);

  function oyna(dt) {
    const f = F, t = (f.t += dt), L = f.L; f.sup.agiz.getWorldPosition(agz);
    // ---- süpürgenin yolu
    const once = f.sp.clone();
    if (t < 6.8) { f.sp.set(6 - 19.2 * ara(t, 2.5, 4.5), 0, -3.3); f.sy = -Math.PI / 2; }
    else if (t < 11.2) { const u = ara(t, 8.6, 10.6); f.sp.set(-13.2 - 7.4 * u, 0, -3.3 + 1 * u); f.sy = -Math.PI / 2 - Math.PI / 2 * u; }
    else { const u = ara(t, 11.2, 12.2), v = ara(t, 13.2, 14.6), w = ara(t, 14.6, SON); f.sp.set(-20.6 - .8 * u + 1 * v - 9 * ara(t, 14.9, SON - .3), 0, -2.3 - 3.4 * u + 4.2 * v + 11 * w); f.sy = -Math.PI; }
    const hiz = dt > 0 ? Math.min(12, once.distanceTo(f.sp) / dt) : 0, cek = t > 4.7 && t < 6.15 ? 1 : t > 12 && t < 12.7 ? 1 : 0;
    const drum = V(-20, 2.6, -16.9);
    f.sup.group.position.copy(f.sp); f.sup.group.rotation.y = f.sy;
    const uc = t > 4.6 && t < 6.2 ? [f.tp.x + 1.9 - .9 * ara(t, 5.2, 6), .9, f.tp.z] : t > 11.6 && t < 13.2 ? [-20, 2.6 + (t > 12.5 ? Math.sin(t * 40) * .12 : 0), -11.4 - 1 * ara(t, 11.7, 12.2)] : null;
    f.sup.update(dt, { hiz, emis: Math.max(cek, .25), isik: t > 2 ? 1 : 0, bakis: t < 6.4 ? [f.tp.x, .8, f.tp.z] : t < 8.6 ? f.kam.position.toArray() : drum.toArray(), uc, ofke: t > 13 ? 1 : t > 4.4 && t < 6.2 ? .6 : .15, dolu: t > 12.3 && t < 13.1, bitik: 0, uyku: 0 });
    f.motor?.set?.({ pos: f.sp.toArray(), volume: (cek ? 1 : .6) * ara(t, 1.7, 3.6) * (1 - ara(t, SON - 1.4, SON)) });

    // ---- yalnız çorap
    const s = { velocity: V(0, 0, 0), grounded: true, wet: 0, expression: 'happy' }; let boy = 1;
    if (t < 6.35) {
      if (t < 2.5) { const h = t * 1.55 % 1, y = Math.sin(Math.PI * Math.min(1, h / .72)); f.tp.set(-22.7 + t * .36, y > .001 && h < .72 ? y * .75 : 0, -3.6 + Math.sin(t * 2) * .15); s.anim = h < .4 ? 'jump' : h < .72 ? 'fall' : 'land'; s.grounded = h >= .72; s.velocity.set(.36, Math.cos(Math.PI * h / .72) * 3, 0); f.ty = .75; }
      else if (t < 4.7) { f.tp.y = 0; f.ty += (1.45 - f.ty) * (1 - Math.exp(-dt * 7)); s.anim = 'idle'; s.expression = t < 3 ? 'surprised' : 'scared'; s.look = V(f.sp.x - 2.6, 2.2, f.sp.z); f.tp.x = -21.8 + (t > 3.4 ? Math.sin(t * 55) * .02 : 0); }
      else if (t < 5.75) { const u = ara(t, 4.7, 5.75); f.tp.x = -21.8 + u * 1.1; f.ty = 1.45 - Math.PI * ara(t, 4.75, 5); s.anim = 'move'; s.velocity.set(-5, 0, 0); s.expression = 'scream'; s.pull = V(.9 * u + .1, .15, 0); }   // kaçmaya çalışır, yer kayar
      else { const u = kis((t - 5.75) / .5); f.vb ||= f.tp.clone(); f.tp.copy(f.vb).lerp(g0.copy(agz).setY(agz.y - .3 * (1 - u)), u * u); boy = 1 - .85 * u * u; s.anim = 'launch'; s.grounded = false; s.velocity.set(9, 2, 0); s.expression = 'scream'; f.ty = -Math.PI / 2; }
      f.tek.group.position.copy(f.tp); f.tek.group.rotation.y = f.ty; f.tek.group.scale.setScalar(boy); f.tek.update(dt, s);
    }
    f.tek.group.visible = t < 6.25;

    // ---- sesler, laflar, yutma, geğirme
    const tb = () => V(f.tp.x, f.tp.y + 1.25, f.tp.z), sb = () => V(f.sp.x + Math.sin(f.sy) * 1.6, 5.1, f.sp.z + Math.cos(f.sy) * 1.6);
    an(.15, 'la', () => { de(L.mirildan, tb, 1.9); cal('sock_happy', f.tp, .8); }); for (let i = 1; i < 4; i++) an(i / 1.55, 'z' + i, () => cal('jump', f.tp, .5));
    an(2.6, 'hi', () => de(L.gok, tb, 1)); an(3.2, 'kork', () => cal('sock_scared', f.tp)); an(4.7, 'em', () => cal('vacuum_suck', f.sp)); an(5.1, 'cig', () => cal('sock_scared', f.tp, 1, 1.15));
    an(6.2, 'yut', () => { f.sup.yut(f.renk); cal('vacuum_caught', f.sp); });
    an(7.3, 'geg', () => { f.sup.oksur(); de(L.geger, () => V(f.sp.x - 2, 5.4, f.sp.z), 1.6, true); cal('robot_carp', f.sp, .7, .6); f.dugme.visible = true; f.dp.copy(agz); f.dv.set(-2.6, 4.8, 4.2); });
    if (f.dugme.visible) { f.dv.y -= 14 * dt; f.dp.addScaledVector(f.dv, dt); if (f.dp.y < .06) { f.dp.y = .06; if (f.dv.y < -1.5) { cal('peg', f.dp, .7); f.dv.y *= -.42; } else f.dv.y = 0; f.dv.x *= .75; f.dv.z *= .75; } const h = Math.min(1, Math.hypot(f.dv.x, f.dv.z)); f.dugme.position.copy(f.dp); f.dugme.rotation.x += h * dt * 9; if (f.dp.y <= .061) f.dugme.rotation.x *= 1 - Math.min(1, dt * 9); }
    an(9.05, 'tek', () => { de(L.tek, bas(1), 1.15); cal('sock_scared', K.c[1].p, .8); }); an(10.25, 'cift', () => { de(L.cift, bas(0), 1.25); cal('sock_effort', K.c[0].p, .8); });
    an(10.75, 'tak', () => { cal('twang', K.c[0].p); K.lastik.cal?.(1); }); K.lastik.o.visible = t >= 10.75 || !!f.atla;
    an(12, 'em2', () => cal('vacuum_suck', f.sp)); an(13, 'oks', () => { f.sup.oksur(16); cal('robot_carp', f.sp, .8, .55); de(L.bogul, sb, 1.6, true); }); an(13.3, 'sev', () => cal('sock_happy', K.c[0].p));
    if (f.bal && (f.bal.t += dt) > f.bal.sure) f.bal = null;
  }

  // ---- çekimler: [başlangıç, konum0, bakış0, konum1, bakış1, açı]
  const CEKIM = [
    [0, [-21.2, 1.3, 1.6], [-21.2, 1.75, -9], [-21.3, 1.25, .9], [-21.2, 1.65, -9], 42],
    [2.9, [-24.6, 2, 4.6], [-18.4, 1.7, -4.6], [-23.8, 1.8, 3.8], [-18.4, 1.8, -4.2], 46],
    [6.5, [-25.4, 2.2, 3.2], [-17.6, 2.3, -3.2], [-24.8, 2, 2.4], [-17.6, 2.2, -3.2], 44],
    [8.75, [-20, 3.1, -11.7], [-20, 2.35, -17], [-20, 3, -12.3], [-20, 2.35, -17], 40],
    [11.3, [-20, 3.35, -19.4], [-20, 2.7, -10], [-20, 3.25, -19.1], [-20, 2.8, -10], 52],
  ], _p = V(0, 0, 0), _b = V(0, 0, 0), _q = V(0, 0, 0);
  function kadraj() {
    const t = F.t; let i = CEKIM.length - 1; while (i && t < CEKIM[i][0]) i--; const c = CEKIM[i], u = yum(kis((t - c[0]) / ((CEKIM[i + 1]?.[0] ?? SON) - c[0])));
    _p.fromArray(c[1]).lerp(_q.fromArray(c[3]), u); _b.fromArray(c[2]).lerp(_q.fromArray(c[4]), u);
    if (t > 12.9 && t < 13.5 || t > 7.3 && t < 7.7 || t > 4.7 && t < 5.7) { const g = t > 7 ? .035 : .014; _p.x += Math.sin(t * 97) * g; _p.y += Math.sin(t * 121) * g; }
    F.kam.position.copy(_p); F.kam.up.set(0, 1, 0); F.kam.lookAt(_b); F.kam.fov = c[5];
  }

  const baslar = (t0) => { if (F) return; kur(t0); };
  if (!cevrimici || (kuran && !gorulen)) baslar(0);

  return {
    kilit: () => !!F && F.t < SON - .35,
    poz(i, s) {
      if (!F) return; const t = F.t; s.velocity = V(0, 0, 0); s.faceTo = null;
      if (t < 2.5) { s.expression = 'neutral'; s.look = F.tp; } else if (t < 8.75) { s.expression = t < 4.7 ? 'surprised' : 'scared'; s.look = F.sp; }
      else if (t < 10.75) { const ort = V(...K.c[1 - i].p); ort.y += .8; const bak = V(-20, 2.8, -11); s.expression = i ? 'scared' : t > 10.2 ? 'effort' : t > 9.4 ? 'surprised' : 'scared'; s.look = s.faceTo = (i ? t > 10.1 : t > 9.2 && t < 9.9 || t > 10.35) ? ort : bak; if (!i && t > 10.4) s.anim = 'grab'; }
      else if (t < 11.3) { s.expression = 'happy'; s.look = s.faceTo = V(-20, 2.9, -11); }
      else if (t < 13) { s.expression = 'scared'; s.look = V(-20, 2.6, -12); } else { const ort = V(...K.c[1 - i].p); ort.y += .8; s.expression = 'happy'; s.look = ort; if (t < 14.7) s.faceTo = ort; }
    },
    ciz(dt) {
      if (!F) return; F.durdu = dt === 0; oyna(dt); const t = F.t;
      if (t > 8.75 && t < 10.7 || t > 11.6 && t < 12.9) K.k.forEach((k, i) => { k.group.position.x += Math.sin(t * 60 + i * 2) * .018; });         // titreme
      if (t > 10.75 && t < 11.2) { const h = Math.sin(Math.PI * (t - 10.75) / .45) * .38; K.k.forEach((k) => { k.group.position.y += h; }); }      // lastik şak diye oturur
      if (t > 13.1 && t < 14.3) { const h = Math.abs(Math.sin(Math.PI * (t - 13.1) / .4)) * .28; K.k.forEach((k) => { k.group.position.y += h; }); }
    },
    kamera(q) {
      if (!F) return false; kadraj(); const e = yum(kis((F.t - (SON - GECIS)) / GECIS));
      q.giris = F.t < SON - GECIS - .1 ? .001 : 0;                                                                                               // arayüz yol göstermeyi bekletsin
      F.kam.aspect = innerWidth / innerHeight;
      if (F.atla) return false;                                                          // geçildiyse doğrudan oyun
      if (e > 0) { _q.copy(q.k.position); F.kam.position.lerp(_q, e); F.kam.quaternion.slerp(q.k.quaternion, e); F.kam.fov += (q.k.fov - F.kam.fov) * e; }
      F.kam.updateProjectionMatrix(); if (K.mod() === 'local') return true;
      q.k.position.copy(F.kam.position); q.k.quaternion.copy(F.kam.quaternion); q.k.fov = F.kam.fov; q.k.updateProjectionMatrix(); return true;
    },
    sonra(dt) {
      if (!F) return; const t = F.t, W = innerWidth, H = innerHeight, bitis = ara(t, SON - 1, SON - .3), $ = F.$, cift = K.mod() === 'local';
      if (cift && !F.atla && t < SON - .25) { const r = K.renderer; r.setScissorTest(false); r.setViewport(0, 0, W, H); r.render(sahne, F.kam); }            // bölünmüş ekranda film tek kare
      F.kat.style.visibility = dt === 0 ? 'hidden' : ''; const ser = ara(t, 0, .4) * (1 - bitis) * (F.atla ? 0 : 1);
      $('.u').style.transform = `translateY(${-100 * (1 - ser)}%)`; $('.a').style.transform = `translateY(${100 * (1 - ser)}%)`; $('.g').style.opacity = F.atla ? 0 : .9 * ser;
      $('.t').style.opacity = F.atla ? 1 - ara(t, SON - .5, SON) : ara(t, 13.9, 14.3) * (1 - ara(t, SON - .3, SON));
      const b = $('b'), B = F.bal; let gor = 0; if (B) { const p = B.yer().project(F.kam); if (p.z < 1) { const bw = b.offsetWidth / 2 + 8, x = kis((p.x + 1) / 2 * W, bw, W - bw), y = Math.max(H * .1 + b.offsetHeight + 8, (1 - p.y) / 2 * H); gor = kis(B.t * 7) * kis((B.sure - B.t) * 6); b.style.transform = `translate(${x}px,${y - 10}px) translate(-50%,-100%) scale(${.6 + .4 * gor + .12 * Math.sin(Math.PI * kis(B.t * 5))})`; } } b.style.opacity = gor;
      if (t >= SON) { yaz('ct-acilis', '1'); K.kam().forEach((q) => { q.giris = 0; }); kapat(); }
    },
    hepsi() { if (cevrimici && kuran && F && !F.atla) K.yolla({ t: F.t }); },
    al(o) { if (o.gec) gec(); else if (typeof o.t === 'number' && !kuran) baslar(kis(o.t, 0, SON)); },
    bitti: kapat, at: kapat,
  };
}
