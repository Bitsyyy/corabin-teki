// Havluların üstündeki bölüm resimleri (900x1160). Baskı gibi düz renk, dokusu dokumadan gelir.
const W=900,H=1160;
const P={petrol:'#0f4a55',deep:'#0a333c',red:'#e23f28',mus:'#ffc233',cream:'#fff1dc',pink:'#ff9fb0',sky:'#8fd3e0',blue:'#2f7fc4',dust:'#b9a6c9',wood:'#b5653a'};
export function sockPath(c,x,y,s,rot,flip){c.save();c.translate(x,y);c.rotate(rot||0);c.scale(flip?-s:s,s);c.beginPath();
  c.moveTo(-20,-60);c.lineTo(20,-60);c.lineTo(20,8);c.bezierCurveTo(24,20,52,18,56,38);c.bezierCurveTo(58,58,40,62,20,60);c.bezierCurveTo(-4,58,-20,48,-21,24);c.closePath();c.restore();}
export function sock(c,x,y,s,rot,flip,col,cuff){
  sockPath(c,x,y,s,rot,flip);c.fillStyle=col;c.fill();
  c.save();c.clip();c.translate(x,y);c.rotate(rot||0);c.scale(flip?-s:s,s);c.fillStyle=cuff;c.fillRect(-30,-62,60,16);c.fillRect(-30,-38,60,6);
  c.beginPath();c.ellipse(56,42,17,26,0,0,7);c.fill();c.restore();
  c.save();c.translate(x,y);c.rotate(rot||0);c.scale(flip?-s:s,s);c.fillStyle='#fff';for(const ex of[2,17]){c.beginPath();c.arc(ex,-14,7.5,0,7);c.fill();}c.fillStyle='#1b1420';for(const ex of[4.5,19.5]){c.beginPath();c.arc(ex,-14,3.8,0,7);c.fill();}
  c.strokeStyle='#1b1420';c.lineWidth=2.6;c.lineCap='round';c.beginPath();c.arc(11,-3,5.5,.2,2.9);c.stroke();c.restore();}
function band(c,x1,y1,x2,y2,sag,w=11){c.strokeStyle=P.red;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2,(y1+y2)/2+sag,x2,y2);c.stroke();}
const art=[
c=>{ // çamaşır odası
  c.fillStyle=P.mus;c.fillRect(0,0,W,H);
  c.fillStyle='#f6b01f';for(let i=0;i<12;i++){c.save();c.translate(450,650);c.rotate(i*Math.PI/6);c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1200);c.lineTo(90,-1200);c.fill();c.restore();}
  const cir=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(450,650,r,0,7);c.fill();};
  cir(372,P.petrol);cir(338,P.cream);cir(280,P.deep);
  c.save();c.beginPath();c.arc(450,650,280,0,7);c.clip();
  c.fillStyle='#174f5c';for(let a=0;a<6;a++)for(let r=60;r<280;r+=44)for(let k=0;k<r/7;k++){const t=k/(r/7)*6.283+a;c.beginPath();c.arc(450+Math.cos(t)*r,650+Math.sin(t)*r,5,0,7);c.fill();}
  c.fillStyle=P.sky;c.beginPath();c.moveTo(100,760);for(let x=100;x<=800;x+=10)c.lineTo(x,760+Math.sin(x/48)*20);c.lineTo(800,1000);c.lineTo(100,1000);c.fill();
  c.fillStyle=P.cream;for(const [x,y,r] of[[250,770,38],[310,790,26],[610,775,44],[670,760,28],[560,795,22],[350,770,17]]){c.beginPath();c.arc(x,y,r,0,7);c.fill();}
  c.restore();
  band(c,395,690,640,320,40);sock(c,370,730,2.3,-.25,true,P.pink,P.cream);sock(c,660,300,2.5,.5,false,P.blue,P.cream);
},
c=>{ // çamaşır ipi
  c.fillStyle=P.sky;c.fillRect(0,0,W,H);c.fillStyle='#fff6e6';for(const [x,y,r] of[[180,300,70],[260,280,95],[350,310,65],[640,520,60],[720,500,85],[800,530,55]]){c.beginPath();c.arc(x,y,r,0,7);c.fill();}
  c.fillStyle='#e8744f';c.fillRect(0,960,W,200);c.fillStyle='#cf5836';for(let r=0;r<5;r++)for(let i=-1;i<12;i++){c.beginPath();c.arc(i*84+(r%2)*42,960+r*44,42,0,Math.PI);c.fill();}
  const rope=(y1,y2,s)=>{c.strokeStyle=P.petrol;c.lineWidth=9;c.beginPath();c.moveTo(-10,y1);c.quadraticCurveTo(450,(y1+y2)/2+s,910,y2);c.stroke();};
  rope(220,160,90);rope(620,700,110);
  const cloth=(x,y,w,h,f,g)=>{c.fillStyle=f;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y+8);c.bezierCurveTo(x+w+50,y+h*.4,x+w+10,y+h*.7,x+w+70,y+h);c.quadraticCurveTo(x+w*.5+40,y+h+40,x+60,y+h);c.bezierCurveTo(x+10,y+h*.7,x+44,y+h*.4,x,y);c.fill();c.strokeStyle=g;c.lineWidth=20;c.beginPath();c.moveTo(x+36,y+h*.8);c.quadraticCurveTo(x+w*.5+30,y+h*.86,x+w+44,y+h*.8);c.stroke();for(const px of[x+20,x+w-20]){c.fillStyle=P.mus;c.fillRect(px-9,y-30,18,62);}};
  cloth(60,245,210,250,P.cream,P.red);cloth(120,665,190,220,P.pink,P.cream);cloth(420,685,220,240,P.mus,P.petrol);
  band(c,770,250,520,480,-60);sock(c,760,270,2.2,.1,true,P.pink,P.cream);sock(c,500,500,2.5,-.9,false,P.blue,P.cream);
},
c=>{ // yatak altı
  c.fillStyle='#3a2a55';c.fillRect(0,0,W,H);
  c.fillStyle='#e9a35f';c.beginPath();c.moveTo(900,470);c.lineTo(900,930);c.lineTo(0,1160);c.lineTo(0,1080);c.closePath();c.fill();
  c.fillStyle='#59407a';c.fillRect(0,900,W,260);c.fillStyle='rgba(255,190,110,.55)';c.beginPath();c.moveTo(900,850);c.lineTo(900,1060);c.lineTo(150,1160);c.lineTo(0,1160);c.lineTo(0,1100);c.closePath();c.fill();
  c.fillStyle=P.wood;c.fillRect(0,150,W,90);c.fillStyle='#8d4a29';c.fillRect(0,240,W,24);
  c.fillStyle=P.red;c.beginPath();c.moveTo(0,0);c.lineTo(900,0);c.lineTo(900,150);for(let x=900;x>=0;x-=100)c.quadraticCurveTo(x-50,x%200?300:230,x-100,160);c.fill();
  c.fillStyle=P.wood;c.fillRect(70,240,90,760);c.fillRect(770,240,70,680);
  c.strokeStyle='#9d8ab8';c.lineWidth=10;for(let i=0;i<4;i++){c.beginPath();const x=230+i*150;for(let k=0;k<=8;k++)c.lineTo(x+(k%2?34:-34),264+k*20);c.stroke();}
  const dust=(x,y,r)=>{c.fillStyle=P.dust;for(let i=0;i<18;i++){const a=i/18*6.283;c.beginPath();c.ellipse(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,r*.36,r*.2,a,0,7);c.fill();}c.beginPath();c.arc(x,y,r*.88,0,7);c.fill();c.fillStyle='#2b1f3d';c.beginPath();c.arc(x-r*.3,y-r*.1,r*.13,0,7);c.arc(x+r*.3,y-r*.1,r*.13,0,7);c.fill();};
  dust(300,1000,92);dust(660,1040,64);dust(420,590,46);
  band(c,250,520,560,800,70);sock(c,250,520,2.2,.2,false,P.pink,P.cream);sock(c,580,830,2.4,-.1,true,P.blue,P.cream);
},
c=>{ // çekmece
  c.fillStyle=P.deep;c.fillRect(0,0,W,H);c.fillStyle='#ffc45a';c.beginPath();c.arc(700,190,310,0,7);c.globalAlpha=.25;c.fill();c.beginPath();c.arc(700,190,190,0,7);c.fill();c.globalAlpha=1;
  c.fillStyle='#ffd98a';c.beginPath();c.moveTo(610,110);c.lineTo(790,110);c.lineTo(850,270);c.lineTo(550,270);c.fill();c.fillStyle=P.wood;c.fillRect(685,270,30,120);
  c.fillStyle='#9c4f2c';c.fillRect(60,390,780,770);c.fillStyle='#7d3c20';c.fillRect(60,390,780,26);c.fillStyle='#3a1b12';c.fillRect(110,450,680,190);
  const cols=[P.red,P.mus,P.sky,P.pink,P.cream,'#6fb58a',P.blue];
  for(let i=0;i<7;i++){c.fillStyle=cols[i];c.beginPath();c.arc(168+i*94,625,62,Math.PI,0);c.fill();c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=7;for(const r of[20,40]){c.beginPath();c.arc(168+i*94,625,r,Math.PI,0);c.stroke();}}
  c.fillStyle='#c97843';c.fillRect(40,620,820,210);c.fillStyle='#e29357';c.fillRect(40,620,820,20);
  c.fillStyle='#b5653a';c.fillRect(110,880,680,210);
  c.fillStyle=P.mus;for(const y of[725,985]){c.beginPath();c.arc(450,y,34,0,7);c.fill();}
  band(c,330,360,560,330,130);sock(c,310,350,2.3,.25,false,P.pink,P.cream);sock(c,585,320,2.4,-.2,true,P.blue,P.cream);
}];
export function towel(i){
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');art[i](c);
  // havlu kenarı
  c.fillStyle=P.cream;c.fillRect(0,0,W,54);c.fillRect(0,H-104,W,104);c.fillRect(0,0,26,H);c.fillRect(W-26,0,26,H);
  c.fillStyle=[P.red,P.petrol,P.mus,P.red][i];c.fillRect(0,H-74,W,12);c.fillRect(0,H-50,W,24);
  // havlu ilmeği
  const n=document.createElement('canvas');n.width=n.height=90;const g=n.getContext('2d');let r=3;const R=()=>(r=(r*16807)%2147483647)/2147483647;
  for(let y=0;y<90;y+=5)for(let x=0;x<90;x+=5){g.fillStyle=R()>.5?`rgba(255,255,255,${.05+R()*.13})`:`rgba(30,10,30,${.05+R()*.13})`;g.beginPath();g.ellipse(x+2.5,y+2.5,2.4,1.7,R()*3,0,7);g.fill();}
  c.fillStyle=c.createPattern(n,'repeat');c.fillRect(0,0,W,H);return cv;
}
