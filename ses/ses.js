// Çorabın Teki: müzik ve sesler. İçe aktarma yok, window'a bir şey yazmaz.
// createAudio({ base }) dosyaları ağdan/diskten, createAudio({ yukle }) ise yukle('ogg/<dosya>') -> ArrayBuffer ile alır.
const LISTE = {"sfx":{"jump":["jump_1","jump_2","jump_3"],"land_soft":["land_soft_1","land_soft_2","land_soft_3"],"land_hard":["land_hard_1","land_hard_2","land_hard_3"],"land_wet":["land_wet_1","land_wet_2","land_wet_3"],"step_dry":["step_dry_1","step_dry_2","step_dry_3","step_dry_4","step_dry_5"],"step_wet":["step_wet_1","step_wet_2","step_wet_3","step_wet_4","step_wet_5"],"grab":["grab_1","grab_2","grab_3"],"release":["release_1","release_2","release_3"],"launch_dry":["launch_dry_1","launch_dry_2","launch_dry_3"],"launch_wet":["launch_wet_1","launch_wet_2","launch_wet_3"],"twang":["twang_1","twang_2","twang_3"],"get_wet":["get_wet_1","get_wet_2"],"get_dry":["get_dry_1","get_dry_2"],"splash":["splash_1","splash_2"],"drip":["drip_1","drip_2","drip_3","drip_4"],"checkpoint":["checkpoint"],"unlock":["unlock"],"fall_out":["fall_out"],"respawn":["respawn"],"vacuum_suck":["vacuum_suck_1","vacuum_suck_2"],"vacuum_caught":["vacuum_caught"],"sock_happy":["sock_happy_1","sock_happy_2","sock_happy_3"],"sock_scared":["sock_scared_1","sock_scared_2","sock_scared_3"],"sock_effort":["sock_effort_1","sock_effort_2","sock_effort_3"],"ui_move":["ui_move_1","ui_move_2","ui_move_3","ui_move_4"],"ui_select":["ui_select"],"ui_back":["ui_back"],"ui_open":["ui_open"],"countdown":["countdown_1","countdown_2"],"tente":["tente_1","tente_2"],"yay":["yay_1","yay_2","yay_3"],"cekmece_kay":["cekmece_kay_1","cekmece_kay_2"],"cekmece_kapan":["cekmece_kapan_1","cekmece_kapan_2"],"robot_bip":["robot_bip_1","robot_bip_2"],"robot_carp":["robot_carp_1","robot_carp_2"],"error":["error"],"peg":["peg_1","peg_2","peg_3"],"chapter_win":["chapter_win"],"lose":["lose"],"final_win":["final_win"]},"loops":{"elastic_stretch":"loop_elastic_stretch","dryer":"loop_dryer","vacuum":"loop_vacuum","washer":"loop_washer","wind":"loop_wind","water":"loop_water","room":"loop_room","bez":"loop_bez","makara":"loop_makara","klima":"loop_klima","kedi":"loop_kedi","sepet":"loop_sepet","robot":"loop_robot","termofor":"loop_termofor","kalorifer":"loop_kalorifer","misket":"loop_misket","vazo":"loop_vazo","saat":"loop_saat","kuslar":"loop_kuslar","muzik_kutusu":"loop_muzik_kutusu"},"music":{"laundry":{"calm":"music_laundry","chase":"music_laundry_chase"},"clothesline":{"calm":"music_clothesline","chase":"music_clothesline_chase"},"underbed":{"calm":"music_underbed","chase":"music_underbed_chase"},"drawer":{"calm":"music_drawer","chase":"music_drawer_chase"},"menu":{"calm":"music_menu","chase":null}},"files":{"jump_1":"jump_1.ogg","jump_2":"jump_2.ogg","jump_3":"jump_3.ogg","land_soft_1":"land_soft_1.ogg","land_soft_2":"land_soft_2.ogg","land_soft_3":"land_soft_3.ogg","land_hard_1":"land_hard_1.ogg","land_hard_2":"land_hard_2.ogg","land_hard_3":"land_hard_3.ogg","land_wet_1":"land_wet_1.ogg","land_wet_2":"land_wet_2.ogg","land_wet_3":"land_wet_3.ogg","step_dry_1":"step_dry_1.ogg","step_dry_2":"step_dry_2.ogg","step_dry_3":"step_dry_3.ogg","step_dry_4":"step_dry_4.ogg","step_dry_5":"step_dry_5.ogg","step_wet_1":"step_wet_1.ogg","step_wet_2":"step_wet_2.ogg","step_wet_3":"step_wet_3.ogg","step_wet_4":"step_wet_4.ogg","step_wet_5":"step_wet_5.ogg","grab_1":"grab_1.ogg","grab_2":"grab_2.ogg","grab_3":"grab_3.ogg","release_1":"release_1.ogg","release_2":"release_2.ogg","release_3":"release_3.ogg","launch_dry_1":"launch_dry_1.ogg","launch_dry_2":"launch_dry_2.ogg","launch_dry_3":"launch_dry_3.ogg","launch_wet_1":"launch_wet_1.ogg","launch_wet_2":"launch_wet_2.ogg","launch_wet_3":"launch_wet_3.ogg","twang_1":"twang_1.ogg","twang_2":"twang_2.ogg","twang_3":"twang_3.ogg","get_wet_1":"get_wet_1.ogg","get_wet_2":"get_wet_2.ogg","get_dry_1":"get_dry_1.ogg","get_dry_2":"get_dry_2.ogg","splash_1":"splash_1.ogg","splash_2":"splash_2.ogg","drip_1":"drip_1.ogg","drip_2":"drip_2.ogg","drip_3":"drip_3.ogg","drip_4":"drip_4.ogg","checkpoint":"checkpoint.ogg","unlock":"unlock.ogg","fall_out":"fall_out.ogg","respawn":"respawn.ogg","vacuum_suck_1":"vacuum_suck_1.ogg","vacuum_suck_2":"vacuum_suck_2.ogg","vacuum_caught":"vacuum_caught.ogg","sock_happy_1":"sock_happy_1.ogg","sock_happy_2":"sock_happy_2.ogg","sock_happy_3":"sock_happy_3.ogg","sock_scared_1":"sock_scared_1.ogg","sock_scared_2":"sock_scared_2.ogg","sock_scared_3":"sock_scared_3.ogg","sock_effort_1":"sock_effort_1.ogg","sock_effort_2":"sock_effort_2.ogg","sock_effort_3":"sock_effort_3.ogg","ui_move_1":"ui_move_1.ogg","ui_move_2":"ui_move_2.ogg","ui_move_3":"ui_move_3.ogg","ui_move_4":"ui_move_4.ogg","ui_select":"ui_select.ogg","ui_back":"ui_back.ogg","ui_open":"ui_open.ogg","countdown_1":"countdown_1.ogg","countdown_2":"countdown_2.ogg","tente_1":"tente_1.ogg","tente_2":"tente_2.ogg","yay_1":"yay_1.ogg","yay_2":"yay_2.ogg","yay_3":"yay_3.ogg","cekmece_kay_1":"cekmece_kay_1.ogg","cekmece_kay_2":"cekmece_kay_2.ogg","cekmece_kapan_1":"cekmece_kapan_1.ogg","cekmece_kapan_2":"cekmece_kapan_2.ogg","robot_bip_1":"robot_bip_1.ogg","robot_bip_2":"robot_bip_2.ogg","robot_carp_1":"robot_carp_1.ogg","robot_carp_2":"robot_carp_2.ogg","error":"error.ogg","peg_1":"peg_1.ogg","peg_2":"peg_2.ogg","peg_3":"peg_3.ogg","chapter_win":"chapter_win.ogg","lose":"lose.ogg","final_win":"final_win.ogg","loop_elastic_stretch":"loop_elastic_stretch.ogg","loop_dryer":"loop_dryer.ogg","loop_vacuum":"loop_vacuum.ogg","loop_washer":"loop_washer.ogg","loop_wind":"loop_wind.ogg","loop_water":"loop_water.ogg","loop_room":"loop_room.ogg","loop_bez":"loop_bez.ogg","loop_makara":"loop_makara.ogg","loop_klima":"loop_klima.ogg","loop_kedi":"loop_kedi.ogg","loop_sepet":"loop_sepet.ogg","loop_robot":"loop_robot.ogg","loop_termofor":"loop_termofor.ogg","loop_kalorifer":"loop_kalorifer.ogg","loop_misket":"loop_misket.ogg","loop_vazo":"loop_vazo.ogg","loop_saat":"loop_saat.ogg","loop_kuslar":"loop_kuslar.ogg","loop_muzik_kutusu":"loop_muzik_kutusu.ogg","music_laundry":"music_laundry.ogg","music_laundry_chase":"music_laundry_chase.ogg","music_clothesline":"music_clothesline.ogg","music_clothesline_chase":"music_clothesline_chase.ogg","music_underbed":"music_underbed.ogg","music_underbed_chase":"music_underbed_chase.ogg","music_drawer":"music_drawer.ogg","music_drawer_chase":"music_drawer_chase.ogg","music_menu":"music_menu.ogg"}};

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
