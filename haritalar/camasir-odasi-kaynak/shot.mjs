// kullanım: node shot.mjs çıktı.jpg x,y,z tx,ty,tz [t] ... (birden çok kare: üçlüler halinde JSON)
import http from 'http'; import fs from 'fs'; import p from 'puppeteer-core';
const mime = { js: 'text/javascript', html: 'text/html', webp: 'image/webp' };
const srv = http.createServer((q, r) => { let u = q.url.split('?')[0]; if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end(`<body style="margin:0"><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><script type="module">
import * as THREE from 'three'; import {build} from '/camasir-odasi.js'; window.THREE=THREE;
const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(1280,720);document.body.append(r.domElement);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;
globalThis.__hist={};const t0=performance.now();try{const m=await build(THREE,{renderer:r,yukle:a=>fetch('/'+a.replace('camasir-odasi/','doku/')).then(x=>x.arrayBuffer())});
const s=new THREE.Scene();s.add(m.group);s.background=m.env.background;s.environment=m.env.environment;s.environmentIntensity=m.env.environmentIntensity;r.toneMappingExposure=m.env.exposure;const c=new THREE.PerspectiveCamera(60,1280/720,.1,600);
window.m=m;window.ms=performance.now()-t0;window.dbg=()=>{for(const g of m.grabs){const b=new THREE.Mesh(new THREE.SphereGeometry(.3),new THREE.MeshBasicMaterial({color:'#f0f'}));b.position.set(...g.p);s.add(b)}for(const k of m.colliders){const g=k.type=='box'?new THREE.BoxGeometry(...k.h.map(v=>v*2)):new THREE.CylinderGeometry(k.r,k.r,k.hh*2,16);const b=new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:'#0ff'}));b.position.set(...k.c);b.quaternion.set(...k.q);s.add(b)}};
window.shot=(e,l,t=3,f=60)=>{m.update(0,t);c.fov=f;c.updateProjectionMatrix();c.position.set(...e);c.lookAt(...l);r.info.autoReset=true;r.render(s,c);return r.domElement.toDataURL('image/jpeg',.88)};window.info=()=>({ms:window.ms,calls:r.info.render.calls,tris:r.info.render.triangles,st:m.stats(),col:m.colliders.length,grab:m.grabs.length,h:Object.entries(__hist).sort((a,b)=>b[1]-a[1]).slice(0,40).map(a=>a.join(':')).join(' ')});window.ready=1}catch(e){console.error(e.stack);window.ready=2}</script>`); }
  try { const b = fs.readFileSync('.' + u); r.setHeader('content-type', mime[u.split('.').pop()] || 'application/octet-stream'); r.end(b); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const b = await p.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), pg = await b.newPage(); pg.setDefaultTimeout(280000);
pg.on('console', m => console.log(m.type(), m.text().slice(0, 600))); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/`); await pg.waitForFunction('window.ready', { timeout: 280000 });
const views = JSON.parse(process.argv[2]); if (process.argv[3] === 'dbg') await pg.evaluate('dbg()');
for (const [n, e, l, t, f] of views) { const d = await pg.evaluate((e, l, t, f) => shot(e, l, t, f), e, l, t ?? 3, f ?? 60); fs.writeFileSync(`/tmp/${n}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
console.log(JSON.stringify(await pg.evaluate('info()'))); await b.close(); srv.close();
