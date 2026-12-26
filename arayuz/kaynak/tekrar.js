// Bölümü yeniden oynatan şeyler: kayıtlı kayıp düğmeler, düğme ve mandalla açılan lastikler, en iyi turun hayaleti, mandal mandal süre farkı.
// Oyundan gelen: ui.runStart({chapter,mode,map,scene,elastic,found}) ve ui.pickup(id). Süre ui.hud'dan, konum ui.guide'dan okunur.
const HZ=8,AZAMI=HZ*900;
const halka=(x,c,a,b)=>{x.fillStyle=c;x.fillRect(a,0,b,64);};
const orgu=(x,c='#0002')=>{x.strokeStyle=c;x.lineWidth=2;for(let i=0;i<64;i+=6)for(let j=0;j<64;j+=16){x.beginPath();x.moveTo(i,j);x.lineTo(i+4,j+8);x.lineTo(i,j+16);x.stroke();}};
// her desen 64x64, yan yana dizilince dikişsiz
export const LASTIK=[
 {id:'klasik',ciz(x){halka(x,'#fff4e2',0,64);halka(x,'#ff7a59',0,22);halka(x,'#3f6fb5',38,9);orgu(x);}},
 {id:'seker',dugme:3,ciz(x){halka(x,'#fffaf3',0,64);for(const[c,k,w]of[['#e3263b',0,20],['#2f9e5b',31,6]]){x.fillStyle=c;for(let o=-128;o<=128;o+=64){x.beginPath();x.moveTo(o+k,0);x.lineTo(o+k+w,0);x.lineTo(o+k+w+64,64);x.lineTo(o+k+64,64);x.fill();}}}},
 {id:'mezura',mandal:3,ciz(x){halka(x,'#ffd23f',0,64);x.fillStyle='#22303a';for(let i=0;i<8;i++){const h=i?i===4?22:13:34;x.fillRect(i*8,0,2.6,h);x.fillRect(i*8,64-h,2.6,h);}halka(x,'#e23f28',20,0);x.fillStyle='#e23f28';x.fillRect(0,29,64,6);}},
 {id:'isik',dugme:8,isik:1,ciz(x){halka(x,'#0f3b2c',0,64);orgu(x,'#0008');[['#ff4d4d',8,14],['#ffd84d',24,46],['#4dd2ff',40,14],['#ff8ad8',56,46]].forEach(([c,a,b])=>{const g=x.createRadialGradient(a,b,1,a,b,11);g.addColorStop(0,'#fff');g.addColorStop(.35,c);g.addColorStop(1,'#0f3b2c00');x.fillStyle=g;x.beginPath();x.arc(a,b,11,0,7);x.fill();});}},
 {id:'gokkusagi',mandal:8,ciz(x){['#ef4136','#f98e2b','#ffd23f','#3fae5a','#2f8fd0','#7a4fc9'].forEach((c,i)=>halka(x,c,i*10.67,10.8));orgu(x,'#0001');}},
 {id:'altin',mandal:12,metal:1,ciz(x){const g=x.createLinearGradient(0,0,64,0);[[0,'#8a5a08'],[.18,'#ffe08a'],[.32,'#fff7d6'],[.5,'#e0a21b'],[.72,'#ffe9a8'],[1,'#8a5a08']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,64,64);orgu(x,'#6b420544');}}
];
const resim={};
export function ornek(id){if(!resim[id]){const c=document.createElement('canvas');c.width=c.height=64;LASTIK.find(l=>l.id===id).ciz(c.getContext('2d'));resim[id]=c.toDataURL();}return resim[id];}
export const DUGME=(renk='#f0452b')=>`<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="${renk}"/><circle cx="16" cy="16" r="10.500" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2.500"/><g fill="#22303a"><circle cx="12.500" cy="12.500" r="2.200"/><circle cx="19.500" cy="12.500" r="2.200"/><circle cx="12.500" cy="19.500" r="2.200"/><circle cx="19.500" cy="19.500" r="2.200"/></g><path d="M12.500 12.500l7 7M19.500 12.500l-7 7" stroke="#fff1dc" stroke-width="1.700"/></svg>`;
export const DRENK=['#f0643f','#ffc233','#2f8f9d'];

export function createReplay({THREE,t,toast,play,store,prog,save,fmt}){
 prog.dugme??={};prog.toplam??={};prog.imza??={};prog.ara??={};prog.lastikler??=['klasik'];
 let tur=null,sure=0,bekle=false,hayaletAcik=store.get('hayalet-acik',true)!==false;
 const topDugme=()=>Object.values(prog.dugme).reduce((a,b)=>a+b.length,0),topMandal=()=>Object.values(prog.pegs).reduce((a,b)=>a+b.filter(Boolean).length,0);
 const kalan=l=>Math.max(0,(l.dugme||0)-topDugme(),(l.mandal||0)-topMandal());
 const acikMi=l=>kalan(l)===0||prog.lastikler.includes(l.id);
 const secili=()=>{const l=LASTIK.find(l=>l.id===store.get('lastik','klasik'));return l&&acikMi(l)?l:LASTIK[0];};
 const imza=m=>JSON.stringify([...(m.checkpoints||[]).map(c=>c.c),m.goal?.c].map(c=>c&&c.map(v=>Math.round(v))));
 function giydir(o){const l=secili(),mt=o?.o?.material,map=mt?.map,c=map?.image;if(!c?.getContext||l.id==='klasik')return;const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.save();x.scale(c.width/64,c.height/64);l.ciz(x);x.restore();map.needsUpdate=true;
  if(l.isik){mt.emissive.set('#ffffff');mt.emissiveMap=map;mt.emissiveIntensity=.9;}if(l.metal){mt.metalness=.55;mt.roughness=.32;}mt.needsUpdate=true;}
 // ---- hayalet: en iyi turun iki çorabı, saydam
 const paket=a=>{const u=new Uint8Array(Int16Array.from(a).buffer);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s);};
 const ac=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer);};
 function hayaletKur(scene,d){const s=new THREE.Shape();const p=(x,y)=>[(x-21)*.0208,(74-y)*.0208];s.moveTo(...p(8,2));s.lineTo(...p(34,2));s.lineTo(...p(34,42));s.bezierCurveTo(...p(37,49),...p(45,50),...p(51,50));s.bezierCurveTo(...p(64,52),...p(64,60),...p(62,64));s.bezierCurveTo(...p(58,74),...p(52,74),...p(46,74));s.lineTo(...p(28,74));s.bezierCurveTo(...p(8,72),...p(8,60),...p(8,50));
  const g=new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:true,bevelSize:.07,bevelThickness:.1,bevelSegments:3,curveSegments:8,steps:1});g.translate(0,.07,-.17);g.rotateY(-Math.PI/2);
  const m=[0,1].map(()=>{const mt=new THREE.MeshBasicMaterial({color:'#bfefff',transparent:true,opacity:0,depthWrite:false,fog:true}),o=new THREE.Mesh(g,mt);o.renderOrder=6;o.visible=false;scene.add(o);return o;});
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const li=new THREE.Line(lg,new THREE.LineBasicMaterial({color:'#bfefff',transparent:true,opacity:.35,depthWrite:false}));li.frustumCulled=false;li.visible=false;scene.add(li);return{d,m,li,g};}
 function hayaletOyna(s){const h=tur.h;if(!h)return;const f=sure*HZ,i=Math.floor(f),u=f-i,n=h.d.length/8,var_=hayaletAcik&&i<n-1&&!s.over;let en=1;
  h.m.forEach((o,k)=>{o.visible=var_;if(!var_)return;const a=i*8+k*4,b=a+8,D=h.d,atla=Math.hypot(D[a]-D[b],D[a+1]-D[b+1],D[a+2]-D[b+2])>400,w=atla?0:u;o.position.set((D[a]+(D[b]-D[a])*w)/100,(D[a+1]+(D[b+1]-D[a+1])*w)/100,(D[a+2]+(D[b+2]-D[a+2])*w)/100);let dy=(D[b+3]-D[a+3])/1000;dy=Math.atan2(Math.sin(dy),Math.cos(dy));o.rotation.y=D[a+3]/1000+dy*w;
   const yakin=Math.min(...s.socks.map(q=>Math.hypot(q.p[0]-o.position.x,q.p[1]-o.position.y,q.p[2]-o.position.z)),...s.cameras.map(c=>c.position.distanceTo(o.position)-1)),op=Math.max(0,Math.min(1,(yakin-1)/2.5));o.material.opacity=.42*op;o.visible=op>.01;en=Math.min(en,op);});
  h.li.visible=var_&&en>.01;if(h.li.visible){const p=h.li.geometry.attributes.position;h.m.forEach((o,k)=>p.setXYZ(k,o.position.x,o.position.y+.8,o.position.z));p.needsUpdate=true;h.li.material.opacity=.35*en;}}
 function birak(){const h=tur?.h;if(h){h.g.dispose();h.m.forEach(o=>o.material.dispose());h.li.geometry.dispose();h.li.material.dispose();}}
 return{
  start({chapter,map={},scene,elastic,found}={}){birak();const im=imza(map),eski=prog.imza[chapter],P=map.pickups||[];sure=0;bekle=false;
   // bölüm değiştiyse eski rekor kıyaslanamaz
   if(eski!==im){if(prog.best[chapter]){delete prog.best[chapter];toast(t('t_degisti'));}delete prog.ara[chapter];store.del('hayalet-'+chapter);}
   prog.imza[chapter]=im;prog.toplam[chapter]=P.length;const var_=(prog.dugme[chapter]||[]).filter(id=>P.some(q=>q.id===id));
   for(const id of var_){found?.add?.(id);const o=map.group?.getObjectByName?.(id);if(o)o.visible=false;}save();giydir(elastic);
   let h=null;if(scene&&prog.best[chapter])try{const k=store.get('hayalet-'+chapter,null);if(k?.i===im)h=hayaletKur(scene,ac(k.d));}catch{}
   tur={ch:chapter,P,im,cp:null,ara:{},kayit:[],h,yeni:[]};},
  pickup(id){if(!tur)return;const L=prog.dugme[tur.ch]??=[];if(!L.includes(id)){L.push(id);tur.yeni.push(id);save();}const n=L.filter(x=>tur.P.some(q=>q.id===x)).length;toast(t('t_dugme',n+' / '+tur.P.length));},
  checkpoint(){bekle=true;},
  time(s){sure=s;},
  frame(s){if(!tur||tur.ch!==s.chapter)return;if(tur.cp===null)tur.cp=s.cp;
   if(s.cp>tur.cp){tur.cp=s.cp;tur.ara[s.cp]=sure;}
   if(bekle){bekle=false;const e=prog.ara[tur.ch]?.[s.cp],f=e==null?null:sure-e;toast(t('cp')+(f==null?'':`  ${f<=0?'−':'+'}${Math.abs(f).toFixed(1).replace('.',t('ondalik'))} ${t('sn')}`),f==null?'':f<=0?'iyi':'kotu');}
   if(!s.over&&s.socks){const K=tur.kayit,n=Math.floor(sure*HZ);while(K.length/8<=n&&K.length/8<AZAMI)for(const b of s.socks)K.push(...b.p.map(v=>Math.max(-32000,Math.min(32000,Math.round(v*100)))),Math.round(Math.atan2(Math.sin(b.yaw||0),Math.cos(b.yaw||0))*1000));}
   hayaletOyna(s);},
  // yeni rekorda tur saklanır
  rekor(ch){if(!tur||tur.ch!==ch)return;prog.ara[ch]=tur.ara;prog.imza[ch]=tur.im;if(tur.kayit.length)store.set('hayalet-'+ch,{i:tur.im,d:paket(tur.kayit)});},
  dugme(ch){const n=prog.toplam[ch]||0,P=tur?.ch===ch?tur.P:null,L=prog.dugme[ch]||[];return{top:n,var:Math.min(n,P?L.filter(x=>P.some(q=>q.id===x)).length:L.length),liste:P?.map(q=>({id:q.id,ad:q.ad,var:L.includes(q.id),yeni:tur.yeni.includes(q.id)}))};},
  lastikler:()=>LASTIK.map(l=>({...l,acik:acikMi(l),kalan:kalan(l),yeni:acikMi(l)&&!prog.lastikler.includes(l.id),sec:secili().id===l.id})),
  gorundu(id){if(!prog.lastikler.includes(id)){prog.lastikler.push(id);save();}},
  tak(id){const l=LASTIK.find(l=>l.id===id);if(!l||!acikMi(l))return false;store.set('lastik',id);return true;},
  get hayalet(){return hayaletAcik;},set hayalet(v){hayaletAcik=v;store.set('hayalet-acik',v);},
  secili,get tur(){return tur;}
 };
}
