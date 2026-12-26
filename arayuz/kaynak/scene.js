import { towel } from './art.js';
// Menünün arkasındaki çamaşır odası köşesi: makine, tamburda dönen çift ve bölüm havluları.
export function createScene(THREE,{createSock,quality=2}={}){
const V=(x,y,z)=>new THREE.Vector3(x,y,z), scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(32,16/9,.1,120);
scene.background=new THREE.Color('#0d4450'); scene.fog=new THREE.Fog('#0d4450',30,70);
const trash=[], keep=o=>(trash.push(o),o);
const M=(color,rough=.6,metal=0,x={})=>keep(new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal,...x}));
const tex=(w,h,fn,rep,srgb=true)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=keep(new THREE.CanvasTexture(c));if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep);}t.anisotropy=8;return t;};
const mesh=(g,m,p,par=scene,sh=true)=>{keep(g);const o=new THREE.Mesh(g,m);if(p)o.position.set(...p);o.castShadow=o.receiveShadow=sh;par.add(o);return o;};
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function rbox(w,h,d,r,s=5){const g=new THREE.BoxGeometry(w,h,d,s*2,s*2,s*2),p=g.attributes.position,n=g.attributes.normal,a=V(),b=V(),hx=w/2-r,hy=h/2-r,hz=d/2-r;
  for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);
    // köşe payını yuvarlağa toplamak için ızgarayı kenarlara sık
    const sq=(v,H,k)=>{const t=v/H,q=Math.abs(t);return Math.sign(t)*(q<.5?q/.5*k:k+(q-.5)/.5*(H-k));};
    a.set(sq(a.x,w/2,hx),sq(a.y,h/2,hy),sq(a.z,d/2,hz));
    b.set(Math.max(-hx,Math.min(hx,a.x)),Math.max(-hy,Math.min(hy,a.y)),Math.max(-hz,Math.min(hz,a.z)));
    a.sub(b);const L=a.length();if(L>1e-5){a.divideScalar(L);n.setXYZ(i,a.x,a.y,a.z);b.addScaledVector(a,r);}p.setXYZ(i,b.x,b.y,b.z);}
  return g;}
// ---- oda
const tile=(bump)=>(c,w,h)=>{c.fillStyle=bump?'#404040':'#0c3c46';c.fillRect(0,0,w,h);const n=4,s=w/n;for(let y=0;y<n*2;y++)for(let x=-1;x<=n;x++){const X=x*s+(y%2)*s/2,k=rnd();c.fillStyle=bump?'#e0e0e0':`hsl(${188+k*5} ${52+k*8}% ${26+k*5}%)`;c.beginPath();c.roundRect(X+3,y*s/2+3,s-6,s/2-6,5);c.fill();if(bump){c.strokeStyle='#909090';c.lineWidth=3;c.stroke();}}};
const wall=M('#ffffff',.28,0,{map:tex(1024,1024,tile(0),[11,2.6]),bumpMap:tex(1024,1024,tile(1),[11,2.6],false),bumpScale:2});
mesh(new THREE.PlaneGeometry(80,18),wall,[14,9,0]);
const plaster=M('#e8b98e',.95,0,{map:tex(256,256,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);for(let i=0;i<1600;i++){c.fillStyle=`rgba(120,70,40,${rnd()*.05})`;c.beginPath();c.arc(rnd()*w,rnd()*h,rnd()*9,0,7);c.fill();}},[16,3])});
mesh(new THREE.PlaneGeometry(80,14),plaster,[14,21.6,.02]);mesh(rbox(80,.5,.5,.18),M('#f2e3cb',.5),[14,14.6,.2]);
const wood=tex(1024,1024,(c,w,h)=>{for(let i=0;i<6;i++){const y=i*h/6;c.fillStyle=`hsl(${22+rnd()*5} 48% ${35+rnd()*8}%)`;c.fillRect(0,y,w,h/6);for(let k=0;k<70;k++){c.strokeStyle=`rgba(60,25,10,${rnd()*.22})`;c.lineWidth=rnd()*2.4;const yy=y+rnd()*h/6;c.beginPath();c.moveTo(0,yy);c.bezierCurveTo(w*.3,yy+rnd()*12-6,w*.6,yy+rnd()*12-6,w,yy);c.stroke();}c.fillStyle='rgba(30,10,5,.7)';c.fillRect(0,y,w,3);c.fillRect(rnd()*w,y,3,h/6);}},[7,4]);
const fl=mesh(new THREE.PlaneGeometry(80,40),M('#fff',.55,0,{map:wood}),[14,0,20]);fl.rotation.x=-Math.PI/2;
// süpürgelik ve raf
mesh(rbox(80,1.1,.5,.12),M('#f2e3cb',.5),[14,.55,.25]);
// ---- makine
const mc=new THREE.Group();scene.add(mc);const D=5.6,cy=3.95,R0=2.02;
const white=M('#fffdf8',.3,0), chrome=M('#eef4f6',.2,1,{envMapIntensity:1.7}), dark=M('#1b2a30',.45), red=M('#e23f28',.42);
const sh=new THREE.Shape();{const w=3.1,b=.35,t=8.9,r=.5;sh.moveTo(-w+r,b);sh.lineTo(w-r,b);sh.quadraticCurveTo(w,b,w,b+r);sh.lineTo(w,t-r);sh.quadraticCurveTo(w,t,w-r,t);sh.lineTo(-w+r,t);sh.quadraticCurveTo(-w,t,-w,t-r);sh.lineTo(-w,b+r);sh.quadraticCurveTo(-w,b,-w+r,b);const ho=new THREE.Path();ho.absarc(0,cy,R0,0,Math.PI*2,true);sh.holes.push(ho);}
mesh(new THREE.ExtrudeGeometry(sh,{depth:D-.3,bevelEnabled:true,bevelSize:.14,bevelThickness:.15,bevelSegments:4,curveSegments:48}),white,[0,0,.55],mc);
for(const x of[-2.4,2.4])for(const z of[1.2,5])mesh(new THREE.CylinderGeometry(.28,.34,.4,20),dark,[x,.2,z],mc);
const fz=D+.55;
mesh(rbox(5.9,.06,.05,.02),M('#c9c8c0',.6),[0,6.95,fz-.13],mc);
// deterjan gözü, ekran, tuşlar
mesh(rbox(1.9,1.15,.22,.1),white,[-1.95,7.9,fz],mc);mesh(rbox(1.15,.2,.2,.09),chrome,[-1.95,7.62,fz+.12],mc);
const ledC=document.createElement('canvas');ledC.width=512;ledC.height=176;const ledT=keep(new THREE.CanvasTexture(ledC));ledT.colorSpace=THREE.SRGBColorSpace;
mesh(rbox(2.35,.98,.16,.08),dark,[.42,7.95,fz],mc);
const led=mesh(new THREE.PlaneGeometry(2.1,.72),keep(new THREE.MeshBasicMaterial({map:ledT,toneMapped:false})),[.42,7.95,fz+.095],mc,false);
let ledText='',ledProg=0;
function drawLed(){const c=ledC.getContext('2d');c.fillStyle='#101d1f';c.fillRect(0,0,512,176);c.fillStyle='#ffb52e';c.shadowColor='#ff9a1f';c.shadowBlur=16;c.font='800 104px "CT Dar",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ledText,256,80,480);c.shadowBlur=6;for(let i=0;i<16;i++){c.globalAlpha=i<ledProg?1:.18;c.fillRect(22+i*29.5,146,22,10);}c.globalAlpha=1;ledT.needsUpdate=true;}
const dial=new THREE.Group();dial.position.set(2.32,7.92,fz+.02);mc.add(dial);
{const s=new THREE.Shape(),n=28;for(let i=0;i<=n*4;i++){const a=i/(n*4)*6.2832,r=.52+.022*Math.cos(a*n);s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}
 mesh(new THREE.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.07,bevelSegments:3}),red,[0,0,.05],dial);mesh(rbox(.09,.36,.06,.03),M('#fff1dc',.5),[0,.27,.44],dial);
 for(let i=0;i<12;i++){const a=i/12*6.2832;const d=mesh(new THREE.CircleGeometry(.035,12),dark,[2.32+Math.sin(a)*.74,7.92+Math.cos(a)*.74,fz+.005],mc,false);d.castShadow=false;}}
// kapak
const lathe=(pts,m,z)=>{const o=mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),72),m,[0,cy,z],mc);o.rotation.x=Math.PI/2;return o;};
const ring=(ri,ro,h,b=.1)=>[[ri,0],[ri,h-b],[ri+b*.3,h-b*.3],[ri+b,h],[ro-b,h],[ro-b*.3,h-b*.3],[ro,h-b],[ro,0]];
lathe([[2.56,0],...[...Array(19)].map((_,i)=>{const a=i/18*Math.PI;return[2.2+Math.cos(a)*.36,Math.sin(a)*.34];}),[1.84,0]],chrome,fz);lathe(ring(1.74,1.95,.24,.07).reverse(),dark,fz+.05);
mesh(rbox(.34,1.05,.26,.11),red,[2.5,cy,fz+.36],mc);mesh(rbox(.3,.95,.3,.1),chrome,[-2.5,cy,fz+.1],mc);
const holes=(c,w,h)=>{c.fillStyle='#b9c3c8';c.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const X=(x+(y%2)/2+.25)*w/8,Y=(y+.5)*h/8;c.fillStyle='#e8eef0';c.beginPath();c.arc(X,Y+2,11,0,7);c.fill();c.fillStyle='#16282d';c.beginPath();c.arc(X,Y,9,0,7);c.fill();}};
const drum=new THREE.Group();drum.position.set(0,cy,0);mc.add(drum);
const dm=M('#c6d2d6',.38,.75,{map:tex(512,512,holes,[7,2]),side:THREE.BackSide});
const cyl=mesh(new THREE.CylinderGeometry(R0-.07,R0-.07,3.9,96,1,true),dm,[0,0,fz-2.1],drum);cyl.rotation.x=Math.PI/2;cyl.castShadow=false;
const bk=mesh(new THREE.CircleGeometry(R0,64),M('#aab8bd',.4,.7,{map:tex(512,512,holes,[2.4,2.4])}),[0,0,fz-4],drum);
for(let i=0;i<3;i++){const a=i*2.094,f=mesh(rbox(.5,.55,3.6,.2),M('#8fa3aa',.35,.6),[Math.sin(a)*1.85,Math.cos(a)*1.85,fz-2.2],drum);f.rotation.z=-a;}
const inner=new THREE.PointLight('#ffe2b0',26,9,1.6);inner.position.set(0,cy+1.2,fz-.9);scene.add(inner);
// su ve köpük
const wg=keep(new THREE.PlaneGeometry(4,2.4,48,1)),wm=keep(new THREE.MeshPhysicalMaterial({color:'#4fc0d8',transparent:true,opacity:.42,roughness:.08,depthWrite:false}));
const waters=[-.55,-1.9].map(z=>{const o=new THREE.Mesh(wg.clone(),wm);keep(o.geometry);o.position.set(0,cy,fz+z);o.renderOrder=2;mc.add(o);return o;});
const NB=70,foam=new THREE.InstancedMesh(keep(new THREE.SphereGeometry(1,18,14)),keep(new THREE.MeshPhysicalMaterial({color:'#f2fdff',roughness:.12,transparent:true,opacity:.8,iridescence:.7,clearcoat:1})),NB);foam.frustumCulled=false;mc.add(foam);
const fo=[...Array(NB)].map(()=>({x:rnd()*2-1,z:rnd(),r:.05+rnd()*rnd()*.24,p:rnd()*7}));
// cam
{const pts=[];for(let i=0;i<=16;i++){const a=i/16*1.15;pts.push([Math.sin(a)/Math.sin(1.15)*1.78,(Math.cos(a)-Math.cos(1.15))*.95]);}
 const g=lathe(pts,keep(new THREE.MeshPhysicalMaterial({color:'#d6f4ff',transparent:true,opacity:.13,roughness:.02,clearcoat:1,envMapIntensity:2.2,depthWrite:false,side:THREE.DoubleSide})),fz+.12);g.castShadow=false;g.renderOrder=5;}
// makinenin üstü: kutu, şişe, mandal sepeti
{const box=tex(512,700,(c,w,h)=>{c.fillStyle='#ffc233';c.fillRect(0,0,w,h);c.fillStyle='#e23f28';c.beginPath();for(let i=0;i<28;i++){const a=i/28*6.283,r=i%2?215:170;c.lineTo(w/2+Math.cos(a)*r,h*.42+Math.sin(a)*r);}c.fill();c.fillStyle='#fff1dc';c.font='900 170px "CT Dar",sans-serif';c.textAlign='center';c.save();c.translate(w/2,h*.42);c.rotate(-.1);c.fillText('TEKİŞ',0,25);c.font='800 58px "CT Dar",sans-serif';c.fillText('ÇİFTLERİ AYIRMAZ',0,92);c.restore();c.fillStyle='#0f4a55';c.fillRect(0,h-130,w,130);c.fillStyle='#fff1dc';c.font='800 66px "CT Dar",sans-serif';c.fillText('8 KG · 53 ÇORAP',w/2,h-42);});
 const y0=9.05,b=mesh(rbox(1.9,2.6,.9,.07),[0,1,2,3,4,5].map(i=>i===4?M('#fff',.6,0,{map:box}):M('#ffc233',.6)),[-1.7,y0+1.3,3.4],mc);b.rotation.y=.22;
 const lp=[[0,0],[.52,0],[.6,.1],[.62,1.2],[.5,1.7],[.27,1.95],[.26,2.15]];const bt=mesh(new THREE.LatheGeometry(lp.map(p=>new THREE.Vector2(...p)),40),M('#ff9fb0',.35),[.4,y0,3.2],mc);
 mesh(new THREE.CylinderGeometry(.3,.34,.55,30),M('#fff1dc',.4),[.4,y0+2.35,3.2],mc);
 const lab=mesh(new THREE.CylinderGeometry(.635,.635,.8,40,1,true,-1,2),M('#fff',.6,0,{map:tex(512,256,(c,w,h)=>{c.fillStyle='#fff1dc';c.fillRect(0,0,w,h);c.fillStyle='#e23f28';c.font='900 130px "CT Dar",sans-serif';c.textAlign='center';c.fillText('PAMUŞ',w/2,150);c.font='800 44px "CT Dar",sans-serif';c.fillText('yumuşatıcı, gıdıklamaz',w/2,212);})}),[.4,y0+.75,3.2],mc);}
// sepet
{const bs=new THREE.Group();bs.position.set(6.6,0,4.6);scene.add(bs);const wv=tex(256,256,(c,w,h)=>{c.fillStyle='#7a431f';c.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=(x+y)%2;c.fillStyle=v?'#d79a57':'#c4853f';c.beginPath();c.roundRect(x*32+(v?0:4),y*32+(v?4:0),v?32:24,v?24:32,8);c.fill();}},[9,3]);
 mesh(new THREE.CylinderGeometry(1.95,1.6,2.7,48,1,true),M('#fff',.8,0,{map:wv,bumpMap:wv,bumpScale:4,side:THREE.DoubleSide}),[0,1.35,0],bs);const rim=mesh(new THREE.TorusGeometry(1.96,.15,14,60),M('#b87434',.7),[0,2.7,0],bs);rim.rotation.x=Math.PI/2;
 const cc=['#e23f28','#8fd3e0','#fff1dc','#ffc233','#ff9fb0','#2f7fc4','#6fb58a'];for(let i=0;i<13;i++){const g=new THREE.IcosahedronGeometry(.85,10),p=g.attributes.position,q=V();for(let k=0;k<p.count;k++){q.fromBufferAttribute(p,k);const n=1+.12*Math.sin(q.x*7+i)*Math.sin(q.z*6+i*2)+.07*Math.sin(q.y*11+q.x*5);p.setXYZ(k,q.x*n,q.y*n*.55,q.z*n);}g.computeVertexNormals();const a=i*2.4,r=i<8?1:.45;mesh(g,M(cc[i%7],.95),[Math.cos(a)*r,2.35+(i<8?0:.5)+rnd()*.2,Math.sin(a)*r],bs).rotation.y=rnd()*6;}}
// ---- ip ve havlular
const LX=24,LZ=5,LY=11.2,CW=4.5,CH=5.8,GAP=5.35;
{const c=new THREE.CatmullRomCurve3([V(LX-15,LY+.9,LZ),V(LX-8,LY+.18,LZ),V(LX,LY,LZ),V(LX+8,LY+.18,LZ),V(LX+15,LY+.9,LZ)]);mesh(new THREE.TubeGeometry(c,80,.06,10),M('#fff1dc',.8),null);}
const pegM=[M('#ffc233',.55),M('#e23f28',.55)],spring=M('#c8ced0',.3,1);
function peg(par,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);for(const s of[-1,1]){const h=mesh(rbox(.2,1.05,.11,.045,3),pegM[(x*7|0)&1],[0,-.05,s*.09],g);h.rotation.x=s*.1;}const r=mesh(new THREE.TorusGeometry(.09,.028,8,16),spring,[0,.08,0],g);r.rotation.y=Math.PI/2;par.add(g);return g;}
const towels=[0,1,2,3].map(i=>{const t=keep(new THREE.CanvasTexture(towel(i)));t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
 const u={value:1},m=M('#fff',.96,0,{map:t,side:THREE.DoubleSide}),g=keep(new THREE.PlaneGeometry(CW,CH,30,36));const x=LX+(i-1.5)*GAP;
 const o=mesh(g,m,[x,LY-CH/2-.02+Math.abs(i-1.5)*.05,LZ]);const base=g.attributes.position.array.slice();
 for(const s of[-1,1])peg(scene,x+s*CW*.4,LY+.05,LZ);m.onBeforeCompile=s=>{s.uniforms.uKapali=u;s.fragmentShader='uniform float uKapali;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat gri=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.62,.7)*(gri*.75+.06),uKapali*.86);');};return{o,m,u,g,base,x,wet:1,pop:0};});
const ND=36,drops=new THREE.InstancedMesh(keep(new THREE.SphereGeometry(.055,8,8)),M('#a9e4f2',.05,0,{transparent:true,opacity:.85}),ND);drops.frustumCulled=false;scene.add(drops);
const dr=[...Array(ND)].map((_,i)=>({t:rnd()*2,i:i%4,x:rnd()*2-1,z:0}));
// havluların altındaki leğen
{const g=mesh(new THREE.LatheGeometry([[0,0],[1.5,0],[1.9,1.2],[2.1,1.25],[2.05,1.35],[1.8,1.3],[1.45,.15],[0,.15]].map(p=>new THREE.Vector2(...p)),48),M('#2f7fc4',.4,0,{side:THREE.DoubleSide}),[LX+6.5,0,4]);}
// ---- ışık
const sun=new THREE.DirectionalLight('#ffdfb0',3.3);sun.position.set(-9,19,24);sun.target.position.set(6,3,2);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-30,right:30,top:20,bottom:-20,near:1,far:70});sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;sun.shadow.radius=5;scene.add(sun,sun.target);
scene.add(new THREE.HemisphereLight('#bfe6ee','#8a4f30',.75));
let envRT=null;
function makeEnv(renderer){const s=new THREE.Scene();s.background=new THREE.Color('#355a63');const p=(c,k,w,h,x,y,z)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);};
 p('#fff0d8',9,5,5,-5,6,6);p('#fff',3,9,1.4,0,8,1);p('#ffd0a0',1.6,8,4,8,1,3);p('#7a3d22',1,16,16,0,-6,0);p('#9fdcea',2,2,7,7,3,-5);
 p('#0a1d22',1,16,2.2,0,2.4,9);p('#fff3dc',5,12,1,0,4.6,9);
 const g=new THREE.PMREMGenerator(renderer);envRT=g.fromScene(s,.03);g.dispose();s.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});scene.environment=envRT.texture;scene.environmentIntensity=.55;}
// ---- çoraplar
function plainSock(T,{renk}){const g=new T.Group(),m=M(['#ff8fa6','#3b8fd6','#7a4fc9','#3f8f4f'][renk]||'#ff8fa6',.9),w=M('#fff1dc',.9);const cv=new T.CatmullRomCurve3([V(0,.95,-.05),V(0,.6,-.05),V(0,.28,-.03),V(0,.17,.12),V(0,.16,.36)]);const tg=new T.TubeGeometry(cv,28,.19,20);mesh(tg,m,null,g);mesh(new T.SphereGeometry(.19,20,16),w,[0,.16,.36],g);const rim=mesh(new T.TorusGeometry(.17,.055,12,28),w,[0,.95,-.05],g);rim.rotation.x=Math.PI/2;mesh(new T.CylinderGeometry(.17,.17,.02,24),dark,[0,.94,-.05],g);for(const s of[-1,1]){mesh(new T.SphereGeometry(.068,16,14),M('#fff',.2),[s*.075,.68,.12],g);mesh(new T.SphereGeometry(.035,12,10),M('#1b1420',.15),[s*.08,.68,.176],g);}const link=new T.Object3D();link.position.set(0,.5,-.05);g.add(link);return{group:g,update(){},anchors:{link,hand:link},dispose(){}};}
const make=createSock||plainSock,socks=[];
// yalnız değişen çorap yeniden örülür
function setSocks(l){l.forEach((o,i)=>{const k=JSON.stringify(o),old=socks[i];if(old?.key===k)return;const x=make(THREE,{...o,tek:i?'sag':'sol',scale:1});scene.add(x.group);x.key=k;x.pos=old?old.pos:V(0,cy,fz-1.4);x.md=old?.md;x.yaw=old?.yaw;if(old){scene.remove(old.group);old.dispose?.();}socks[i]=x;});}
const eg=keep(new THREE.BufferGeometry()),EN=28,ES=8;{const idx=[];for(let i=0;i<EN;i++)for(let j=0;j<ES;j++){const a=i*(ES+1)+j,b=a+ES+1;idx.push(a,b,a+1,b,b+1,a+1);}eg.setIndex(idx);eg.setAttribute('position',new THREE.BufferAttribute(new Float32Array((EN+1)*(ES+1)*3),3));const u=new Float32Array((EN+1)*(ES+1)*2);for(let i=0;i<=EN;i++)for(let j=0;j<=ES;j++)u.set([i/EN,j/ES],(i*(ES+1)+j)*2);eg.setAttribute('uv',new THREE.BufferAttribute(u,2));}
const el=new THREE.Mesh(eg,M('#ff4126',.38,0,{side:THREE.DoubleSide}));el.frustumCulled=false;el.castShadow=true;scene.add(el);
let deseni=null;const duz=el.material,desenli=keep(M('#ffffff',.7,0,{side:THREE.DoubleSide}));
function lastik(l){if(!l||l.id==='klasik'){el.material=duz;return;}const c=deseni?.image||Object.assign(document.createElement('canvas'),{width:64,height:64}),x=c.getContext('2d');x.clearRect(0,0,64,64);l.ciz(x);if(!deseni){deseni=keep(new THREE.CanvasTexture(c));deseni.wrapS=deseni.wrapT=THREE.RepeatWrapping;deseni.repeat.set(9,1);deseni.colorSpace=THREE.SRGBColorSpace;desenli.map=desenli.emissiveMap=deseni;}
 deseni.needsUpdate=true;desenli.emissive.set(l.isik?'#ffffff':'#000000');desenli.metalness=l.metal?.55:0;desenli.roughness=l.metal?.32:.7;desenli.needsUpdate=true;el.material=desenli;}
const A=V(),B=V(),C=V(),N1=V(),N2=V(),TT=V(),P0=V();
function elastic(on){el.visible=on;if(!on)return;scene.updateMatrixWorld();socks[0].anchors.link.getWorldPosition(A);socks[1].anchors.link.getWorldPosition(B);const L=A.distanceTo(B),sag=Math.max(.08,.9-L*.28),r=Math.max(.035,.085-L*.012),p=eg.attributes.position;
 for(let i=0;i<=EN;i++){const t=i/EN;P0.lerpVectors(A,B,t);P0.y-=Math.sin(t*Math.PI)*sag;TT.subVectors(B,A);TT.y-=Math.cos(t*Math.PI)*Math.PI*sag;TT.normalize();N1.set(0,0,1).cross(TT);if(N1.lengthSq()<1e-4)N1.set(1,0,0);N1.normalize();N2.crossVectors(TT,N1);for(let j=0;j<=ES;j++){const a=j/ES*6.2832;C.copy(P0).addScaledVector(N1,Math.cos(a)*r).addScaledVector(N2,Math.sin(a)*r);p.setXYZ(i*(ES+1)+j,C.x,C.y,C.z);}}p.needsUpdate=true;eg.computeVertexNormals();}
// ---- kamera
const views={main:{p:V(-3.9,6.0,23.5),t:V(-3.9,5.35,4)},lobby:{p:V(-2.6,4.7,16.6),t:V(-2.75,4.35,4)},socks:{p:V(-9.6,4.4,18.6),t:V(-9.6,.75,8)},chapters:{p:V(LX,7.9,28.2),t:V(LX,7.75,LZ)},settings:{p:V(-7.6,6.4,17.5),t:V(-6.6,6,4)}};
let view='main',mode='tumble',dialT=0,dialA=0,dialV=0,t=0,aspect=16/9,selT=0,mx=0,my=0;const cp=views.main.p.clone(),ct=views.main.t.clone();
const dm4=new THREE.Matrix4(),dmQ=new THREE.Quaternion(),dmS=V();
function update(dt,calm){t+=dt;const v=views[view],k=calm?1:1-Math.exp(-dt*4.2);
 const wide=Math.max(1,(16/9)/aspect);A.copy(v.p);if(wide>1)A.z=v.t.z+(v.p.z-v.t.z)*wide;cp.lerp(A,k);ct.lerp(v.t,k);
 cam.position.copy(cp);if(!calm){cam.position.x+=mx*.5+Math.sin(t*.23)*.12;cam.position.y+=-my*.28+Math.sin(t*.31)*.07;}cam.lookAt(ct);
 dialV+=((dialT-dialA)*190-dialV*17)*Math.min(dt,.03);dialA+=dialV*Math.min(dt,.03);dial.rotation.z=-dialA;
 const spin=mode==='tumble'?1:.0;drum.rotation.z-=dt*1.5*spin;mc.position.x=spin&&!calm?Math.sin(t*47)*.006:0;
 const lvl=-1.0+(mode==='tumble'?0:-.35);
 waters.forEach((w,i)=>{const p=w.geometry.attributes.position,n=49;for(let x=0;x<n;x++){const X=-2+x*4/48,top=lvl+Math.sin(X*2.6+t*3*(i?-1:1)+i)*.09*(spin*.8+.25)+X*.1*spin;const lim=Math.sqrt(Math.max(0,3.96-X*X));p.setXYZ(x,X,Math.max(-lim,Math.min(lim,top)),0);p.setXYZ(x+n,X,-lim,0);}p.needsUpdate=true;});
 fo.forEach((f,i)=>{const X=f.x*Math.sqrt(3.9-lvl*lvl)*.93+Math.sin(t*.8+f.p)*.06*(1+spin),y=lvl+Math.sin(X*2.6+t*3)*.07*spin+Math.sin(t*2+f.p)*.03+f.r*.3;dm4.compose(P0.set(X,cy+y,fz-.35-f.z*2.6),dmQ,dmS.setScalar(f.r));foam.setMatrixAt(i,dm4);});foam.instanceMatrix.needsUpdate=true;
 socks.forEach((s,i)=>{let S=1.6,st={anim:'idle',velocity:V(),grounded:true,wet:.75,pull:null,grip:null,look:null,expression:null};const e=A;let rz=0,ry=0;s.group.visible=true;
  if(mode==='tumble'){const T=2.6,ph=((t/T)+i*.5)%1;let a,r=1.12;if(ph<.55){a=-.5*Math.PI+ph/.55*2.5;e.set(Math.cos(a)*r,Math.sin(a)*r,0);rz=a+Math.PI/2;st.anim='hang';}else{const q=(ph-.55)/.45,a0=-.5*Math.PI+2.5;const x0=Math.cos(a0)*r,y0=Math.sin(a0)*r;e.set(x0*(1-q),y0+(-r-y0)*q*q+Math.sin(q*3.14)*.35,0);rz=a0+Math.PI/2+q*(6.283-2.5);st.anim='fall';}
   e.set(e.x,cy+e.y,fz-1.15-i*.75);ry=.35*(i?1:-1);S=1.5;
   // gövdenin ortasından döndür
   e.x+=Math.sin(rz)*.5*S;e.y-=Math.cos(rz)*.5*S;
  }else if(mode==='wait'||mode==='pair'){const pair=mode==='pair';e.set(pair?(i?.78:-.78):0,cy-1.62+(pair?Math.abs(Math.sin(t*5+i*1.5))*.28:0),fz-1.0);ry=pair?(i?-.25:.25):Math.sin(t*.7)*.5;rz=pair?0:Math.sin(t*1.1)*.06;S=1.95;st.wet=.4;st.anim=pair?'win':'idle';st.look=cam.position;if(i&&!pair)s.group.visible=false;}
  else if(mode==='show'){e.set(-9.6+(i?1.75:-1.75),0,8);ry=(i?-.22:.22);S=2.9;st.wet=0;st.look=cam.position;st.anim='idle';}
  else if(mode==='towels'){e.set(LX+(selT-1.5)*GAP+(i?1.3:-1.3),0,9.4);ry=(i?-.35:.35)+Math.PI*0;S=1.6;st.wet=0;st.look=null;}
  const kk=mode==='tumble'?(s.md===mode?1:.2):s.md===mode||s.md===undefined?1-Math.exp(-dt*9):1;s.md=mode;const lx=s.pos.x;s.pos.lerp(e,kk);if(mode==='towels'){const vx=(s.pos.x-lx)/Math.max(dt,.001);if(Math.abs(vx)>.4){st.anim='move';st.velocity.set(vx/S,0,0);ry=vx>0?1.2:-1.2;}}
  s.group.position.copy(s.pos);s.yaw=(s.yaw??ry)+(ry-(s.yaw??ry))*Math.min(1,dt*9);s.group.rotation.set(0,s.yaw,rz,'ZYX');s.group.scale.setScalar(S);
  if(socks.length>1){st.pull=V().subVectors(socks[1-i].pos,s.pos);const L=st.pull.length();st.pull.multiplyScalar(Math.min(1,L/6)/(L||1));}
  s.update(dt,st);});
 if(socks.length>1)elastic(mode!=='wait');
 if(view==='chapters'||cp.x>6)towels.forEach((w,i)=>{const p=w.g.attributes.position,b=w.base,amp=calm?.25:1;w.pop+=((i===selT?1:0)-w.pop)*Math.min(1,dt*8);w.wetNow=(w.wetNow??w.wet)+(w.wet-(w.wetNow??w.wet))*Math.min(1,dt*1.6);const q=w.wetNow,mv=(1-q*.72)*amp;
   for(let j=0;j<p.count;j++){const x=b[j*3],y=b[j*3+1],d=(CH/2-y)/CH;p.setXYZ(j,x*(1-q*.07*d)+Math.sin(t*1.1+y*.8+i)*.07*d*mv,y-q*.12*d,(Math.sin(x*1.5+t*1.7+i*1.3+y*.5)*.2*mv+Math.sin(x*3.1+i)*.1*(1+q))*(.25+d)+Math.sin(t*.9+i)*.3*d*mv+w.pop*d*.75);}p.needsUpdate=true;w.g.computeVertexNormals();
   w.u.value=q;const g=1-q*.3;w.m.color.setRGB(g*.92,g,g*1.04);w.m.roughness=.96-q*.5;});
 dr.forEach((d,i)=>{d.t+=dt;const w=towels[d.i];const on=w.wet>.5;if(d.t>1.5){d.t=-rnd()*1.6;d.x=rnd()*2-1;}const y=LY-CH-.2-Math.max(0,d.t)**2*9;dm4.compose(P0.set(w.x+d.x*CW*.42,Math.max(.03,y),LZ+.25),dmQ,on&&y>0?dmS.set(1,1.5,1):dmS.setScalar(0));drops.setMatrixAt(i,dm4);});drops.instanceMatrix.needsUpdate=true;}
drawLed();
return{scene,cam,update,makeEnv,setSocks,lastik,drawLed,
 view(v,m,cut){view=v;if(m)mode=m;if(cut){cp.copy(views[v].p);ct.copy(views[v].t);}},get mode(){return mode;},set mode(m){mode=m;},
 dial(i){dialT=i*Math.PI/6;},led(s,p=0){if(s!==ledText||p!==ledProg){ledText=s;ledProg=p;drawLed();}},
 select(i){selT=i;},wet(i,w,now){towels[i].wet=w;if(now)towels[i].wetNow=w;},pointer(x,y){mx=x;my=y;},
 rect(i,w,h){const x=towels[i].x;const q=(X,Y)=>{P0.set(X,Y,LZ+.5).project(cam);return[(P0.x+1)/2*w,(1-P0.y)/2*h];};const a=q(x-CW/2,LY),b=q(x+CW/2,LY-CH);return{left:a[0],top:a[1],right:b[0],bottom:b[1]};},
 size(w,h){aspect=w/h;cam.aspect=aspect;cam.updateProjectionMatrix();},
 dispose(){socks.forEach(s=>s.dispose?.());envRT?.dispose();foam.dispose();drops.dispose();sun.shadow.map?.dispose();trash.forEach(o=>o.dispose?.());}};
}
