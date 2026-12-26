// Örgü yazı: her nokta bir ilmek. 5x7 harfler, üstte ve altta ikişer satır işaret payı.
const G = {A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',C:'01111100001000010000100001000001111',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',F:'11111100001000011110100001000010000',G:'01111100001000010011100011000101111',H:'10001100011000111111100011000110001',I:'111010010010010010111',J:'00111000100001000010000101001001100',K:'10001100101010011000101001001010001',L:'10000100001000010000100001000011111',M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',P:'11110100011000111110100001000010000',Q:'01110100011000110001101011001001101',R:'11110100011000111110101001001010001',S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',V:'10001100011000110001100010101000100',W:'10001100011000110101101011101110001',X:'10001100010101000100010101000110001',Y:'10001100010101000100001000010000100',Z:'11111000010001000100010001000011111'};
const BASE = {'Ç':['C','ced'],'Ş':['S','ced'],'İ':['I','dot'],'Ğ':['G','bar'],'Ü':['U','um'],'Ö':['O','um'],'Ä':['A','um']};
function glyph(ch){
  let mark=null, b=ch; if(BASE[ch]) [b,mark]=BASE[ch];
  const s=G[b]; if(!s) return {w:3,px:[]};
  const w=s.length/7, px=[];
  for(let i=0;i<s.length;i++) if(s[i]==='1') px.push([i%w,2+(i/w|0)]);
  const c=(w-1)/2;
  if(mark==='dot') px.push([c,0]);
  if(mark==='um') px.push([c-1,0],[c+1,0]);
  if(mark==='bar') px.push([c-1,0],[c,0],[c+1,0]);
  if(mark==='ced') px.push([c,9],[c-1,10],[c,10]);
  return {w,px};
}
export function measure(t){let x=0;for(const ch of t)x+=glyph(ch).w+1;return x-1;}
function shade(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,Math.round(v*k)));return `rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`;}
function stitch(c,x,y,s,h,col,j){
  const dark=shade(col,.62*j), mid=shade(col,j), hi=shade(col,1.14*j);
  for(const d of [-1,1]){
    c.save(); c.translate(x+s/2+d*s*.235,y+h*.55); c.rotate(d*-.44);
    c.fillStyle=dark; c.beginPath(); c.ellipse(0,h*.07,s*.285,h*.74,0,0,7); c.fill();
    c.fillStyle=mid; c.beginPath(); c.ellipse(0,0,s*.235,h*.66,0,0,7); c.fill();
    c.strokeStyle=hi; c.lineWidth=s*.07; c.beginPath(); c.moveTo(-s*.06,-h*.4); c.lineTo(-s*.06,h*.34); c.stroke();
    c.restore();
  }
}
// lines: metin satırları; dbl: her nokta 2x2 ilmek
export function knit(lines,o={}){
  const {s=8,dbl=2,bg='#d8371f',fg='#fff1dc',alt='#ffc233',alt2='#0f4a55',cuff=true,pad=4}=o;
  const h=s*.82, tw=Math.max(...lines.map(measure))*dbl;
  const cols=tw+pad*2, lh=11*dbl;
  const top=cuff?11:3, bot=cuff?11:3;
  const rows=top+lines.length*lh+(lines.length-1)*0+bot;
  const grid=new Array(rows*cols).fill(bg);
  const set=(x,y,c)=>{if(x>=0&&y>=0&&x<cols&&y<rows)grid[y*cols+x]=c;};
  if(cuff){ // motif: zikzak ve kareler
    for(let x=0;x<cols;x++){
      for(const y0 of [7,rows-8]){
        const z=Math.abs((x%8)-4); set(x,y0+(z>>1),alt); if(z===4)set(x,y0-1,alt); if(z===0)set(x,y0+3,alt);
      }
      if(x%4<2){set(x,rows-3,alt2);set(x,rows-2,alt2);}
    }
  }
  lines.forEach((t,i)=>{
    let x=pad+Math.floor((tw-measure(t)*dbl)*(o.align==='left'?0:.5)); const y=top+i*lh;
    for(const ch of t){const g=glyph(ch);
      for(const [px,py] of g.px) for(let a=0;a<dbl;a++)for(let b=0;b<dbl;b++) set(Math.round(x+px*dbl)+a,y+py*dbl+b,fg);
      x+=(g.w+1)*dbl;}
  });
  const m=s*1.5, cv=document.createElement('canvas'); cv.width=Math.ceil(cols*s+m*2); cv.height=Math.ceil(rows*h+m*2+h);
  const c=cv.getContext('2d'); let r=7; const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
  const wob=y=>Math.sin(y*.21)*s*.22;
  // lastikli koncun kaburgaları
  for(let y=rows-1;y>=0;y--) for(let x=0;x<cols;x++){
    let j=.94+rnd()*.1; if(cuff&&y<5) j*=(x%4<2)?1.06:.7;
    stitch(c,m+x*s+wob(y)*(x/cols-.5)*2,m+y*h+Math.sin(x*.16)*h*.25,s,h,grid[y*cols+x],j);
  }
  cv.setAttribute('role','img'); cv.setAttribute('aria-label',lines.join(' '));
  return cv;
}
