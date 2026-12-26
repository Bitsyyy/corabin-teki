import css from './style.css';
import d8 from '@fontsource/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-800-normal.woff2';
import d8x from '@fontsource/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-ext-800-normal.woff2';
import n5 from '@fontsource/sofia-sans/files/sofia-sans-latin-500-normal.woff2';
import n5x from '@fontsource/sofia-sans/files/sofia-sans-latin-ext-500-normal.woff2';
import n7 from '@fontsource/sofia-sans/files/sofia-sans-latin-700-normal.woff2';
import n7x from '@fontsource/sofia-sans/files/sofia-sans-latin-ext-700-normal.woff2';
import {T,LANGS} from './i18n.js';
import {knit} from './knit.js';
import {Band} from './band.js';
import {createGuide} from './rehber.js';
import {createFace} from './surat.js';
import {createReplay,ornek,DUGME,DRENK} from './tekrar.js';
import {createScene} from './scene.js';

export const BOLUMLER=['camasir-odasi','camasir-ipi','yatak-alti','cekmece'];
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const EXT='U+0100-02BA,U+1E00-1E9F,U+20A0-20C0';
const FONT=[['CT Dar','700 900',d8],['CT Dar','700 900',d8x,1],['CT Duz','500',n5],['CT Duz','500',n5x,1],['CT Duz','700',n7],['CT Duz','700',n7x,1]]
 .map(([f,w,u,x])=>`@font-face{font-family:"${f}";font-weight:${w};src:url(${u}) format("woff2");unicode-range:${x?EXT:'U+0000-00FF,U+0131,U+2000-206F,U+20AC'}}`).join('');
const YEDEK=[{k:'corap',ad:'Kayıp Tek',soz:'Eşini 2019\'dan beri arıyor.',renk:['#f3e6cc','#2f8f9d','#7a4fc9','#3f8f4f']}];
const PAR={'camasir-odasi':240,'camasir-ipi':300,'yatak-alti':300,'cekmece':360};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const fmt=s=>{s=Math.max(0,s||0);return `${s/60|0}:${String(Math.floor(s%60)).padStart(2,'0')}`;};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ls={get(k,d){try{const v=JSON.parse(localStorage.getItem('ct-'+k));return v??d;}catch{return d;}},set(k,v){try{localStorage.setItem('ct-'+k,JSON.stringify(v));}catch{}},del(k){try{localStorage.removeItem('ct-'+k);}catch{}}};
const PEG=c=>`<svg viewBox="0 0 24 42" aria-hidden="true"><path d="M5 2h5.4v38H8.200Q6 40 5.600 36z" fill="${c}"/><path d="M13.600 2H19l-.6 34q-.4 4-2.600 4h-2.200z" fill="${c}"/><path d="M5 2h2v36.500Q6 38 5.600 36z" fill="#fff" opacity=".35"/><rect x="3.500" y="15" width="17" height="4.500" rx="2" fill="#aeb8bc"/></svg>`;
const AR='<svg viewBox="0 0 10 12"><path d="M9 1v10L1 6z"/></svg>',AL='<svg viewBox="0 0 10 12"><path d="M1 1v10l8-5z"/></svg>';
const TUB='M3 9l3 18h20l3-18';
const IC={master:`<path d="${TUB}M3 9q3.250 4 6.500 0t6.500 0 6.500 0 6.500 0M13 23v-6l5 3z"/>`,music:`<path d="${TUB}M3 9q3.250 4 6.500 0t6.500 0 6.500 0 6.500 0M14 23v-7l6-1v7"/><circle cx="12.500" cy="23" r="1.500"/><circle cx="18.500" cy="22" r="1.500"/>`,sfx:'<rect x="4" y="4" width="24" height="24"/><circle cx="16" cy="16" r="9"/><path d="M13 16h6M16 13v6"/>',ambience:'<rect x="4" y="4" width="24" height="24"/><path d="M10 4v24M16 4v24M22 4v24"/>',sensitivity:'<circle cx="16" cy="16" r="11"/><path d="M16 9v7l5 3"/>',invertY:'<path d="M10 5v22M5 10l5-5 5 5M22 27V5M17 22l5 5 5-5"/>',shake:'<path d="M3 25h26l-3-12q-1-3-4-3h-9M8 25q1-8 8-8h11"/>',ipucu:'<path d="M11 12a5 5 0 1 1 7.500 4.300Q16 17.500 16 20M16 25v.5"/><circle cx="16" cy="16" r="13"/>',hayalet:'<path d="M9 4h9v13q1 4 7 4.500 4 1 3 4-1 3-5 3H14q-6 0-5-6z" stroke-dasharray="3 2.500"/>',quality:'<path d="M16 5l12 21H4z"/><path d="M12 21h8"/>',full:'<path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7"/>',lang:'<circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4q-9 12 0 24 9-12 0-24"/>'};
const SOCK='M8 2h26v40q3 7 17 8 13 2 11 14-2 10-16 9H28Q8 72 8 50z';

export function createUI(THREE,{root,renderer,game,createSock,KARAKTERLER,par}={}){
 const chars=KARAKTERLER?.length?KARAKTERLER:YEDEK, pars={...PAR,...par};
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const def={master:.9,music:.7,sfx:.9,ambience:.7,sensitivity:1,invertY:false,quality:'mid',shake:true};
 const set={...def,...ls.get('ayar',{})}; let lang=ls.get('dil','tr'); if(!T[lang])lang='tr';
 const prog={best:{},pegs:{},done:[],...ls.get('ilerleme',{})};
 const t=(k,x)=>(T[lang][k]??T.tr[k]??k).replace('{x}',x??'');
 const rep=createReplay({THREE,t:(...a)=>t(...a),toast:(...a)=>toast(...a),play:n=>play(n),store:ls,prog,save:()=>ls.set('ilerleme',prog)});
 const style=document.createElement('style');style.textContent=FONT+css;document.head.append(style);
 const el=document.createElement('div');el.className='ct';el.lang=lang;root.append(el);
 el.innerHTML=`<div class="perde"></div>${['menu','socks','lobby','chapters','hud','pause','settings','finish','load'].map(s=>`<section class="scr ${s}" data-s="${s}"></section>`).join('')}<svg class="band" aria-hidden="true"></svg><div class="toasts" role="status"></div>`;
 const $=(q,p=el)=>p.querySelector(q), S=Object.fromEntries([...el.querySelectorAll('.scr')].map(s=>[s.dataset.s,s]));
 const band=new Band($('.band'));band.calm=calm;
 let sc=null,scr='',cur=null,mode='solo',role=null,partner=false,chap=null,inGame=false,device='key',sel=0,lob='choose',code='',sonKod='',err='',freshDry=null,dead=false,setFrom='menu',lastMenu=0,timers=[];
 const saved=ls.get('coraplar',null);const pickOf=o=>chars.find(c=>c.k===o?.karakter)||null;
 const renks=c=>[].concat(c.renk),mk=(c,r)=>({karakter:c.k,renk:Number.isInteger(r)&&r>=0&&r<renks(c).length?r:0}),renkOf=s=>renks(pickOf(s)||chars[0])[s.renk];
 const selection=[0,1].map(i=>{const c=pickOf(saved?.[i]);return c?mk(c,saved[i].renk):mk(chars[0],i);});
 const play=n=>{try{game?.audio?.play?.(n);}catch{}};
 const later=(f,ms)=>timers.push(setTimeout(()=>!dead&&f(),ms));
 function volumes(){const a=game?.audio;for(const k of['music','sfx','ambience'])a?.setVolume?.(k,set[k]*set.master);}
 function pushSettings(){ls.set('ayar',set);const {master,...v}=set;for(const k of['music','sfx','ambience'])v[k]*=master;volumes();game?.settings?.({...v});}
 const open=i=>i===0||prog.done.includes(BOLUMLER[i-1])||prog.done.includes(BOLUMLER[i]);
 const isMenu=s=>['menu','socks','lobby','chapters'].includes(s)||(s==='settings'&&setFrom==='menu');

 // ---- gezinme
 const OYUN=s=>!s||s==='hud'||s==='load'; // bu ekranlarda seçim işareti hiç olmaz
 const navs=()=>[...S[scr]?.querySelectorAll('[data-n]:not([disabled])')||[]].filter(e=>e.offsetParent!==null);
 function focus(e,quiet,jump){if(!e||e===cur&&!jump||OYUN(scr)||!S[scr]?.contains(e))return;cur?.classList.remove('cur');cur=e;e.classList.add('cur');if(!e.matches('input'))e.focus({preventScroll:true});if(!quiet)play('ui_move');place(jump);onFocus(e);}
 function box(e){const o=el.getBoundingClientRect(),r=e.getBoundingClientRect(),p=2;return{left:r.left-o.left-p,top:r.top-o.top-p,right:r.right-o.left+p,bottom:r.bottom-o.top+p};}
 function place(j){cur&&cur.isConnected?band.target(box(cur),j):band.target(null);}
 function onFocus(e){
  if(scr==='menu'){lastMenu=+e.dataset.i;$('.desc',S.menu).textContent=t(e.dataset.a+'_d');sc?.dial(lastMenu);sc?.led(t(e.dataset.a+'_led'),3+lastMenu*2);}
  if(scr==='pause'){S.pause.querySelectorAll('[data-hazir]').forEach(b=>{if(b!==e){b.textContent=b.dataset.hazir;delete b.dataset.hazir;}});$('.ne',S.pause).textContent=e.dataset.d||'';}
  if(scr==='chapters'&&e.dataset.c!=null){sel=+e.dataset.c;sc?.select(sel);info();}
 }
 function step(dx,dy){const L=navs();if(!L.length)return;if(!cur||!L.includes(cur))return focus(L[0]);
  if(dx&&cur.dataset.adj!=null){adjust(cur,dx);return;}
  const a=box(cur),cx=(a.left+a.right)/2,cy=(a.top+a.bottom)/2;let best=null,bs=1e9;
  for(const e of L){if(e===cur)continue;const b=box(e);const ex=(b.left+b.right)/2-cx,ey=(b.top+b.bottom)/2-cy;const f=ex*dx+ey*dy;if(f<=4)continue;
   const off=dx?Math.max(0,b.top-a.bottom,a.top-b.bottom):Math.max(0,b.left-a.right,a.left-b.right);const s=f+off*3+(dx?Math.abs(ey):Math.abs(ex))*.35;if(s<bs){bs=s;best=e;}}
  if(!best&&dy)best=dy>0?L[0]:L[L.length-1];
  if(best)focus(best);}
 function press(e){if(!e||e.disabled)return;band.snap();if(e.dataset.emin&&!e.dataset.hazir){e.dataset.hazir=e.textContent;e.textContent=t('emin');play('ui_open');place();return;}const a=e.dataset.a;if(a&&A[a])A[a](e);}
 function back(){if(scr==='menu'||scr==='load'||scr==='hud'||scr==='finish')return;play('ui_back');
  if(scr==='pause')return A.resume();
  if(scr==='settings')return setFrom==='menu'?go('menu'):go('pause');
  if(scr==='lobby'){if(lob!=='choose'){leave();lob='choose';return go('lobby');}return go('menu');}
  if(scr==='chapters'&&mode==='online')return go('lobby');
  go('menu');}
 function leave(){if(role){try{game?.leave?.();}catch{}}role=null;partner=false;code='';err='';}

 // ---- ekranlar
 function hints(){return `<div class="hint">${device==='pad'?`<span><kbd>✚</kbd>${t('hint_nav')}</span><span><kbd>A</kbd>${t('hint_ok')}</span><span><kbd>B</kbd>${t('hint_back')}</span>`:`<span><kbd>↑ ↓ ← →</kbd>${t('hint_nav')}</span><span><kbd>Enter</kbd>${t('hint_ok')}</span><span><kbd>Esc</kbd>${t('hint_back')}</span>`}</div>`;}
 const geri=()=>`<button class="geri" data-n data-a="back"><svg viewBox="0 0 10 12" fill="currentColor"><path d="M9 1v10L1 6z"/></svg>${t('back')}</button>`;
 const R={
  menu(){const it=['solo','local','online','socks','settings',...(game?.canQuit===false?[]:['quit'])];
   S.menu.innerHTML=`<div class="col"><h1 class="logo"></h1><div><nav class="list">${it.map((k,i)=>`<button data-n data-i="${i}" data-a="${k}">${t(k)}</button>`).join('')}</nav><p class="desc" style="margin-top:.7em"></p></div></div>`;
   $('.logo',S.menu).append(logo);sc?.view('main','tumble');return navs()[lastMenu];},
  socks(){S.socks.innerHTML=geri()+`<h1>${t('socks_d')}</h1>`+[0,1].map(i=>{const c=pickOf(selection[i])||chars[0];return `<div class="slot" style="left:${i?66:34}%" data-slot="${i}"><small>${mode==='online'&&role?(i===(role==='host'?0:1)?t('mine'):t(i?'right':'left')):t(i?'right':'left')}</small><b class="${c.ad.length>17?'uz':''}">${esc(c.ad)}</b><p>${esc(c.soz||'')}</p><div class="rk">${renks(c).map((r,k)=>`<button data-n data-a="color" data-i="${i}" data-r="${k}" class="${selection[i].renk===k?'sec':''}" style="background:${esc(r)}" aria-label="${t('color')} ${k+1}" aria-pressed="${selection[i].renk===k}"></button>`).join('')}</div><button class="ar l" data-n data-a="prev" data-i="${i}" aria-label="‹">${AR}</button><button class="ar r" data-n data-a="nxt" data-i="${i}" aria-label="›">${AL}</button></div>`;}).join('');
   S.socks.insertAdjacentHTML('beforeend',`<div class="lastik"><h2>${t('l_baslik')}</h2>${rep.lastikler().map(l=>`<button data-n data-a="lastik" data-l="${l.id}" class="${l.sec?'sec':''} ${l.acik?'':'kapali'}" aria-pressed="${l.sec}"><i style="background-image:url(${ornek(l.id)})"></i><span>${t('l_'+l.id)}${l.yeni?` <em>${t('l_yeni')}</em>`:''}</span>${l.acik?'':`<small>${sart(l)}</small>`}</button>`).join('')}</div>`);
   sc?.view('socks','show');sc?.led(t('socks_led'),9);return $('.ar.r',S.socks);},
  lobby(){let h='';const cells=()=>[0,1,2,3,4].map(i=>`<div class="${lob==='join'&&i===code.length?'im':''}">${esc(code[i]||'')}</div>`).join('');
   if(lob==='choose')h=`<h2>${t('room')}</h2><button class="big" data-n data-a="host"><b>${t('open')}</b><span>${t('open_d')}</span></button><button class="big" data-n data-a="join"><b>${t('join')}</b><span>${t('join_d')}</span></button>`;
   else if(lob==='host')h=`<h2>${t('yourcode')}</h2><div class="kod" style="margin-left:0;padding-left:0">${cells()}</div><p class="st ${err?'err':''}">${err?t('e_'+err):!code?t('opening'):partner?t('paired'):t('waiting')}</p><div class="acts">${err?`<button class="btn pr" data-n data-a="host">${t('retry')}</button>`:`<button class="btn pr" data-n data-a="topick" ${partner?'':'disabled'}>${t('pick')}</button><button class="btn" data-n data-a="copy" ${code?'':'disabled'}>${t('copy')}</button>`}</div>`;
   else if(lob==='join')h=`<h2>${t('entercode')}</h2><label class="kod" data-n data-a="connect">${cells()}<input maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${t('entercode')}" value="${esc(code)}"></label><p class="st ${err?'err':''}">${err?t('e_'+err):t('join_d')}</p><div class="acts"><button class="btn pr" data-n data-a="connect" ${code.length===5?'':'disabled'}>${t('connect')}</button></div>`;
   else h=`<h2>${lob==='connecting'?t('connecting'):t('paired')}</h2><div class="kod" style="margin-left:0;padding-left:0">${cells()}</div><p class="st">${lob==='connecting'?'':t('waithost')}</p>`;
   S.lobby.innerHTML=geri()+`<div class="label">${h}</div>`;sc?.view('lobby',partner||lob==='guest'?'pair':'wait');sc?.led(code||t('online_led'),partner?16:4);
   const inp=$('.kod input',S.lobby);if(inp){inp.oninput=()=>{const v=[...inp.value.toUpperCase()].filter(c=>ABC.includes(c)).join('').slice(0,5);if(v!==code){code=v;err='';play('ui_move');}R.lobby();focus($('.kod',S.lobby),true,true);if(code.length===5)focus($('.btn',S.lobby),true);};inp.focus();inp.setSelectionRange(9,9);}
   return $('.label [data-n]:not([disabled])',S.lobby)||$('.geri',S.lobby);},
  chapters(){S.chapters.innerHTML=geri()+`<h1>${t('chapters')}</h1>`+BOLUMLER.map((c,i)=>`<button class="tw" data-n data-a="chapter" data-c="${i}" aria-label="${t(c)}${open(i)?'':', '+t('locked',t(BOLUMLER[i-1]))}">${open(i)&&c!==freshDry?'':`<span class="kilit"><svg viewBox="0 0 40 48"><path d="M10 22v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#dfe6ea" stroke-width="6"/><rect x="3" y="20" width="34" height="26" rx="6" fill="#ffc233"/><path d="M20 29v8" stroke="#22303a" stroke-width="5" stroke-linecap="round"/></svg>${t('closed')}</span>`}</button>`).join('')+'<div class="info" aria-live="polite"></div>';
   sc?.view('chapters','towels');sc?.led(t('chapters'),12);BOLUMLER.forEach((c,i)=>sc?.wet(i,open(i)&&c!==freshDry?0:1,true));
   if(freshDry){const f=freshDry,i=BOLUMLER.indexOf(f);freshDry=null;sel=i;later(()=>{sc?.wet(i,0);S.chapters.querySelector(`[data-c="${i}"] .kilit`)?.classList.add('acil');play('unlock');toast(t('dried',t(f)));},900);}
   layTowels();return $(`[data-c="${sel}"]`,S.chapters);},
  settings(){const sl=(k,lab,a=0,b=1)=>`<div class="opt" data-n data-adj="${k}" role="slider" tabindex="-1" aria-label="${t(lab)}" aria-valuemin="${a}" aria-valuemax="${b}" aria-valuenow="${set[k]}"><svg viewBox="0 0 32 32">${IC[k]}</svg><b>${t(lab)}</b><div class="slider"><i></i><u></u><s></s></div></div>`;
   const pk=(k,ic,lab,v)=>`<button class="opt" data-n data-adj="${k}" data-a="cycle"><svg viewBox="0 0 32 32">${IC[ic]}</svg><b>${t(lab)}</b><span class="pick">${AR}<span>${v}</span>${AL}</span></button>`;const yn=v=>t(v?'on':'off');
   const K=(...a)=>a.map(x=>`<kbd>${x}</kbd>`).join(' ');
   const rows=[['c_move','W A S D','← → ↑ ↓','L'],['c_jump','Space','Shift ▸','A'],['c_grab','E','Enter','RT'],['c_sling','F','Ctrl ▸','LT'],['c_reel','Q','⌫','X'],['c_swap','Tab','','Y'],['c_back','R','Del','Back'],['c_skip','H','','B'],['c_pause','Esc','','Start']];
   S.settings.classList.toggle('oyunda',setFrom!=='menu');
   S.settings.innerHTML=geri()+`<div class="label"><h2>${t('care')}</h2><div>${sl('master','master')}${sl('music','music')}${sl('sfx','sfx')}${sl('ambience','ambience')}${sl('sensitivity','camera',.2,3)}${pk('invertY','invertY','invert',yn(set.invertY))}${pk('shake','shake','shake',yn(set.shake))}${pk('ipucu','ipucu','hints',yn(guide.on))}${pk('hayalet','hayalet','ghost',yn(rep.hayalet))}${pk('quality','quality','quality',t({low:'q0',mid:'q1',high:'q2'}[set.quality]))}${pk('full','full','fullscreen',yn(tamMi()))}${pk('lang','lang','language',LANGS[lang])}</div><div><h3>${t('controls')}</h3><table><tr><th></th><th>${t('p1')}</th><th>${t('p2')}</th><th>${t('pad')}</th></tr>${rows.map(r=>`<tr><td>${t(r[0])}</td>${r.slice(1).map(k=>`<td>${k?K(k):''}</td>`).join('')}</tr>`).join('')}</table><div class="emek"><h3>${t('credits')}</h3>FluidR3 GM soundfont, © 2000-2002, 2008 Frank Wen, MIT<br>three.js, © three.js authors, MIT<br>Sofia Sans, SIL Open Font License 1.1</div></div></div>`;
   ['master','music','sfx','ambience','sensitivity'].forEach(drawSlider);if(setFrom==='menu'){sc?.view('settings','tumble');sc?.led(t('settings_led'),10);}return navs()[1];},
  // duraklatma: girdiler role göre. emin: öbür oyuncuyu da etkileyen seçim iki basışta olur
  pause(){const net=mode==='online',g=net&&role==='guest',h=net&&role==='host',I=[['resume','resume'],['checkpoint','checkpoint',net?'d_cp2':'d_cp'],...(role==='host'&&!net&&partner?[['together','together','d_together']]:[]),...(sonKod&&!net?[['rejoin','rejoin','d_rejoin']]:[]),...(g?[]:[['restart','restart',net?'d_re2':'d_re',h],['tochapters','tochapters',net?'d_ch2':'d_ch',h]]),['settings','settings'],['tomenu',g?'leaveroom':h?'closeroom':'tomenu',g?'d_leave':h?'d_close':'',net]];
   const not=g?t('n_guest'):role==='host'&&!net&&!partner&&code?t('n_kod',code):'';
   S.pause.innerHTML=`<div class="label"><h2>${t(net?'paused_online':'paused')}</h2><nav class="list">${I.map(([a,l,d,e])=>`<button data-n data-a="${a}" data-d="${d?t(d):''}" ${e?'data-emin="1"':''}>${t(l)}</button>`).join('')}</nav><p class="ne" aria-live="polite"></p>${not?`<p class="not">${not}</p>`:''}</div>`;return navs()[0];},
  hud(){hudInit();return null;},
  load(){S.load.innerHTML=`<div><svg viewBox="0 0 100 100"><defs><clipPath id="ct-cam"><circle cx="50" cy="50" r="36"/></clipPath></defs><circle cx="50" cy="50" r="48" fill="#dfe6ea"/><circle cx="50" cy="50" r="39" fill="#1b2a30"/><g clip-path="url(#ct-cam)"><rect width="100" height="100" fill="#0a2d36"/><path class="su" fill="#4fc0d8"/><path class="kp" fill="none" stroke="#f2fdff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 6.5"/></g><path d="M25 38q6-15 21-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg><p>${chap?t(chap):t('loading')}</p>${chap?`<small>${t('loading')}</small>`:''}</div>`;return null;},
  finish(){return null;}
 };
 function go(s,o={}){if(dead)return;S[scr]?.classList.remove('on');if(s!=='hud'&&s!=='pause'&&s!=='settings'&&s!=='finish')S.hud.classList.remove('on');
  const dk=s==='pause'||s==='settings'&&setFrom!=='menu';if(dk!==ducked){ducked=dk;try{game?.audio?.duck?.(dk);}catch{}}
  for(const k in S)if(k!==s&&k!=='hud')S[k].classList.remove('on');
  scr=el.dataset.ekran=s;cur?.classList.remove('cur');cur=null;if(OYUN(s)){document.activeElement?.closest?.('.ct')&&document.activeElement.blur();band.target(null);}const f=R[s](o);S[s].classList.add('on');if((s==='pause'||s==='settings'&&setFrom!=='menu')&&inGame)S.hud.classList.add('on');
  if(s==='menu')S[s].insertAdjacentHTML('beforeend',hints());
  if(isMenu(s))music();if(f)focus(f,true,!band.on);else band.target(null);api.menuActive=isMenu(s);}
 let mus='',ducked=false;function music(){if(mus!=='menu'){mus='menu';try{game?.audio?.music?.('menu');}catch{}}}
 function refresh(keep){const k=cur&&[cur.dataset.a,cur.dataset.adj,cur.dataset.i,cur.dataset.c,cur.dataset.r,cur.dataset.l].join();R[scr]();cur=null;const e=navs().find(e=>[e.dataset.a,e.dataset.adj,e.dataset.i,e.dataset.c,e.dataset.r,e.dataset.l].join()===k)||navs()[0];focus(e,true,true);}
 function info(){const c=BOLUMLER[sel],ok=open(sel),n=(prog.pegs[c]||[]).filter(Boolean).length;$('.info',S.chapters).innerHTML=`<div><b>${sel+1}. ${t(c)}</b><p>${ok?t(c+'_d'):t('locked',t(BOLUMLER[sel-1]))}</p></div><div>${ok?`<div class="pegs">${[0,1,2].map(i=>`<span class="${prog.pegs[c]?.[i]?'':'peg0'}">${PEG(i===1?'#e23f28':'#ffc233')}</span>`).join('')}</div>${prog.toplam[c]?`<p class="dg">${DUGME()} ${rep.dugme(c).var} / ${prog.toplam[c]}</p>`:''}`:''}</div>${ok?`<p style="grid-column:1/-1">${prog.best[c]?`${t('best')} ${fmt(prog.best[c])}`:t('notyet')}</p>`:''}`;}
 function layTowels(){if(!sc)return;const w=el.clientWidth,h=el.clientHeight;S.chapters.querySelectorAll('.tw').forEach((b,i)=>{const r=sc.rect(i,w,h);b.style.cssText=`left:${r.left-6}px;top:${r.top-14}px;width:${r.right-r.left+12}px;height:${r.bottom-r.top+22}px`;});if(cur?.classList.contains('tw'))place();}
 // ---- ayar kontrolleri
 const RG={master:[0,1],music:[0,1],sfx:[0,1],ambience:[0,1],sensitivity:[.2,3]};
 function drawSlider(k){const o=$(`[data-adj="${k}"]`,S.settings);if(!o)return;const [a,b]=RG[k],p=(set[k]-a)/(b-a)*100;$('u',o).style.width=p+'%';$('s',o).style.left=p+'%';o.setAttribute('aria-valuenow',set[k].toFixed(2));}
 function adjust(e,d){const k=e.dataset.adj;if(RG[k]){const [a,b]=RG[k];set[k]=clamp(+(set[k]+d*(b-a)/ (k==='sensitivity'?28:20)).toFixed(3),a,b);drawSlider(k);pushSettings();play('ui_move');return;}
  if(k==='invertY'||k==='shake')set[k]=!set[k];
  if(k==='ipucu')guide.on=!guide.on;
  if(k==='hayalet')rep.hayalet=!rep.hayalet;
  if(k==='quality'){const q=['low','mid','high'];set.quality=q[(q.indexOf(set.quality)+d+3)%3];}
  if(k==='lang'){const L=Object.keys(LANGS);lang=L[(L.indexOf(lang)+d+L.length)%L.length];ls.set('dil',lang);el.lang=lang;}
  if(k==='full'){play('ui_select');tamEkran(!tamMi());return;}
  pushSettings();play('ui_select');refresh();}
 // ---- tam ekran: pencereyi kabuk (F11, açılış) ya da sayfa büyütmüş olabilir, durum bu yüzden pencere boyundan okunur
 const tamMi=()=>!!document.fullscreenElement||innerWidth>=screen.width-2&&innerHeight>=screen.height-2;
 function tamYaz(){const s=scr==='settings'&&$('[data-adj="full"] .pick>span',S.settings);if(s)s.textContent=t(tamMi()?'on':'off');}
 let tamT=0;function tamEkran(ac){const kabuk=/Electron/.test(navigator.userAgent);clearTimeout(tamT);
  if(!ac&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  if(kabuk)window.open('ct-ekran:'+(ac?'tam':'pencere')); // kabuk pencereyi değiştirir, yeni pencere açılmaz
  const son=()=>{if(dead)return;if(tamMi()!==ac){if(ac)document.documentElement.requestFullscreen?.().catch(()=>toast(t('f11')));else toast(t('f11'));}tamYaz();};
  if(kabuk||!ac)tamT=setTimeout(son,700);else son();}
 const sart=l=>t(l.dugme?'l_dugme':'l_mandal',l.dugme||l.mandal);
 // ---- eylemler
 function begin(c){sonKod='';guide.reset();chap=c;go('load');load(0);game?.start?.({chapter:c,mode});}
 function cyc(i,d){const n=chars.findIndex(c=>c.k===selection[i].karakter);selection[i]=mk(chars[(n+d+chars.length)%chars.length]);picked();}
 function picked(){ls.set('coraplar',selection);sc?.setSocks(selection);play('ui_move');refresh();}
 const A={
  back,solo(){mode='solo';play('ui_select');go('chapters');},local(){mode='local';play('ui_select');go('chapters');},online(){mode='online';lob=role?lob:'choose';play('ui_open');go('lobby');},
  socks(){play('ui_open');go('socks');},settings(){setFrom=scr==='pause'?'pause':'menu';play('ui_open');go('settings');},quit(){play('ui_back');sc?.led(t('quit_led'),0);later(()=>game?.exit?game.exit():window.close(),250);},
  prev:e=>cyc(+e.dataset.i,-1),color:e=>{selection[+e.dataset.i].renk=+e.dataset.r;picked();},nxt:e=>cyc(+e.dataset.i,1),cycle:e=>adjust(e,1),
  lastik(e){const id=e.dataset.l;if(!rep.tak(id)){play('get_wet');e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');return;}rep.gorundu(id);play('twang');sc?.lastik(rep.secili());if(scr==='socks')refresh();else{e.disabled=true;e.textContent=t('l_takili');focus(navs()[0],true);}},
  async host(){leave();sonKod='';role='host';lob='host';play('ui_select');go('lobby');const mine=Symbol();A.tok=mine;try{const c=await game.host();if(A.tok!==mine||lob!=='host')return;code=String(c);}catch(e){if(A.tok!==mine||lob!=='host')return;role=null;err=T.tr['e_'+e?.reason]?e.reason:'offline';play('ui_back');}if(scr==='lobby')go('lobby');},
  join(){leave();lob='join';play('ui_select');go('lobby');},
  async connect(){sonKod='';if(code.length<5){$('.kod input',S.lobby)?.focus();return;}const mine=Symbol();A.tok=mine;err='';lob='connecting';role='guest';play('ui_select');go('lobby');
   try{await game.join(code);if(A.tok!==mine||lob!=='connecting')return;partner=true;lob='guest';play('sock_happy');}catch(e){if(A.tok!==mine||lob!=='connecting')return;role=null;lob='join';err=T.tr['e_'+e?.reason]?e.reason:'offline';play('ui_back');}if(scr==='lobby')go('lobby');},
  copy(){navigator.clipboard?.writeText(code).then(()=>toast(t('copied')),()=>toast(code));play('ui_select');},topick(){play('ui_select');go('chapters');},
  chapter(e){const i=+e.dataset.c;if(role==='guest')return toast(t('hostpicks'));if(!open(i)){play('get_wet');const n=$('.info',S.chapters);n.classList.remove('shake');void n.offsetWidth;n.classList.add('shake');return;}play('ui_select');begin(BOLUMLER[i]);},
  resume(){play('ui_select');go('hud');game?.resume?.();},checkpoint(){play('ui_select');go('hud');game?.resume?.();game?.toCheckpoint?.();},restart(){play('ui_select');go('hud');game?.resume?.();game?.restart?.();},
  tomenu(){play('ui_back');inGame=false;sonKod='';leave();game?.quit?.();go('menu');},
  together(){mode='online';play('ui_select');begin(chap);},rejoin(){const k=sonKod;inGame=false;game?.quit?.();mode='online';code=k;A.connect();},
  next(){begin(BOLUMLER[BOLUMLER.indexOf(chap)+1]);},again(){begin(chap);},tochapters(){inGame=false;game?.quit?.();go('chapters');}
 };
 // ---- oyun içi
 let H={};
 function hudInit(){if(H.ok)return;S.hud.insertAdjacentHTML('afterbegin',`<div class="ip"><svg viewBox="0 0 340 42"><path d="M4 8Q170 24 336 8" fill="none" stroke="#fff1dc" stroke-width="3.500" stroke-linecap="round"/><path class="yol" d="M4 8Q170 24 336 8" fill="none" stroke="#f0452b" stroke-width="4.500" stroke-linecap="round" pathLength="100"/><g class="mn"><g transform="translate(-9 -14) scale(.76)">${PEG('#ffc233').replace(/<\/?svg[^>]*>/g,'')}</g></g></svg></div><div class="sure"></div><div class="ortak" role="status"></div><div class="yan"><p class="par"></p><p class="dg"></p></div>
  <div class="cift"><svg viewBox="0 0 250 100"><path class="ls" fill="none" stroke="#7d1809" stroke-linecap="round"/><path class="l" fill="none" stroke-linecap="round"/>${[0,1].map(i=>`<g class="c${i}"><clipPath id="ct-w${i}"><path d="${SOCK}"/></clipPath><path d="${SOCK}" class="gv" stroke="#fff1dc" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#ct-w${i})"><rect y="0" width="70" height="13" fill="#fff1dc"/><path class="w" fill="#2f9fc4" opacity=".88" stroke="#d6f6ff" stroke-width="3.5"/></g><g class="yuz"></g><g class="gr" transform="translate(11 -20) scale(.8)">${PEG('#ffc233').replace(/<\/?svg[^>]*>/g,'')}</g></g>`).join('')}<text class="n0" x="38" y="98"></text><text class="n1" x="212" y="98"></text></svg></div><div class="prompt"></div>`);
  const q=s=>$(s,S.hud);guide&&S.hud.append(...S.hud.querySelectorAll('.hedef,.yon,.kart'));H={ok:1,yol:q('.yol'),mn:q('.mn'),sure:q('.sure'),or:q('.ortak'),par:q('.par'),dg:q('.yan .dg'),l:q('.l'),ls:q('.ls'),c:[q('.c0'),q('.c1')],w:[q('.c0 .w'),q('.c1 .w')],g:[q('.c0 .gr'),q('.c1 .gr')],gv:[q('.c0 .gv'),q('.c1 .gv')],n:[q('.n0'),q('.n1')],p:q('.prompt'),ph:0,sc:[1,1],f:[0,1].map(i=>createFace(q(`.c${i} .yuz`),i))};}
 const KEY={tutun:['E','RT'],sapan:['F','LT'],topla:['Q','X'],kay:['W','L'],yayli:['Space','A'],atla:['Space','A'],bekle:['E','RT'],vazgec:['Space','A'],ortak:['E','RT'],birak:['Space','A']};
 const guide=createGuide({el:S.hud,t,toast:x=>toast(x),play,store:ls,K:PEG,sock:SOCK,colors:()=>selection.map(renkOf),device:()=>device,visible:()=>scr==='hud'});let sonIp=null;
 function hud(s={}){sonIp=s.prompt;if(!H.ok)hudInit();H.ph+=.08;const p=clamp(s.progress||0,0,1),X=4+332*p,Y=8+32*p*(1-p);H.yol.setAttribute('stroke-dasharray',`${p*100} 200`);H.mn.setAttribute('transform',`translate(${X} ${Y})`);
  const tm=fmt(s.time);rep.time(s.time||0);if(tm!==H.tm){H.sure.textContent=H.tm=tm;yan(s.time||0);}const k=clamp(s.tension||0,0,1);
  const j=k>.8?Math.sin(H.ph*22)*(k-.8)*14:0,d=`M52 44Q125 ${44+42*(1-Math.min(1,k*1.4))+j} 198 44`;H.l.setAttribute('d',d);H.ls.setAttribute('d',d);H.l.style.strokeWidth=9-k*5;H.ls.style.strokeWidth=12-k*5;H.l.style.stroke=k>.8?'#ffd23f':'#f0452b';
  [0,1].forEach(i=>{const pl=s.players?.[i]||{},act=s.active==null||mode!=='solo'||s.active===i;H.sc[i]+=((act?1:.8)-H.sc[i])*.2;const w=H.sc[i]*.98;H.c[i].setAttribute('transform',i?`translate(${236} 76) scale(${-w} ${w}) translate(0 -72)`:`translate(14 76) scale(${w}) translate(0 -72)`);H.c[i].style.opacity=act?1:.75;H.f[i](k,{grip:!!pl.grip,act});
   const y=74-74*clamp(pl.wet||0,0,1);H.w[i].setAttribute('d',`M0 ${y}q9 ${-4*Math.sin(H.ph)} 18 0t18 0 18 0 18 0V80H0z`);H.g[i].style.display=pl.grip?'':'none';const col=renkOf(selection[i]);if(col!==H['r'+i]){H['r'+i]=col;H.gv[i].setAttribute('fill',col);}
   const nm=pl.name||'';if(nm!==H['nm'+i])H.n[i].textContent=H['nm'+i]=nm;});
  const pr=s.prompt&&!guide.teaching?s.prompt+device+lang:'';if(pr!==H.pr){H.pr=pr;H.p.classList.toggle('on',!!pr);H.p.classList.toggle('duz',!!pr&&!KEY[s.prompt]);if(pr)H.p.innerHTML=!KEY[s.prompt]?esc(s.prompt):`<kbd>${KEY[s.prompt][device==='pad'?1:0]}</kbd>${t('prompt_'+s.prompt)}`;}}
 let OR={menu:false,weak:false};function ortak(o){OR={...OR,...o};if(!H.ok)hudInit();const k=OR.weak?'o_zayif':OR.menu?'o_menu':'';H.or.classList.toggle('on',!!k);if(k)H.or.textContent=t(k);}
 function yan(sn){const D=rep.dugme(chap),p=pars[chap],gec=sn>p,k=[chap,lang,gec,D.var,D.top].join();if(k===H.yk)return;H.par.innerHTML=p?`${PEG('#e23f28')} ${fmt(p)}`:'';H.par.classList.toggle('gec',gec);H.dg.innerHTML=D.top?`${DUGME()} ${D.var} / ${D.top}`:'';if(H.yk&&D.var>H.dv&&H.yk.startsWith(chap)){H.dg.classList.remove('hop');void H.dg.offsetWidth;H.dg.classList.add('hop');}H.yk=k;H.dv=D.var;}
 function toast(x,cls=''){for(const e of $('.toasts').children)if(e.textContent===String(x))e.remove();const n=document.createElement('div');n.className='toast '+cls;n.textContent=x;$('.toasts').append(n);later(()=>n.remove(),cls==='uzun'?5000:2700);while($('.toasts').children.length>3)$('.toasts').firstChild.remove();}
 let lp=0;function load(p){lp=clamp(p,0,1);const y=88-76*lp,su=$('.su',S.load);if(!su)return;let d=`M0 ${y}`;for(let x=0;x<100;x+=20)d+=`q5 -4 10 0t10 0`;su.setAttribute('d',d+'V100H0z');$('.kp',S.load).setAttribute('d',d);}
 const bitisDugme=()=>{const guest=role==='guest';return `<div class="acts">${guest?`<p style="font-size:1.4em;width:100%;text-align:center">${t('waithost')}</p><button class="btn" data-n data-a="tomenu">${t('tomenu')}</button>`:`${BOLUMLER[BOLUMLER.indexOf(chap)+1]?`<button class="btn pr" data-n data-a="next">${t('next')}</button>`:''}<button class="btn" data-n data-a="again">${t('again')}</button><button class="btn" data-n data-a="tochapters">${t('chapters')}</button><button class="btn" data-n data-a="tomenu">${t('tomenu')}</button>`}</div>`;};
 function finish({chapter,time,falls=0}){chap=chapter||chap;inGame=true;mus='';const i=BOLUMLER.indexOf(chap),wasOpen=open(Math.min(i+1,3)),pg=[true,time<=pars[chap],falls===0],old=prog.best[chap],nb=!old||time<old;
  if(nb)prog.best[chap]=time;prog.pegs[chap]=pg.map((v,k)=>v||!!prog.pegs[chap]?.[k]);if(!prog.done.includes(chap))prog.done.push(chap);ls.set('ilerleme',prog);
  const D=rep.dugme(chap),yl=rep.lastikler().filter(l=>l.yeni);yl.forEach(l=>rep.gorundu(l.id));const sl=rep.lastikler().filter(l=>!l.acik).sort((a,b)=>a.kalan-b.kalan)[0],kacan=D.liste?.find(d=>!d.var);
  const alt=[``,pg[1]?'':t('pg2_kac',Math.ceil(time-pars[chap])),pg[2]?'':t('pg3_kac',falls|0)];
  if(nb)rep.rekor(chap);const nx=BOLUMLER[i+1];if(nx&&!wasOpen)freshDry=nx;sel=nx?i+1:i;const guest=role==='guest';
  S.finish.innerHTML=`<div class="baslik"></div><div class="askı">${[t('pg1'),t('pg2',fmt(pars[chap])),t('pg3')].map((x,k)=>`<div class="${pg[k]?'tak':''}"><span class="${pg[k]?'':'peg0'}">${PEG(k===1?'#e23f28':'#ffc233')}</span>${x}${alt[k]?`<small>${alt[k]}</small>`:''}</div>`).join('')}</div>${D.top?`<div class="dgs"><div>${(D.liste||[]).map((d,k)=>`<span class="${d.var?'':'yok'} ${d.yeni?'yeni':''}">${DUGME(DRENK[k%3])}</span>`).join('')}</div><p>${t('t_dugme',D.var+' / '+D.top)}${kacan?`. ${t('d_ipucu',t('k_'+kacan.ad)==='k_'+kacan.ad?kacan.ad:t('k_'+kacan.ad))}`:''}</p></div>`:''}${yl.length?`<div class="odul"><i style="background-image:url(${ornek(yl[0].id)})"></i><b>${t('l_acildi',t('l_'+yl[0].id))}</b><button class="btn" data-n data-a="lastik" data-l="${yl[0].id}">${t('l_tak')}</button></div>`:sl?`<div class="odul az"><i style="background-image:url(${ornek(sl.id)})"></i><span>${t(sl.dugme?'l_kald':'l_kalm',sl.kalan).replace('{y}',t('l_'+sl.id))}</span></div>`:''}<div class="skor"><div><b>${fmt(time)}</b>${nb&&old?`<em>${t('newbest')} −${(old-time).toFixed(1).replace('.',t('ondalik'))} ${t('sn')}</em>`:old&&!nb?`${t('best')} ${fmt(old)}`:t('time')}</div><div><b>${falls|0}</b>${t('falls')}</div></div>${bitisDugme()}`;
  $('.baslik',S.finish).append(knit([nx?t('finish'):t('finish_all')],{s:9}));S.finish.querySelectorAll('.tak svg').forEach((s,k)=>{s.style.animationDelay=.5+k*.32+'s';later(()=>play('checkpoint'),500+k*320);});
  S.hud.classList.remove('on');play(nx?'chapter_win':'final_win');go('finish');focus($('.acts [data-n]',S.finish),true,true);}
 function pause(){if(scr!=='hud')return;play('ui_open');game?.pause?.();go('pause');}

 // ---- girdi
 const on=(o,e,f,c)=>{o.addEventListener(e,f,c);off.push(()=>o.removeEventListener(e,f,c));},off=[];
 on(window,'keydown',e=>{device='key';if(scr==='hud'){if(e.code==='Escape'){e.preventDefault();pause();}else if(e.code==='KeyH'&&!e.repeat&&guide.skip())play('ui_back');return;}
  if(scr==='load'||!scr)return;const typing=e.target.matches?.('.ct input');const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0]}[e.code];
  if(m&&!(typing&&(e.code.startsWith('Key')||m[0]))){e.preventDefault();step(...m);}
  else if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Space'&&!typing){e.preventDefault();if(!e.repeat)press(cur);}
  else if(e.code==='Escape'||e.code==='Backspace'&&!typing){e.preventDefault();if(!e.repeat)back();}
  else if(e.code==='Tab'){e.preventDefault();const L=navs();focus(L[(L.indexOf(cur)+(e.shiftKey?-1:1)+L.length)%L.length]);}
  else if(!typing)return;e.stopImmediatePropagation();},true);
 on(document,'pointerlockchange',()=>{if(!document.pointerLockElement&&scr==='hud')pause();});
 on(el,'pointermove',e=>{const r=el.getBoundingClientRect();sc?.pointer((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1);device='key';const n=e.target.closest?.('[data-n]');if(n&&!n.disabled&&n!==cur&&!drag)focus(n);if(drag)slide(e);});
 on(window,'resize',tamYaz);on(document,'fullscreenchange',tamYaz);
 let drag=null;const slide=e=>{const k=drag.dataset.adj,[a,b]=RG[k],r=$('.slider',drag).getBoundingClientRect();set[k]=+(a+(b-a)*clamp((e.clientX-r.left)/r.width,0,1)).toFixed(3);drawSlider(k);};
 on(el,'pointerdown',e=>{const o=e.target.closest?.('.slider')?.closest('[data-adj]');if(o){drag=o;focus(o,true);slide(e);el.setPointerCapture(e.pointerId);}});
 for(const n of['pointerup','pointercancel'])on(el,n,()=>{if(drag){drag=null;pushSettings();play('ui_select');}});
 on(el,'click',e=>{const n=e.target.closest?.('[data-n]');if(!n||n.disabled||n.matches('[role=slider]'))return;if(n.matches('label')){$('input',n).focus();return;}focus(n,true);if(n.dataset.adj){const s=e.target.closest('.pick svg');return adjust(n,s&&s===n.querySelector('.pick svg')?-1:1);}press(n);});
 let padT=0,padP=[];function pads(dt){const g=[...(navigator.getGamepads?.()||[])].find(Boolean);if(!g)return;const b=i=>!!g.buttons[i]?.pressed,edge=i=>b(i)&&!padP[i];const any=g.buttons.some(x=>x.pressed)||Math.hypot(g.axes[0],g.axes[1])>.5;if(any)device='pad';
  if(scr==='hud'){if(edge(9))pause();else if(edge(1)&&guide.skip())play('ui_back');}else if(scr!=='load'){const x=(b(15)||g.axes[0]>.5)-(b(14)||g.axes[0]<-.5),y=(b(13)||g.axes[1]>.5)-(b(12)||g.axes[1]<-.5);padT-=dt;if(!x&&!y)padT=0;else if(padT<=0){padT=padT===0?.38:.13;y?step(0,y):step(x,0);}if(edge(0))press(cur);if(edge(1)||scr==='pause'&&edge(9))back();}
  padP=g.buttons.map(x=>x.pressed);}

 // ---- döngü: yalnız HTML katmanı (lastik, oyun kolu)
 let raf=0,last=0;function tick(now){if(dead)return;raf=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000||0);last=now;overlay(dt);pads(dt);}
 function overlay(dt){guide.tick(dt);if(OYUN(scr)){if(cur||band.on){cur=null;band.target(null);}return;}if(scr==='chapters')layTowels();else if(cur)place();band.update(dt);}
 let logo=document.createElement('span'),W=0,HH=0;
 const ready=(async()=>{await Promise.all([document.fonts.load('800 20px "CT Dar"','AŞİ'),document.fonts.load('500 20px "CT Duz"','AŞİ'),document.fonts.load('700 20px "CT Duz"','AŞİ')]).catch(()=>{});if(dead)return;
  logo=knit(['ÇORABIN','TEKİ'],{s:10});sc=createScene(THREE,{createSock});sc.makeEnv(renderer);sc.setSocks(selection);sc.lastik(rep.secili());pushSettings();if(!scr||isMenu(scr)){const s=scr||'menu';go(s);sc.view({menu:'main'}[s]||s,null,true);}later(()=>$('.perde')?.remove(),650);$('.perde').style.opacity=0;})();
 function render(dt){if(!sc||!api.menuActive)return;const w=el.clientWidth,h=el.clientHeight;if(w!==W||h!==HH){W=w;HH=h;sc.size(w,h);}sc.update(Math.min(dt||0,.05),calm);
  const r=renderer,o=[r.toneMapping,r.toneMappingExposure,r.shadowMap.enabled,r.autoClear,r.getRenderTarget()];r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.shadowMap.enabled=true;r.autoClear=true;r.setRenderTarget(null);r.render(sc.scene,sc.cam);[r.toneMapping,r.toneMappingExposure,r.shadowMap.enabled,r.autoClear]=o;r.setRenderTarget(o[4]);}
 const api={menuActive:true,selection,ready,render,hud,guide(s){if(s&&(scr==='hud'||scr==='pause')){guide.frame(s,sonIp);rep.frame(s);}},
  runStart(o){ortak({menu:false,weak:false});chap=o?.chapter||chap;rep.start(o);H.yk='';},pickup(id){rep.pickup(id);H.tm='';},toast,finish,pause,
  loading(p){if(p<1){if(scr!=='load'){go('load');}load(p);}else{load(1);guide.reset();inGame=true;mus='';H.pr=null;go('hud');S.hud.classList.add('on');}},
  checkpoint(){if(rep.tur)rep.checkpoint();else toast(t('cp'));play('checkpoint');},
  partner(s,{oyunda=false,ayrildi=false}={}){partner=s==='joined';ortak({menu:false,weak:false});play(partner?'sock_happy':'ui_back');const oyun=['hud','pause','load','finish'].includes(scr)||scr==='settings'&&setFrom!=='menu';
   if(partner){toast(t('pin'));if(role==='host'&&(oyunda||scr==='finish'))mode='online';}
   else{const suren=oyun&&mode==='online',ev=role==='host';toast(t(ayrildi?ev?'pout':'pkapat':'pkop').replace(/\.?$/,'.')+(suren&&scr!=='finish'?' '+t('psende'):''),'uzun');
    if(suren){mode='solo';if(!ev){const k=code;leave();sonKod=ayrildi?'':k;}}}
   if(scr==='pause')refresh();else if(scr==='finish'){$('.acts',S.finish).outerHTML=bitisDugme();cur=null;focus($('.acts [data-n]',S.finish),true,true);}
   else if(scr==='lobby'){if(!partner&&role==='guest'){leave();lob='choose';}go('lobby');}else if(!partner&&scr==='chapters'&&mode==='online'){go('lobby');}},
  partnerState(o){ortak(o);},
  show(s){inGame=false;if(s==='lobby'){mode='online';go(role?'lobby':'menu');}else go('menu');},
  get screen(){return scr;},
  dispose(){dead=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);off.forEach(f=>f());sc?.dispose();el.remove();style.remove();},
  _test:{overlay,go,press,step,rehber:guide,rep,prog,get sc(){return sc;},get cur(){return cur;}}};
 raf=requestAnimationFrame(tick);return api;
}
