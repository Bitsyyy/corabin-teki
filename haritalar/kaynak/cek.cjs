const {chromium}=require('/opt/node-tools/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
const [ad,dosya]=process.argv.slice(2);const L=JSON.parse(fs.readFileSync(dosya));
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json'};
const S=http.createServer((q,s)=>{const f=path.join('/root/w',decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);s.end()}else{s.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});s.end(d)}})}).listen(0,async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1280,height:720}});p.on('console',m=>{if(!/GPU stall|swiftshader/i.test(m.text()))console.log('>',m.text().slice(0,900))});p.on('pageerror',e=>console.log('HATA',e.message.slice(0,900)));
if(process.env.SEC){const s=process.env.SEC.split(',');L.splice(0,L.length,...L.filter(l=>s.includes(l[0])))}
await p.goto(`http://localhost:${S.address().port}/bak.html`);await p.waitForFunction('window.hazir');console.log(JSON.stringify(await p.evaluate(a=>ac(a),ad)));
for(const [n,...a] of L){const i=await p.evaluate(a=>cek(...a),a);console.log(n,JSON.stringify(i));const u=await p.evaluate(()=>document.querySelector('canvas').toDataURL('image/jpeg',.88));fs.writeFileSync(`/root/w/out/${n}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
await b.close();S.close()});
