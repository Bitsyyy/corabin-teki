import { b, g, hata, foto } from './bot.mjs'; const e = (f, ...a) => g.evaluate(f, ...a); const yaz = (a, r) => console.log(a, JSON.stringify(r));
await e(() => A.kos(3.2)); const ad = (n, h, t) => e((h, t) => A.adim(h, t), h, t).then(r => { yaz(n, r); return foto(n); });
yaz('çık', await e(() => { const r = A.yuru(-20.3, -12.5); A.bas1('Tab'); const s = A.yuru(-19, -12.8); return [r, s, A.durum()]; })); await foto('1cik');
await ad('2sepet', [-16, 4, -12], true); await ad('3makineustu', [-20, 8.9, -17], false); await ad('4tezgah', [-15.5, 8.6, -17], false);

yaz('kurutucuya', await e(() => { const r = [], y = l => { for (const [x, z] of l) r.push(A.yuru(x, z, 5, .6)); }; y([[-12.5, -16.4], [-9.5, -16.4]]); A.bas1('Tab'); y([[-12.5, -16.5], [-10.2, -17]]); return [r.join(), A.durum()]; })); await foto('5kurutucu');
yaz('sıcak hava', await e(() => { const r = [], q = () => __ct.B.kam[__ct.B.aktif], c = A.ak(); let ust = 0; for (let i = 0; i < 900 && c.p[1] < 17.2; i++) { const dx = -5.6 - c.p[0], dz = -17.6 - c.p[2]; q().yaw = Math.atan2(dx, dz); const l = Math.hypot(dx, dz) > .5 ? ['KeyW'] : []; if (c.p[0] > -9.3 && c.p[0] < -8 && c.p[1] > 8) l.push('Space'); A.kos(1 / 60, l); ust = Math.max(ust, c.p[1]); } r.push(ust); const v = A.yuru(-9.6, -20.6, 4, .6); A.kos(.6); r.push(v, JSON.stringify(A.durum())); r.push(A.cek()); return [r, A.durum()]; })); await foto('6raf');
await ad('7paket', [0, 15.6, -21.8], false); await ad('8sepetA', [0, 17, -13], false);
await ad('9carsaf', [7.6, 19.3, -8.1], false); await ad('10sepetB', [15.9, 17.3, -2.6], false);
await ad('12gomlek', [15, 15, 10], true); yaz('masaya in', await e(() => { const r = [A.yuru(10, 11.6, 3, .8)]; A.kos(.5); A.bas1('Tab'); A.yanas(); return [r, A.durum()]; }));
yaz('havlu yığını', await e(() => { const r = [], cik = x => { A.yuru(12.4, 12.6, 5, .4); const c = A.ak(), q = __ct.B.kam[__ct.B.aktif]; for (let i = 0; i < 70; i++) { q.yaw = Math.atan2(x - c.p[0], 12.6 - c.p[2]); A.kos(1 / 60, i < 26 ? ['KeyW', 'Space'] : Math.abs(x - c.p[0]) > .2 ? ['KeyW'] : []); } A.kos(.4); r.push(c.p.map(v => +v.toFixed(1)).join()); }; cik(14.6); A.bas1('Tab'); cik(13.8); return [r, A.durum()]; })); await foto('13b');
await ad('14aski', [21.2, 11.2, 9.2], false); await ad('15denizlik', [28.1, 12, 2.2], false);
yaz('pencere', await e(() => { const hedef = [[30.6, .4], [30.6, 1.8]]; const r = []; for (let k = 0; k < 2 && __ct.B && !__ct.B.bitti; k++) { const c = A.ak(), q = __ct.B.kam[__ct.B.aktif]; for (let i = 0; i < 240 && __ct.B && !__ct.B.bitti; i++) { const dx = hedef[k][0] - c.p[0], dz = hedef[k][1] - c.p[2]; if (Math.hypot(dx, dz) < .3) break; q.yaw = Math.atan2(dx, dz); A.kos(1 / 60, i % 40 > 30 && c.yer ? ['KeyW', 'Space'] : ['KeyW']); } A.tus([]); if (!__ct.B.bitti) A.bas1('Tab'); } return A.durum(); })); await foto('16son');
await e(() => { window.PR = 0; });
yaz('bitiş', await e(() => { const s = __ct.B.sure; for (let i = 0; i < 240 && __ct.B; i++) __ct.kare(1 / 60); return s; })); await new Promise(r => setTimeout(r, 2500)); await g.screenshot({ path: '/tmp/b_17bitis.png' });
console.log(hata.filter(h => !/AudioContext/.test(h))); await b.close();
