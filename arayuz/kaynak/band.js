// Seçim işareti: butondan butona gerilip oturan kırmızı lastik.
export class Band{
  constructor(svg){this.svg=svg;const p=()=>svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg','path'));
    this.sh=p();this.a=p();this.b=p();
    this.sh.setAttribute('class','band-sh');this.a.setAttribute('class','band-a');this.b.setAttribute('class','band-b');
    this.e=[0,0,0,0].map(()=>({x:0,v:0}));this.t=null;this.on=false;this.punch=0;this.calm=false;}
  target(r,jump){ if(!r){this.on=false;this.svg.style.opacity=0;return;}
    const n=[r.left,r.top,r.right,r.bottom];
    if(!this.on||jump||this.calm){this.e.forEach((s,i)=>{s.x=n[i];s.v=0;});}
    this.on=true;this.svg.style.opacity=1;this.t=n;}
  snap(){this.punch=1;const [l,t,r,b]=this.e;l.v-=420;r.v+=420;t.v-=260;b.v+=260;}
  update(dt){ if(!this.on)return; dt=Math.min(dt,.033);
    const mx=(this.t[0]+this.t[2]-this.e[0].x-this.e[2].x), my=(this.t[1]+this.t[3]-this.e[1].x-this.e[3].x);
    const lead=[mx<0,my<0,mx>0,my>0];
    for(let k=0;k<2;k++)this.e.forEach((s,i)=>{const w=lead[i]?620:250,d=lead[i]?30:19;const f=(this.t[i]-s.x)*w-s.v*d;s.v+=f*dt/2;s.x+=s.v*dt/2;});
    const [l,t,r,b]=this.e.map(s=>s.x),v=this.e.map(s=>Math.max(-26,Math.min(26,s.v*.022)));
    const w=r-l,h=b-t,q=Math.max(4,Math.min(h/2,w/2,26));
    // kenar ortaları hızla ters yöne bel verir
    const d=`M${l+q},${t}Q${l+w/2},${t-v[1]} ${r-q},${t}Q${r},${t} ${r},${t+q}Q${r-v[2]},${t+h/2} ${r},${b-q}Q${r},${b} ${r-q},${b}Q${l+w/2},${b-v[3]} ${l+q},${b}Q${l},${b} ${l},${b-q}Q${l-v[0]},${t+h/2} ${l},${t+q}Q${l},${t} ${l+q},${t}Z`;
    const stretch=Math.max(0,((w+h)/((this.t[2]-this.t[0])+(this.t[3]-this.t[1])||1))-1);
    const lw=Math.max(3,6.5-stretch*3);
    this.sh.setAttribute('d',d);this.a.setAttribute('d',d);this.b.setAttribute('d',d);
    this.a.style.strokeWidth=lw;this.b.style.strokeWidth=lw*.28;this.sh.style.strokeWidth=lw;}
}
