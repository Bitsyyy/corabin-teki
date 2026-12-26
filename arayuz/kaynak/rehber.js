// Oyun içi yol gösterme: 1. bölümde adım adım öğretici, her bölümde hedef yazısı ve sıradaki mandalın işareti.
// Ana oyundan her karede ui.guide({mode,chapter,active,socks,cp,checkpoints,goal,cameras,over,intro}) gelir, yalnız okunur.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), ease=x=>x*x*(3-2*x), lerp=(a,b,t)=>a+(b-a)*t, seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const TUS={tut:[['E'],['Enter'],['RT']],sapan:[['F'],['Ctrl ▸'],['LT']],topla:[['Q'],['⌫'],['X']],zip:[['Space'],['Shift ▸'],['A']],yuru:[['W','A','S','D'],['↑','←','↓','→'],['L']],gec:[['Tab'],['Tab'],['Y']],don:[['R'],['Del'],['Back']]};
export function createGuide({el,t,toast,play,store,K,sock,colors,device,visible}){
 const seen={...store.get('rehber',{})}; let on=store.get('ipucu',true)!==false;
 el.insertAdjacentHTML('beforeend',`<div class="hedef" aria-live="polite"></div>${[0,1].map(()=>'<div class="yon"></div><div class="kart"></div>').join('')}`);
 const box=el.querySelector('.hedef'),yon=[...el.querySelectorAll('.yon')],kart=[...el.querySelectorAll('.kart')];
 yon.forEach(y=>{y.style.display='none';y.innerHTML=`<i><svg viewBox="0 0 20 20"><path d="M10 1l8 13H2z"/></svg></i><span>${K('#ffc233')}</span><b></b>`;});
 // hedef yazısının kapladığı yer: işaret ve bildirimler altında kalır
 const bild=el.parentNode.querySelector('.toasts');let alan={w:0,b:0};const olc=()=>{alan={w:box.offsetWidth,b:box.offsetTop+box.offsetHeight};el.parentNode.style.setProperty('--hedef',(box.classList.contains('on')?alan.b:0)+'px');};new ResizeObserver(olc).observe(box);box.addEventListener('transitionend',olc);
 let g=null,clk=0,prevClk=0,sess=null,tipQ=[],lastKey='';
 const save=()=>store.set('rehber',seen);
 const solo=()=>g.mode==='solo';
 const who=()=>g.mode==='local'?[0,1]:[g.active];
 const keys=(a,i)=>{const L=g.mode==='local',pads=(navigator.getGamepads?[...navigator.getGamepads()]:[]).filter(Boolean).length;const p=L?(i?pads>0:pads>1&&device()==='pad'):device()==='pad';return TUS[a][p?2:L&&i?1:0];};
 const dist=()=>{const [a,b]=g.socks;return Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2]);};
 // ---- adımlar. ok: yapıldı mı, metin: anahtar, sahne: küçük canlandırma
 const A={
  yuru:{k:['yuru'],s:'yuru',ok:f=>f.yol>2.5},
  zip:{k:['zip'],s:'zip',ok:f=>f.zip},
  sapan:{k:['sapan'],s:'sapan',ok:f=>f.firla,txt:(i,o)=>!solo()&&!o.tut&&!g.socks[i].sapan?'r_bekle':'r_sapan',bar:i=>g.socks[i].sapan},
  gec:{k:['gec'],s:'gec',ok:f=>f.gec,txt:()=>'r_gecis'},
  topla:{k:['topla'],s:'topla',ok:f=>f.topla,txt:(i,o)=>dist()<1.7&&!g.socks[i].topla?'r_yakin':!solo()&&!o.tut?'r_bekle2':'r_topla'},
  tut:{k:['tut'],s:'tut',ok:(f,i,o)=>f.tuttu&&f.oFirla},
  cek:{k:['tut'],s:'topla',ok:(f)=>f.oTopla},
  son:{k:['don'],s:'hedef',sure:6,ok:()=>false}
 };
 const PLAN={solo:[['yuru','zip','sapan','gec','topla','son']],cift:[['yuru','zip','sapan','cek','son'],['yuru','zip','tut','topla','son']]};
 function begin(){sess={ch:g.chapter,mode:g.mode,cp:-1,goalT:0,f:[0,1].map(()=>({yol:0})),old:g.socks.map(b=>[...b.p]),act:g.active,
   run:on&&g.chapter==='camasir-odasi'&&!seen.ogretici&&g.cp<=1,st:[0,0],stT:[0,0],okT:[0,0],tip:[null,null],wasWet:[false,false]};kart.forEach(k=>{k._k='';k.classList.remove('on','tamam');});}
 const plan=i=>solo()?PLAN.solo[0]:PLAN.cift[i];
 function facts(dt){const s=sess;g.socks.forEach((b,i)=>{const f=s.f[i],o=g.socks[1-i],q=s.old[i],m=Math.hypot(b.p[0]-q[0],b.p[2]-q[2]);
   if(!(b.ucus>0)&&!b.topla&&!b.uz&&m<1&&Math.hypot(b.v[0],b.v[2])>1)f.yol+=m;if(!b.yer&&b.v[1]>3.5&&!(b.ucus>0)&&!b.topla&&!b.tut&&f.yer&&!b.ruzgar)f.zip=true;f.yer=b.yer;
   if(b.ucus>1)f.firla=true;if(o.ucus>.2&&b.tut)f.oFirla=true;if(b.tut)f.tuttu=true;if(b.topla){f.tt=(f.tt||0)+dt;if(f.tt>.25)f.topla=true;}else{if(f.tt&&dist()<1.7)f.topla=true;f.tt=0;}if(o.topla)f.oTopla=true;s.old[i]=[...b.p];});
  if(g.active!==s.act&&solo()){s.f.forEach(f=>f.gec=true);if(s.run)s.f[g.active].topla=false;}s.act=g.active;
  if(solo()){const [a,b]=s.f;for(const k of['zip','firla'])a[k]=b[k]=a[k]||b[k];a.yol=b.yol=Math.max(a.yol,b.yol);}}
 function end(skip){sess.run=false;seen.ogretici=1;save();if(skip)toast(t('r_gecildi'));}
 // ---- bağlama göre tek seferlik ipuçları
 const TIP={kanca:{k:['tut'],s:'kanca',sure:9},islak:{k:[],s:'islak',sure:7},kuru:{k:[],s:'kuru',sure:6}};
 function tips(i,prompt){const b=g.socks[i],s=sess,tp=s.tip[i];
  if(tp){if(clk>tp.son||tp.id==='kanca'&&b.tut?.g){s.tip[i]=null;}return s.tip[i];}
  if(b.w>=.5)s.wasWet[i]=true;const yeni=id=>{if(seen[id])return false;seen[id]=1;save();s.tip[i]={id,son:clk+TIP[id].sure};play('ui_open');return true;};
  if(b.w>=.5&&!b.sapan&&!s.okT[i]&&yeni('islak'))return s.tip[i];if(s.wasWet[i]&&b.w<.25&&yeni('kuru'))return s.tip[i];if(!s.run&&prompt==='tutun'&&i===g.active&&yeni('kanca'))return s.tip[i];return null;}
 function card(slot,i,id,def,txt,dots,bar,done){const k=kart[slot],ks=def.k.flatMap(a=>keys(a,i)),key=[id,txt,ks.join(),dots,done].join('|');
  if(k._k!==key){k._k=key;const yr=def.k[0]==='yuru'&&ks.length===4;k.innerHTML=`<svg class="sahne" viewBox="0 0 260 92"></svg><div class="yz">${ks.length?`<div class="ks${yr?' yr':''}">${ks.map(x=>`<kbd>${x}</kbd>`).join('')}</div>`:''}<p>${t(txt)}</p></div><div class="bar"><u></u></div>${dots?`<div class="dk">${dots}<small>${g.mode!=='local'&&device()==='pad'?'B':'H'}: ${t('r_gec')}</small></div>`:''}`;k._s=scene(k.querySelector('.sahne'));}
  k.classList.toggle('tamam',!!done);k.classList.add('on');k.querySelector('.bar').style.opacity=bar?1:0;k.querySelector('.bar u').style.width=(bar||0)*100+'%';k._s(def.s,clk);}
 function steps(i,slot){const s=sess,P=plan(i),n=s.st[i],id=P[n],a=A[id];if(!a)return false;const f=s.f[i],o=g.socks[1-i],age=clk-s.stT[i];
  if(!s.okT[i]&&(a.sure?age>a.sure:age>.9&&a.ok(f,i,o))){s.okT[i]=clk;if(!a.sure)play('checkpoint');}
  const done=s.okT[i]&&!a.sure;if(s.okT[i]&&(a.sure||clk-s.okT[i]>.8)){s.okT[i]=0;s.st[i]++;s.stT[i]=clk;if(solo()){s.st=[s.st[i],s.st[i]];s.stT=[clk,clk];}if(who().every(w=>s.st[w]>=plan(w).length))end();return steps(i,slot);}
  const dots=P.map((_,k)=>`<i class="${k<n||k===n&&done?'d':k===n?'c':''}"></i>`).join('');
  card(slot,i,id,a,a.txt?a.txt(i,o):'r_'+id,dots,a.bar?.(i),done);return true;}
 // ---- hedef ve işaret
 function goalLine(){const s=sess,n=(g.checkpoints||[])[g.cp],id=n?n.id:'son',key=g.chapter+'|'+g.cp+'|'+t('r_hedef');if(key!==lastKey||s.cp<0){lastKey=key;s.cp=g.cp;s.goalT=clk;const h=t('h_'+g.chapter+'_'+id),m=h.startsWith('h_')?t('r_izle'):h;box.innerHTML=`<span>${t('r_hedef')}</span> ${m}`;box.classList.remove('yeni');void box.offsetWidth;box.classList.add('yeni');}
  if(box.classList.contains('on')!==(on&&!g.over)){box.classList.toggle('on',on&&!g.over);olc();}box.classList.toggle('kucuk',clk-s.goalT>7);if(bild.firstChild)olc();}
 function marker(slot,i){const y=yon[slot],n=(g.checkpoints||[])[g.cp]||g.goal,cam=g.cameras[i];if(!n||!cam||g.over||g.intro||!on){y.style.display='none';return;}
  const b=g.socks[i],d=Math.hypot(n.c[0]-b.p[0],n.c[1]-b.p[1],n.c[2]-b.p[2]);if(d<2.2){y.style.display='none';return;}
  const m=cam.matrixWorldInverse.elements,P=cam.projectionMatrix.elements,[x,z0,z]=[n.c[0],n.c[1]+(n===g.goal?0:.4),n.c[2]];
  const vx=m[0]*x+m[4]*z0+m[8]*z+m[12],vy=m[1]*x+m[5]*z0+m[9]*z+m[13],vz=m[2]*x+m[6]*z0+m[10]*z+m[14],w=Math.max(.01,Math.abs(vz));let nx=P[0]*vx/w,ny=P[5]*vy/w;const ark=vz>-.05;
  const L=g.mode==='local',W=el.clientWidth,H=el.clientHeight,hw=L?W/2:W,x0=L&&slot?W/2:0,mx=1-Math.max(11,Math.min(W*.01,H*.017778))*12.6/hw,yu=1-230/H,ya=-1+(kart[slot].classList.contains('on')?2*(kart[slot].offsetHeight+58):330)/H;if(ark){const q=Math.hypot(nx,ny)||1;nx=nx/q*3;ny=-Math.abs(ny/q)*.4;}
  const dis=ark||Math.abs(nx)>mx||ny>yu||ny<ya;let px=nx,py=ny;if(dis){px=clamp(nx,-mx,mx);py=clamp(ny,ya,yu);}
  y.style.display='';y.classList.toggle('dis',dis);const X=x0+(px+1)/2*hw;let Y=(1-py)/2*H;if(Math.abs(X-W/2)<alan.w/2+y.offsetWidth/2+8)Y=Math.max(Y,alan.b+y.offsetHeight*1.12+8);y.style.opacity=bild.children.length&&Math.abs(X-W/2)<W*.16&&Y-y.offsetHeight<alan.b+W*.05?0:1;y.style.transform=`translate(${X}px,${Y}px) translate(-50%,-100%)`;if(dis)y.firstChild.style.transform=`rotate(${Math.atan2(nx-px||1e-6*nx,ny-py)}rad)`;
  const cm=d*10,tx=cm<100?Math.round(cm/5)*5+' cm':(cm/100).toFixed(1).replace('.',t('ondalik'))+' m';if(y._t!==tx)y.lastChild.textContent=y._t=tx;}
 // ---- küçük canlandırma sahneleri
 function scene(svg){const c=colors(),peg=K('#ffc233').replace(/<\/?svg[^>]*>/g,'');
  svg.innerHTML=`<path class="z" d="M4 84H256" stroke="#22303a" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/><path class="z2" stroke="#22303a" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" fill="none"/><path class="nk" fill="none" stroke="#22303a" stroke-opacity=".45" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/><path class="l" fill="none" stroke-linecap="round"/>${[1,0].map(i=>`<g class="c${i}"><path d="${sock}" fill="${c[i]}" stroke="#22303a" stroke-width="4"/><rect x="8" y="2" width="26" height="11" fill="#fff1dc" stroke="#22303a" stroke-width="3"/><path class="su" fill="#2f9fc4" opacity="0" d="M10 40h24q3 9 17 10 11 3 9 12-2 8-14 8H28Q11 70 10 50z"/><circle cx="17" cy="26" r="5" fill="#fff"/><circle cx="29" cy="26" r="5" fill="#fff"/><circle cx="18.500" cy="26.500" r="2.500"/><circle cx="30.500" cy="26.500" r="2.500"/></g>`).join('')}<g class="mn"><g transform="scale(.8)">${peg}</g></g><circle class="hl" r="9" fill="none" stroke="#e9a800" stroke-width="4"/>`;
  const q=x=>svg.querySelector(x),E={a:q('.c0'),b:q('.c1'),l:q('.l'),z2:q('.z2'),nk:q('.nk'),mn:q('.mn'),hl:q('.hl'),sa:q('.c0 .su')};
  const put=(e,x,y,o={})=>{const s=.62,sx=(o.f?-1:1)*s*(o.sx||1),sy=s*(o.sy||1);e.setAttribute('transform',`translate(${x} ${y}) rotate(${o.r||0}) scale(${sx} ${sy}) translate(-24 -74)`);e.style.opacity=o.o??1;};
  return(name,now)=>{let a=[70,84,{}],b=[176,84,{f:1}],z='',nk='',mn=null,hl=null,ger=0,su=0;const T=n=>(now%n)/n;
   if(name==='yuru'){const u=T(3),x=u<.5?lerp(48,120,ease(u*2)):lerp(120,48,ease(u*2-1));a=[x,84-Math.abs(Math.sin(now*9))*5,{f:u>=.5}];}
   else if(name==='zip'){const u=T(1.3),h=seg(u,.2,.8);a=[84,84-Math.sin(h*Math.PI)*34,{sy:u<.2?1-.22*Math.sin(u/.2*3.14):1}];}
   else if(name==='sapan'){z='M206 44H250';const u=T(3.2);if(u<.45){const k=ease(u/.45);a=[lerp(98,34,k),84,{r:-16*k,sx:1+.1*k}];ger=k;nk='M70 60Q150 -34 226 34';}else if(u<.72){const k=(u-.45)/.27;a=[lerp(34,226,k),84-40*k-Math.sin(k*Math.PI)*42,{r:-16+376*k}];}else a=[226,44,{sy:1-.2*Math.sin(seg(u,.72,.8)*3.14),f:1}];b=[128,84,{}];mn=[118,30];}
   else if(name==='gec'){const u=T(2.4)<1.2/2.4;a=[70,84-(u?Math.abs(Math.sin(now*6))*6:0),{o:u?1:.5}];b=[186,84-(!u?Math.abs(Math.sin(now*6))*6:0),{f:1,o:u?.5:1}];hl=[u?70:186,22];}
   else if(name==='topla'){z='M170 42H250';b=[212,42,{f:1}];const u=T(2.6),k=ease(seg(u,.3,.75));a=[lerp(52,180,k),lerp(84,42,k)-Math.sin(k*3.14)*10,{r:k>0&&k<1?24:0}];ger=u<.3?.7:.7*(1-k);}
   else if(name==='tut'){const u=.5+.5*Math.sin(now*2.4);a=[176,84,{}];b=[lerp(120,46,u),84,{r:-14*u}];ger=u;mn=[166,30];}
   else if(name==='kanca'){hl=[130,14];const r=Math.sin(now*2.6)*9;a=[130+r*.4,74,{r}];b=[214,84,{f:1}];}
   else if(name==='islak'){su=1;a=[92,84,{sx:1.12,sy:.93+.03*Math.sin(now*4)}];b=[196,84-Math.abs(Math.sin(now*5))*9,{f:1}];mn=[82,34];}
   else if(name==='kuru'){const u=T(2);a=[lerp(40,150,u),84-Math.sin(u*3.14)*52,{r:u*14}];b=[214,84,{f:1}];}
   else{const y=Math.abs(Math.sin(now*7));a=[lerp(30,58,.5+.5*Math.sin(now)),84-y*5,{}];b=[a[0]+66,84-Math.abs(Math.sin(now*7+1))*5,{}];mn=[212,40+Math.sin(now*3)*5];}
   put(E.a,...a);put(E.b,...b);E.sa.setAttribute('opacity',su*.8);const w=v=>{const q=(v[2].r||0)*Math.PI/180;return[v[0]+Math.sin(q)*22,v[1]-Math.cos(q)*22];},[p,r]=[w(a),w(b)],L=Math.hypot(p[0]-r[0],p[1]-r[1]),sg=Math.max(0,34-L*.12)*(1-ger);
   E.l.setAttribute('d',`M${p}Q${(p[0]+r[0])/2} ${(p[1]+r[1])/2+sg} ${r}`);E.l.style.stroke=ger>.75?'#f0a500':'#e23f28';E.l.style.strokeWidth=6-ger*2.5;E.z2.setAttribute('d',z||'M0 0');E.z2.style.opacity=z?1:0;E.nk.setAttribute('d',nk||'M0 0');E.nk.style.opacity=nk?1:0;
   E.mn.style.display=mn?'':'none';if(mn)E.mn.setAttribute('transform',`translate(${mn[0]} ${mn[1]-14})`);E.hl.style.display=hl?'':'none';if(hl){E.hl.setAttribute('cx',hl[0]);E.hl.setAttribute('cy',hl[1]);}};}
 function hide(){kart.forEach(k=>k.classList.remove('on'));yon.forEach(y=>{y.style.display='none';});box.classList.remove('on');olc();}
 return{
  tick(dt){if(visible())clk+=dt;},
  frame(s,prompt){g=s;if(!sess||sess.ch!==g.chapter||g.cp<sess.cp)begin();
   else if(sess.mode!==g.mode){const r=sess.run;begin();sess.run=r&&g.mode!=='solo';} // ortak koptu: öğretici baştan başlamaz
   const dt=clamp(clk-prevClk,0,.1);prevClk=clk;goalLine();const w=who();kart[1].classList.toggle('sag',true);el.classList.toggle('ikili',g.mode==='local');
   if(!on||g.over){kart.forEach(k=>k.classList.remove('on'));}
   else{facts(dt);if(g.intro){sess.stT=[clk,clk];kart.forEach(k=>k.classList.remove('on'));}
    else w.forEach((i,slot)=>{const tp=tips(i,prompt);let v=true;if(tp){card(slot,i,tp.id,TIP[tp.id],'r_'+tp.id,'',0,false);if(sess.run)sess.stT[i]+=dt;}else v=sess.run&&steps(i,slot);if(!v)kart[slot].classList.remove('on');});
    if(w.length<2)kart[1].classList.remove('on');}
   w.forEach((i,slot)=>marker(slot,i));if(w.length<2)yon[1].style.display='none';},
  // öğretici aynı şeyi anlatırken küçük tuş ipucu susar
  get teaching(){return!!(sess&&on&&g.intro)||!!(sess&&on&&kart.some(k=>k.classList.contains('on')));},
  get step(){return sess?.run?plan(who()[0])[sess.st[who()[0]]]:null;},get tip(){return sess?.tip.map(x=>x?.id||null);},
  skip(){if(sess?.run&&on){end(true);return true;}return false;},
  reset(){sess=null;lastKey='';hide();},
  get on(){return on;},set on(v){on=v;store.set('ipucu',v);if(v){for(const k in seen)delete seen[k];save();}else hide();sess&&(lastKey='');if(v&&g&&sess)begin();}
 };
}
