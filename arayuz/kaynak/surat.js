// Alttaki çorapların yüzü. Lastik gerildikçe rahat → ıkınan → panik arasında kesintisiz değişir.
// k: 0..1 gerginlik (oyunun hud({tension}) değeri). Tutunan çorap dişini sıkar, öbürü ağzını açıp bağırır.
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), seg=(t,a,b)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t);};
const INK='#1b1420',KR='#fff1dc';
//        göz boyu, bebek, kaş y, kaş eğimi (+ kızgın, - ürkek), ağız yarı en, üst, alt, açıklık
const RAHAT ={ry:4.4,rx:5.6,b:2.9,ky:16.8,ke:-.6,w:5.5,u:4.6,a:4.6},
      IKIN  ={ry:4.6,rx:6.2,b:2.5,ky:20.2,ke:3.2,w:8.8,u:-8,a:8},
      PANIK ={ry:7.6,rx:6.9,b:1.7,ky:13.6,ke:-3.4,w:6.6,u:-7,a:11},
      SIKI  ={ry:5.8,rx:6.6,b:1.9,ky:17.4,ke:3.6,w:9.8,u:-11,a:12};
const mix=(p,q,t)=>{const o={};for(const k in p)o[k]=lerp(p[k],q[k],t);return o;};
export function createFace(g,i){
 const X=[16.6,30.4],MY=41.5;
 g.innerHTML=`${[0,1].map(n=>`<ellipse class="g" fill="#fff" stroke="${INK}" stroke-width="1.2" cx="${X[n]}" cy="27"/><circle class="b" fill="${INK}"/>`).join('')}<path class="kk" fill="none" stroke="${KR}" stroke-width="5.4" stroke-linecap="round"/><path class="k" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path class="ak" fill="${KR}" stroke="${KR}" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path class="a" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path class="di" fill="none" stroke="${INK}" stroke-width="1.3"/><path class="dl" fill="#f2694f"/>${[0,1].map(()=>'<path class="t" d="M0-5Q4.600 1.200 0 4 -4.600 1.200 0-5z" fill="#bff0ff" stroke="#2f7f9c" stroke-width="1"/>').join('')}`;
 const all=q=>[...g.querySelectorAll(q)],[G,B,T]=[all('.g'),all('.b'),all('.t')],q=s=>g.querySelector(s),kk=q('.kk'),ka=q('.k'),ak=q('.ak'),ag=q('.a'),di=q('.di'),dl=q('.dl');
 let k=0,s=0,son=0,kirp=1+i*1.3;
 return(hedef,{grip=false}={})=>{
  const now=performance.now()/1000,dt=clamp(now-son,0,.05);son=now;
  k+=(hedef-k)*(1-Math.exp(-dt*(hedef>k?14:5)));s+=((grip?1:0)-s)*(1-Math.exp(-dt*8));
  const p1=seg(k,.12,.5),p2=seg(k,.55,.95);
  const f=mix(mix(RAHAT,IKIN,p1),mix(PANIK,SIKI,s),p2);
  kirp-=dt;if(kirp<-.13)kirp=2+Math.random()*3;const goz=kirp<0&&p2<.3?.12:1;
  const tr=p1*.35+p2*1.1,jx=Math.sin(now*47+i)*tr,jy=Math.cos(now*61+i*2)*tr*.7;
  g.setAttribute('transform',`translate(${jx.toFixed(2)} ${jy.toFixed(2)})`);
  G.forEach((e,n)=>{e.setAttribute('rx',f.rx);e.setAttribute('ry',Math.max(.6,f.ry*goz));B[n].setAttribute('cx',X[n]+lerp(1.5,2.3,p1)*(1-p2*.55));B[n].setAttribute('cy',27+lerp(.8,0,p1));B[n].setAttribute('r',Math.min(f.b,f.ry*goz));});
  const [l,r]=X,d=`M${l-5} ${f.ky-f.ke/2}L${l+4.5} ${f.ky+f.ke/2}M${r-4.5} ${f.ky+f.ke/2}L${r+5} ${f.ky-f.ke/2}`;kk.setAttribute('d',d);ka.setAttribute('d',d);
  const c=23.5,x0=c-f.w,x1=c+f.w,y=MY-lerp(1.5,0,p1),m=`M${x0} ${y}Q${c} ${y+f.u} ${x1} ${y}Q${c} ${y+f.a} ${x0} ${y}Z`;ak.setAttribute('d',m);ag.setAttribute('d',m);
  const dis=p1*(1-p2*(1-s)); // diş görünürlüğü
  ag.setAttribute('fill',dis>.5?'#fff':'#5a1220');
  let z=`M${x0+1} ${y}H${x1-1}`;for(let n=-2;n<=2;n++)z+=`M${c+n*f.w*.34} ${y-2.6}v5.2`;di.setAttribute('d',z);di.style.opacity=dis>.5?1:0;
  const dil=p2*(1-s);dl.style.opacity=dil>.6?1:0;dl.setAttribute('d',`M${c-3.6} ${y+f.a*.42}Q${c} ${y+f.a*.12} ${c+3.6} ${y+f.a*.42}Q${c} ${y+f.a*.56} ${c-3.6} ${y+f.a*.42}Z`);
  T.forEach((e,n)=>{const u=(now*1.5+n*.5)%1,o=seg(k,.6,.85)*Math.sin(u*Math.PI);e.style.opacity=o;e.setAttribute('transform',`translate(${n?41+u*6:3-u*6} ${17-Math.sin(u*2.4)*8+u*9})`);});
 };
}
