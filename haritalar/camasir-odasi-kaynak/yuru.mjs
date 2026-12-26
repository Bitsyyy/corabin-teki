import * as THREE from 'three'; import fs from 'fs';
import { S, Dunya, yeniCorap, bosTus, adim, konum, sapanHiz, tutYer } from '/mnt/project-files/corabin-teki/ana/kaynak/fizik.js';
const any = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => 1 : k === 'width' ? 1 : any(), apply: () => any(), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => any() }) }; globalThis.Image = class { decode() {} }; URL.createObjectURL = () => ''; URL.revokeObjectURL = () => {};
const { build } = await import('./camasir-odasi.js'); const m = await build(THREE, { yukle: async a => { const b = fs.readFileSync(new URL('doku/' + a.split('/').pop(), import.meta.url)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); } });
const D = new Dunya(m), c = [yeniCorap(), yeniCorap()]; let hata = 0; const bad = (...a) => { hata++; console.log('SORUN', ...a); };
for (const k of m.colliders) { if (![...k.c, ...k.q, ...(k.h || [k.r, k.hh])].every(Number.isFinite)) bad('sayı', k.id); if (k.type === 'box' && Math.min(...k.h) < .07) bad('ince', k.id, k.h); }
for (const g of m.grabs) { const p = tutYer(g, ...g.p, g.a ? .5 : undefined), k = D.dolu(p[0] + g.n[0] * .3, p[1] - .3, p[2] + g.n[2] * .3, -.15); if (k && !k.id.startsWith('gomlek')) console.log('gömülü tutamak', g.id, 'içinde', k.id); }

D.t=5; D.m.update(0,5); const h=.2, key=(i,j,k)=>i+','+j+','+k;
const bos=(x,y,z)=>!D.dolu(x,y+.3,z,.29)&&!D.dolu(x,y+.75,z,.27);
for (const [ad,bas,hedef] of [['makine arkası',[-6,.05,-12],[-21,1,-22.3]],['dolap arası',[-10,1.1,-19.5],[-7.75,.8,-20]],['dolap arası yerden',[-6,.05,-12],[-7.75,.8,-20]],['dolabın içi',[-25.8,1.0,15.8],[-26.2,3.1,17.2]]]) {
 // yerden en çok 1.4 yükseğe zıplayarak
 const g=new Set(), q=[[0,0,0,0]]; g.add(key(0,0,0)); let en=9, yer; 
 while(q.length&&g.size<400000){const [i,j,k,hv]=q.shift(); const x=bas[0]+i*h,y=bas[1]+j*h,z=bas[2]+k*h; const d=Math.hypot(x-hedef[0],y+.55-hedef[1],z-hedef[2]); if(d<en){en=d;yer=[x,y,z];} if(d<.7)break;
  for(const [a,b,c] of [[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0],[0,-1,0]]){const K=key(i+a,j+b,k+c); if(g.has(K))continue; const X=x+a*h,Y=y+b*h,Z=z+c*h; if(Y<0||Y>4||Math.abs(X)>29||Math.abs(Z)>23||!bos(X,Y,Z))continue; const dest=!bos(X,Y-h,Z); const nh=dest?0:b>0?hv+h:b<0?hv:hv; if(nh>1.4)continue; g.add(K); q.push([i+a,j+b,k+c,nh]);}}
 console.log(ad,'en yakın',en.toFixed(2),yer?.map(v=>v.toFixed(1)).join(),'gezilen',g.size);
}
process.exit(0);
