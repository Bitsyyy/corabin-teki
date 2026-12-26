// Çorabın Teki: müzik ve sesler. İçe aktarma yok, window'a bir şey yazmaz.
// createAudio({ base }) dosyaları ağdan/diskten, createAudio({ yukle }) ise yukle('ogg/<dosya>') -> ArrayBuffer ile alır.
const LISTE = /*LISTE*/null/*LISTE*/;

// Bölüm kimlikleri de müzik adı olarak geçer.
const MUZIK = { 'camasir-odasi': 'laundry', 'camasir-ipi': 'clothesline', 'yatak-alti': 'underbed', cekmece: 'drawer' };
// Haritalardaki eşya adları -> ses. Yay, tente ve çekmece tek seslerdir, play() ile çalınır.
const ESYA = { supurge: 'robot', fon: 'dryer', legen: 'water', makine: 'washer', 'camasir-makinesi': 'washer', kurutma: 'dryer', kurutucu: 'dryer', ruzgar: 'wind', su: 'water', oda: 'room', 'muzik-kutusu': 'muzik_kutusu' };
const ORTAM = new Set(['wind', 'room', 'kuslar', 'washer', 'water', 'klima', 'bez', 'sepet', 'makara', 'kedi', 'vazo', 'saat', 'kalorifer', 'termofor', 'misket', 'muzik_kutusu']);
// Aynı sesin üst üste binmemesi için en kısa aralık (sn).
const ARALIK = { step_dry: 0.07, step_wet: 0.07, ui_move: 0.05, land_soft: 0.08, land_wet: 0.08, land_hard: 0.08, sock_happy: 0.4, sock_scared: 0.6, sock_effort: 0.5 };
// Bu sesler çalarken müzik kısa süre geri çekilir: [oran, süre].
const KIS = { chapter_win: [0.12, 2.6], final_win: [0.05, 6], lose: [0.12, 2.6], unlock: [0.5, 1.2], vacuum_caught: [0.4, 1.1] };
const EN_COK_SES = 28;
const GENEL = 0.35;           // bütün oyunun ses düzeyi: ayarlar ortadayken rahat, tam açıkken gür
const ILK_GIRIS = 5;          // açılışta müziğin yumuşak girişi (sn)

export const SESLER = Object.keys(LISTE.sfx), DONGULER = Object.keys(LISTE.loops), MUZIKLER = Object.keys(LISTE.music);

export function createAudio({ base = './ses/', yukle = null, context = null } = {}) {
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
  const ctx = context || new AC({ latencyHint: 'interactive' });
  const kaz = (v = 1, hedef = null) => { const g = ctx.createGain(); g.gain.value = v; if (hedef) g.connect(hedef); return g; };
  const kay = (p, v, tc = 0.05) => { p.cancelScheduledValues(ctx.currentTime); p.setTargetAtTime(v, ctx.currentTime, tc); };
  const sikistir = (v, a = 0, b = 1) => Math.min(b, Math.max(a, Number.isFinite(v) ? v : a));

  const sinir = ctx.createDynamicsCompressor();
  Object.assign(sinir.threshold, { value: -8 }); sinir.ratio.value = 12; sinir.attack.value = 0.003; sinir.release.value = 0.18; sinir.knee.value = 6;
  const cikis = kaz(GENEL, ctx.destination), ana = kaz(1, sinir); sinir.connect(cikis);
  const yol = { music: kaz(0.7, ana), sfx: kaz(1, ana), ambience: kaz(0.8, ana) };
  // Islak çorap: müzik ve ortam su altındaymış gibi boğulur.
  const suzgec = (hedef) => { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 20000; f.Q.value = 0.5; f.connect(hedef); return f; };
  const muzikSuzgec = suzgec(yol.music), ortamSuzgec = suzgec(yol.ambience);
  const kisici = kaz(1, muzikSuzgec), durak = kaz(1, kisici);

  const tampon = new Map(), son = new Map(), sonSecim = new Map(), calan = new Set(), donguler = new Set();
  let ilkMuzik = true, durum = { chase: 0, wet: 0 }, istenen = null, parca = null, sira = 0, bitti = false;

  async function getir(dosya) {
    if (yukle) return yukle('ogg/' + dosya);
    const r = await fetch(base + 'ogg/' + dosya);
    if (!r.ok) throw new Error('ses yok: ' + dosya);
    return r.arrayBuffer();
  }
  function al(ad) {
    if (!tampon.has(ad)) {
      const p = getir(LISTE.files[ad]).then((b) => ctx.decodeAudioData(b)).then((b) => (p.hazir = b));
      p.catch(() => tampon.delete(ad));
      tampon.set(ad, p);
    }
    return tampon.get(ad);
  }
  function konumla(pos, hedef) {
    if (!pos) return { giris: hedef, pan: null };
    const p = ctx.createPanner();
    p.panningModel = 'equalpower'; p.distanceModel = 'inverse'; p.refDistance = 5; p.maxDistance = 80; p.rolloffFactor = 1.1;
    p.connect(hedef); tasi(p, pos); return { giris: p, pan: p };
  }
  function tasi(p, [x, y, z]) {
    if (p.positionX) { p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; } else p.setPosition(x, y, z);
  }

  function play(ad, { pos = null, volume = 1, rate = 1 } = {}) {
    const secenek = LISTE.sfx[ad];
    if (!secenek || bitti || ctx.state !== 'running') return false;
    const an = ctx.currentTime;
    if (an - (son.get(ad) ?? -9) < (ARALIK[ad] ?? 0.03)) return false;
    let i = Math.floor(Math.random() * secenek.length);
    if (ad === 'countdown') i = rate > 1 ? 1 : 0;                      // 3-2-1 için play('countdown'), "başla" için rate: 2
    else if (secenek.length > 1 && i === sonSecim.get(ad)) i = (i + 1) % secenek.length;
    const b = tampon.get(secenek[i])?.hazir;
    if (!b) { al(secenek[i]).catch(() => {}); return false; }
    if (calan.size >= EN_COK_SES) { const ilk = calan.values().next().value; calan.delete(ilk); ilk.stop(); }
    son.set(ad, an); sonSecim.set(ad, i);
    const s = ctx.createBufferSource(), g = kaz(sikistir(volume, 0, 2));
    s.buffer = b;
    s.playbackRate.value = ad === 'countdown' ? 1 : sikistir(rate, 0.25, 4) * (/^(step|jump|land|grab|release|drip|sock)/.test(ad) ? 0.95 + Math.random() * 0.1 : 1);
    const { giris, pan } = konumla(pos, yol.sfx);
    s.connect(g); g.connect(giris); s.start(); calan.add(s);
    s.onended = () => { calan.delete(s); s.disconnect(); g.disconnect(); pan?.disconnect(); };
    if (KIS[ad]) { const [oran, sure] = KIS[ad]; kay(kisici.gain, oran, 0.04); kisici.gain.setTargetAtTime(1, an + sure, 0.5); }
    return true;
  }

  function loop(ad, { pos = null, volume = 1, rate = 1 } = {}) {
    const ses = ESYA[ad] || ad, lastik = ses === 'elastic_stretch', dosya = LISTE.loops[ses];
    const g = kaz(0), { giris, pan } = konumla(pos, ORTAM.has(ses) ? ortamSuzgec : yol.sfx);
    g.connect(giris);
    let s = null, v = lastik ? 0 : volume, r = rate, dur = false;
    const h = {
      set(o = {}) {
        if (dur) return h;
        if (lastik && o.tension != null) { const t = sikistir(o.tension); v = t < 0.04 ? 0 : 0.15 + 0.85 * t * t; r = 0.7 + 1.1 * t; }
        if (o.volume != null) v = o.volume;
        if (o.rate != null) r = o.rate;
        if (o.pos && pan) tasi(pan, o.pos);
        kay(g.gain, sikistir(v, 0, 2)); if (s) kay(s.playbackRate, sikistir(r, 0.25, 4));
        return h;
      },
      stop(sure = 0.15) {
        if (dur) return; dur = true; donguler.delete(h); kay(g.gain, 0, sure / 3);
        if (s) { s.onended = () => { s.disconnect(); g.disconnect(); pan?.disconnect(); }; s.stop(ctx.currentTime + sure * 2); }
      },
    };
    if (!dosya) return h;                                              // bilinmeyen ad oyunu durdurmaz
    donguler.add(h);
    al(dosya).then((b) => {
      if (dur || bitti) return;
      s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = r; s.connect(g);
      s.start(0, Math.random() * b.duration);
      kay(g.gain, sikistir(v, 0, 2), lastik ? 0.05 : 0.6); kay(s.playbackRate, sikistir(r, 0.25, 4));   // ortam sesi birden patlamasın
    }).catch(() => {});
    return h;
  }

  function birak(p, sure) {
    kay(p.g.gain, 0, sure / 3);
    for (const s of p.kaynak) { s.onended = () => { s.disconnect(); p.g.disconnect(); }; s.stop(ctx.currentTime + sure * 2); }
  }
  async function music(id, { fade = 1.2 } = {}) {
    const ad = id ? MUZIK[id] || id : null;
    if (ad === istenen) return;
    istenen = ad; const no = ++sira;
    if (parca) { birak(parca, fade); parca = null; }
    if (!ad || !LISTE.music[ad]) return;
    const { calm, chase } = LISTE.music[ad];
    let b;
    try { b = await Promise.all([al(calm), chase ? al(chase) : null]); } catch { if (no === sira) istenen = null; return; }
    if (no !== sira || bitti) return;
    // Çözülmüş müzik yer kaplar: yalnız çalan parça bellekte kalır.
    for (const m of Object.values(LISTE.music)) for (const f of [m.calm, m.chase]) if (f && f !== calm && f !== chase) tampon.delete(f);
    const g = kaz(0, durak), kg = kaz(0, g), an = ctx.currentTime + 0.06, kaynak = [];
    b.forEach((x, i) => { if (!x) return; const s = ctx.createBufferSource(); s.buffer = x; s.loop = true; s.loopEnd = b[0].duration; s.connect(i ? kg : g); s.start(an); kaynak.push(s); });
    parca = { g, kg, kaynak }; kay(g.gain, 1, (ilkMuzik ? ILK_GIRIS : Math.max(fade, 2)) / 3); ilkMuzik = false; uygula();
  }
  function uygula() {
    const { chase, wet } = durum;
    if (parca) kay(parca.kg.gain, Math.pow(chase, 1.3), chase > 0.5 ? 0.25 : 0.7);
    kay(muzikSuzgec.frequency, 20000 * Math.pow(0.035, wet), 0.18);
    kay(ortamSuzgec.frequency, 20000 * Math.pow(0.07, wet), 0.18);
  }

  return {
    context: ctx,
    async load(ilerleme) {
      const adlar = [...new Set([...Object.values(LISTE.sfx).flat(), ...Object.values(LISTE.loops)])]; let n = 0;
      await Promise.all(adlar.map((a) => al(a).catch(() => {}).then(() => ilerleme?.(++n / adlar.length))));
    },
    unlock: () => (ctx.state === 'running' ? Promise.resolve() : ctx.resume()),
    play, loop, music,
    setState(o = {}) {
      const y = { chase: o.chase != null ? sikistir(o.chase) : durum.chase, wet: o.wet != null ? sikistir(o.wet) : durum.wet };
      if (Math.abs(y.chase - durum.chase) < 0.01 && Math.abs(y.wet - durum.wet) < 0.01) return;   // her karede çağrılabilir
      durum = y; uygula();
    },
    setListener([x, y, z], [fx, fy, fz] = [0, 0, -1]) {
      const l = ctx.listener;
      if (l.positionX) {
        l.positionX.value = x; l.positionY.value = y; l.positionZ.value = z;
        l.forwardX.value = fx; l.forwardY.value = fy; l.forwardZ.value = fz; l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0;
      } else { l.setPosition(x, y, z); l.setOrientation(fx, fy, fz, 0, 1, 0); }
    },
    setVolume(ne, v) { const k = { music: 0.7, sfx: 1, ambience: 0.8 }[ne]; if (k) kay(yol[ne].gain, k * Math.pow(sikistir(v), 1.6)); },
    duck(acik) { kay(durak.gain, acik ? 0.3 : 1, 0.15); },              // duraklatma ekranı
    dispose() {
      bitti = true; sira++;
      for (const h of [...donguler]) h.stop(0.02);
      for (const s of calan) s.stop();
      if (parca) birak(parca, 0.02);
      parca = null; tampon.clear();
      if (!context) ctx.close(); else cikis.disconnect();
    },
  };
}
