// Menünün tek başına denendiği sayfa: oyun yerine kısa bir gösteri oynar, oda bağlantısı taklittir.
import * as THREE from 'three';
import {createSock,KARAKTERLER} from './corap.js';
import {createUI} from './dist/arayuz.js';
const r=new THREE.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:true});
const size=()=>{r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.setSize(innerWidth,innerHeight);};size();addEventListener('resize',size);
const w=ms=>new Promise(f=>setTimeout(f,ms));let run=null,ui;
async function start(o){const me=run={t:0,p:false,c:o.chapter};for(let i=0;i<=10;i++){if(run!==me)return;ui.loading(i/10*.99);await w(110);}if(run!==me)return;ui.loading(1);me.go=true;ui.toast('Oyun burada başlayacak, şimdilik gösteri');}
const game={canQuit:false,start,pause(){if(run)run.p=true;},resume(){if(run)run.p=false;},restart(){if(run)run.t=0;},toCheckpoint(){},quit(){run=null;},leave(){},settings(){},
 async host(){await w(700);setTimeout(()=>ui.screen==='lobby'&&ui.partner('joined'),4000);return 'KM7RT';},async join(c){await w(900);if(c!=='KM7RT')throw{reason:'notfound'};}};
ui=createUI(THREE,{root:document.body,renderer:r,game,createSock,KARAKTERLER});
let l=performance.now();(function f(n){requestAnimationFrame(f);const dt=Math.min(.05,(n-l)/1000);l=n;document.querySelector('canvas').style.filter=ui.menuActive?'':'blur(14px) brightness(.75)';ui.render(dt);
 if(run?.go&&!run.p){const g=run;const o=g.t;g.t+=dt;const t=g.t;if(o<4&&t>=4)ui.checkpoint();ui.hud({time:t*20,players:[{wet:Math.max(0,.9-t*.1),grip:t%4<2},{wet:.5+.5*Math.sin(t),grip:t%4>=2}],active:t%4<2?1:0,tension:(t%2)/2,progress:t/10,prompt:['tutun','sapan','topla'][(t/2|0)%3]});if(t>10){run=null;ui.finish({chapter:g.c,time:200,falls:2});}}})(l);
