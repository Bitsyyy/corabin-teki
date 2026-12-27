// src/style.css
var style_default = `.ct{position:absolute;inset:0;overflow:hidden;font:500 max(11px,min(1vw,1.7778vh))/1.4 "CT Duz",sans-serif;color:#fff1dc;user-select:none;pointer-events:none;--red:#e23f28;--mus:#ffc233;--petrol:#0b3a45;--ink:#22303a;--cream:#fff1dc;z-index:10}
.ct *{box-sizing:border-box;margin:0}
.ct button,.ct input,.ct select{font:inherit;color:inherit;background:none;border:0;padding:0;outline:0;letter-spacing:inherit}
.ct .scr{position:absolute;inset:0;pointer-events:auto;opacity:0;transition:opacity .28s;visibility:hidden}
.ct .scr.on{opacity:1;visibility:visible}
.ct[data-ekran=hud] .band,.ct[data-ekran=load] .band{display:none}
.ct .band{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:9;overflow:visible;transition:opacity .15s}
.ct .band path{fill:none;stroke-linejoin:round}.ct .band-a{stroke:#f0452b}.ct .band-b{stroke:#ff9c84;transform:translate(-.5px,-1.2px)}.ct .band-sh{stroke:rgba(5,20,26,.38);transform:translate(2px,4px)}
.ct .dar{font-family:"CT Dar",sans-serif;font-weight:800;line-height:1}
.ct .knob,.ct button{cursor:pointer}
/* ana menü */
.ct .menu:before{content:"";position:absolute;inset:0 38% 0 0;background:linear-gradient(90deg,rgba(6,34,41,.78),rgba(6,34,41,.55) 55%,transparent)}
.ct .menu .col{position:absolute;left:6em;top:3.4em;bottom:3em;width:36em;display:flex;flex-direction:column;justify-content:space-between}
.ct .logo{font-size:1em}.ct .logo canvas{display:block;width:32em;margin-left:-1.6em;transform:rotate(-2.2deg);transform-origin:20% 0;filter:drop-shadow(0 .5em .6em rgba(3,18,24,.5))}
.ct .list{display:flex;flex-direction:column;align-items:flex-start;gap:.1em;margin-left:-1.1em}
.ct .list button{font:800 3.05em/1 "CT Dar",sans-serif;padding:.17em .42em .2em;border-radius:.4em;transition:transform .16s,color .16s;transform-origin:0 50%;text-align:left}
.ct .list button.cur{color:var(--mus);transform:translateX(.18em)}
.ct .desc{font-size:1.35em;min-height:1.5em;color:#cfe6e6}
/* geri ve ipucu */
.ct .geri{position:absolute;left:1.2em;top:.8em;z-index:2;font:800 1.9em/1 "CT Dar",sans-serif;padding:.4em .8em .45em .6em;border-radius:.6em;display:flex;gap:.45em;align-items:center;background:rgba(6,34,41,.62)}
.ct .geri svg{width:.9em}
.ct .hint{position:absolute;right:2em;bottom:1.6em;padding:.6em 1em .7em;border-radius:.8em;background:rgba(6,34,41,.72);display:flex;gap:1.6em;font-size:1.1em;color:#d9ebe9;pointer-events:none}
.ct .hint span,.ct .row{display:flex;align-items:center;gap:.5em}
.ct kbd{font:800 1.1em/1 "CT Dar",sans-serif;min-width:1.7em;padding:.28em .45em .32em;text-align:center;border-radius:.35em;background:var(--cream);color:var(--ink);box-shadow:0 .18em 0 #c9b38f;white-space:nowrap;display:inline-block}
/* bakım etiketi */
.ct .label{color:var(--ink);background:repeating-linear-gradient(0deg,rgba(40,60,70,.045) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(40,60,70,.03) 0 1px,transparent 1px 4px),linear-gradient(100deg,#f4f2ec,#fff 42%,#eeebe3);border-radius:.25em;position:absolute;padding:3.6em 3em 2.4em;box-shadow:0 1.2em 2.4em rgba(3,18,24,.45),0 .15em .3em rgba(3,18,24,.4)}
.ct .label:before{content:"";position:absolute;left:0;right:0;top:0;height:2em;background:linear-gradient(rgba(34,48,58,.16),rgba(34,48,58,.02) 70%,rgba(34,48,58,.14));border-radius:.25em .25em 0 0}
.ct .label:after{content:"";position:absolute;left:1.1em;right:1.1em;top:.95em;border-top:.2em dashed var(--red)}
.ct .label h2{font:800 3em/1 "CT Dar",sans-serif;margin-bottom:.4em}
.ct .settings .label{left:50%;top:50%;width:66em;transform:translate(-50%,-50%);display:grid;grid-template-columns:34em 1fr;column-gap:3.4em;max-height:92%}
.ct .settings h2{grid-column:1/-1}
.ct .settings h3{font:800 1.7em/1 "CT Dar",sans-serif;margin:.45em 0 .5em}
.ct .opt{display:grid;grid-template-columns:2.6em 10.5em 1fr;align-items:center;gap:.8em;width:100%;padding:.42em .7em;margin-left:-.7em;border-radius:.7em;text-align:left;cursor:pointer}
.ct .opt svg{width:2.5em;height:2.5em;stroke:var(--ink);fill:none;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;display:block}
.ct .opt b{font-weight:700;font-size:1.15em}
.ct .slider{height:1.9em;position:relative;touch-action:none}
.ct .slider i{position:absolute;left:0;right:0;top:.82em;height:.28em;border-radius:1em;background:#c9cfd0}
.ct .slider u{position:absolute;left:0;top:.72em;height:.48em;border-radius:1em;background:var(--red)}
.ct .slider s{position:absolute;top:.1em;width:.85em;height:1.75em;margin-left:-.42em;border-radius:.2em;background:linear-gradient(90deg,#e6a51c,#ffd05c 45%,#e6a51c);box-shadow:0 .15em .3em rgba(20,30,40,.4)}
.ct .slider s:after{content:"";position:absolute;left:-.05em;right:-.05em;top:.55em;height:.18em;background:#9aa4a8}
.ct .pick{display:flex;align-items:center;justify-content:space-between;font:800 1.45em/1 "CT Dar",sans-serif}
.ct .pick svg{width:.8em;height:.9em;fill:var(--ink);stroke:none}
.ct table{border-collapse:collapse;width:100%}.ct td,.ct th{padding:.3em .4em .3em 0;text-align:left;font-size:1.05em;font-weight:500;border-bottom:1px solid rgba(34,48,58,.14);white-space:nowrap}.ct th{font-weight:700}
.ct td kbd{background:var(--ink);color:#fff;box-shadow:none;font-size:1em;padding:.2em .4em .24em}
.ct .emek{margin-top:1.6em;font-size:1em;line-height:1.5;color:#4b5b63}
/* oda */
.ct .lobby .label{left:7em;top:50%;width:41em;transform:translateY(-50%) rotate(-.6deg);min-height:28em;display:flex;flex-direction:column}
.ct .big{display:block;text-align:left;padding:.9em 1.2em 1em;margin:.2em 0 .2em -1.2em;border-radius:1em;width:calc(100% + 2.4em)}
.ct .big b{display:block;font:800 2.5em/1.05 "CT Dar",sans-serif}.ct .big span{font-size:1.2em;color:#4b5b63}
.ct .kod{display:flex;gap:.8em;margin:1em 0 1.3em;width:max-content;max-width:100%;padding:.55em;margin-left:-.55em;border-radius:1em;position:relative}
.ct .kod div{width:1.24em;height:1.5em;font:900 4.5em/1.5 "CT Dar",sans-serif;text-align:center;color:var(--red);background:#fffdf6;border-radius:.12em;outline:.035em dashed #b9b2a2;outline-offset:-.09em;box-shadow:0 .03em .08em rgba(20,30,40,.35)}
.ct .kod div.im{animation:ct-im 1s steps(2) infinite}@keyframes ct-im{50%{background:#ffe9b8}}
.ct .kod input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:text}
.ct .btn{font:800 1.9em/1 "CT Dar",sans-serif;background:var(--ink);color:#fff;border-radius:.55em;padding:.5em .9em .55em;margin-right:.6em}
.ct .btn.pr{background:var(--red)}.ct .btn[disabled]{opacity:.4;cursor:default}
.ct .st{font-size:1.3em;margin:0 0 1em;color:#3b4b54}.ct .st.err{color:#b3200c;font-weight:700}
.ct .acts{margin-top:auto;display:flex;flex-wrap:wrap;gap:.8em 0}
/* bölümler */
.ct .chapters h1,.ct .socks h1{position:absolute;left:0;right:0;top:.62em;text-align:center;font:800 3.6em/1 "CT Dar",sans-serif;text-shadow:0 .06em .2em rgba(3,18,24,.55);pointer-events:none}
.ct .tw{position:absolute;border-radius:1em}
.ct .kilit{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:800 1.9em/1 "CT Dar",sans-serif;padding:.6em .9em .65em;border-radius:.6em;background:rgba(6,34,41,.88);display:grid;justify-items:center;gap:.35em}.ct .kilit svg{width:1.9em}.ct .kilit.acil{animation:ct-ac .7s .35s both}@keyframes ct-ac{35%{opacity:1;transform:translate(-50%,-62%) rotate(-8deg)}100%{opacity:0;transform:translate(-50%,90%) rotate(16deg)}}
.ct .info{position:absolute;left:50%;bottom:2.2em;transform:translateX(-50%);width:52em;padding:1.1em 1.8em 1.2em;border-radius:1.2em;background:rgba(6,34,41,.86);display:grid;grid-template-columns:1fr auto;gap:0 2em;align-items:center;pointer-events:none}
.ct .info b{font:800 2.7em/1 "CT Dar",sans-serif}.ct .info p{font-size:1.25em;color:#d5e8e6;margin-top:.25em}
.ct .info .pegs svg{width:1.7em;height:3em}.ct .info .t{font-size:1.15em;text-align:right;white-space:nowrap}
.ct .shake{animation:ct-sh .36s}@keyframes ct-sh{20%,60%{margin-left:-.5em}40%,80%{margin-left:.5em}}
.ct .pegs{display:flex;gap:.5em}.ct .peg0{opacity:.45;filter:grayscale(1)}
/* çorap seçimi */
.ct .slot{position:absolute;bottom:2.4em;width:29em;padding:1em 1.4em 1.1em;border-radius:1.2em;background:rgba(6,34,41,.88);text-align:center;transform:translateX(-50%)}
.ct .slot small{font-size:1.1em;color:#bcd9d8}.ct .slot b{display:block;font:800 2.5em/1.05 "CT Dar",sans-serif}.ct .slot p{font-size:1.15em;min-height:1.4em}.ct .slot b.uz{font-size:1.95em;line-height:1.35}.ct .rk{display:flex;justify-content:center;gap:.9em;margin-top:.8em}.ct .rk button{width:2.3em;height:2.3em;border-radius:50%;box-shadow:inset 0 0 0 .16em rgba(255,241,220,.35)}.ct .rk .sec{box-shadow:inset 0 0 0 .2em var(--cream),inset 0 0 0 .38em rgba(6,34,41,.75)}
.ct .slot .ar{position:absolute;top:1.3em;width:3.4em;height:3.4em;border-radius:50%;background:var(--red);display:grid;place-items:center}.ct .slot .ar svg{width:1.3em;fill:#fff}
.ct .slot .ar.l{left:1em}.ct .slot .ar.r{right:1em}
/* oyun içi */
.ct .hud{pointer-events:none}
.ct .ip{position:absolute;left:50%;top:1.2em;width:34em;transform:translateX(-50%)}.ct .ip svg{width:100%;display:block;overflow:visible;filter:drop-shadow(0 .15em .2em rgba(3,18,24,.55))}
.ct .sure{position:absolute;right:1.5em;top:.7em;font:800 2.1em/1 "CT Dar",sans-serif;font-variant-numeric:tabular-nums;text-shadow:0 .06em .22em rgba(3,18,24,.85)}
.ct .cift{position:absolute;left:50%;bottom:1.2em;width:29em;transform:translateX(-50%)}.ct .cift svg{width:100%;overflow:visible;display:block;filter:drop-shadow(0 .2em .25em rgba(3,18,24,.55))}
.ct .cift text{font:800 17px "CT Dar",sans-serif;fill:#fff1dc;text-anchor:middle;paint-order:stroke;stroke:#0b3a45;stroke-width:4px;stroke-linejoin:round}
.ct .prompt{position:absolute;left:50%;bottom:8.4em;transform:translateX(-50%);padding:.45em .9em .5em .55em;border-radius:.8em;background:rgba(6,34,41,.86);font:800 1.6em/1 "CT Dar",sans-serif;display:flex;gap:.55em;align-items:center;opacity:0;transition:opacity .15s}.ct .prompt.on{opacity:1}
.ct .toasts{position:absolute;left:50%;top:max(6.4em,calc(var(--hedef,0px) + .9em));transform:translateX(-50%);display:flex;flex-direction:column;gap:.5em;align-items:center;z-index:8}
.ct .toast{background:var(--mus);color:var(--ink);font:800 1.8em/1.05 "CT Dar",sans-serif;padding:.4em .9em .48em;border-radius:.5em;box-shadow:0 .3em .7em rgba(3,18,24,.4);animation:ct-t 2.6s both;text-align:center}
@keyframes ct-t{0%{opacity:0;transform:translateY(.5em) scale(.9)}9%{opacity:1;transform:translateY(.12em) scale(1.03)}14%,86%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-.5em)}}
/* duraklatma, bitiş, yükleme */
.ct .pause,.ct .settings.oyunda{background:rgba(6,30,37,.62)}
.ct .pause .label{left:50%;top:50%;width:30em;transform:translate(-50%,-50%) rotate(-.8deg)}
.ct .pause .list button{font-size:2.3em}.ct .pause .list button.cur{color:var(--red)}
.ct .finish{background:radial-gradient(ellipse at 50% 40%,rgba(6,34,41,.5),rgba(6,30,37,.86));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5em}
.ct .finish .baslik canvas{display:block;height:15em;max-width:92vw;filter:drop-shadow(0 .5em .6em rgba(3,18,24,.5))}
.ct .askı{position:relative;display:flex;gap:4.4em;padding-top:.6em}.ct .askı:before{content:"";position:absolute;left:-6em;right:-6em;top:2em;height:.3em;border-radius:1em;background:var(--cream)}
.ct .askı div{width:9em;text-align:center;font-size:1.15em;position:relative}.ct .askı svg{width:2.4em;height:4.2em;display:block;margin:0 auto .4em;position:relative}
.ct .askı .tak svg{animation:ct-pg .42s cubic-bezier(.3,1.6,.5,1) both}@keyframes ct-pg{0%{transform:translateY(-4em) rotate(-24deg);opacity:0}}
.ct .skor{display:flex;gap:3.5em}.ct .skor div{text-align:center;font-size:1.15em;color:#cfe6e6}.ct .skor b{display:block;font:800 2.9em/1 "CT Dar",sans-serif;color:var(--cream);font-variant-numeric:tabular-nums}.ct .skor em{font-style:normal;font-weight:700;color:var(--mus)}
.ct .finish .acts{margin:.2em 0 0;justify-content:center}.ct .finish .btn{background:rgba(255,241,220,.16);margin:0 .3em}.ct .finish .btn.pr{background:var(--red)}
.ct .load{background:#0b3a45;display:grid;place-items:center}.ct .load svg{width:17em;height:17em}.ct .load{text-align:center}.ct .load small{font-size:1.3em;color:#bcd9d8;display:block;margin-top:.5em}.ct .load p{font:800 3em/1 "CT Dar",sans-serif;margin-top:.7em;text-align:center}
.ct .perde{position:absolute;inset:0;background:#0b3a45;transition:opacity .5s;pointer-events:none}
@media (prefers-reduced-motion:reduce){.ct *{animation-duration:.01s!important;transition-duration:.01s!important}.ct .toast{animation:none}}
/* yol gösterme */
.ct .hedef{position:absolute;left:50%;top:3.9em;transform:translateX(-50%);max-width:46em;padding:.5em 1em .55em;border-radius:.7em;background:rgba(6,34,41,.86);font-size:1.75em;line-height:1.25;font-weight:700;text-align:center;text-wrap:balance;opacity:0;transition:font-size .5s,opacity .4s,background .5s,top .5s}
.ct .hedef.on{opacity:1}.ct .hedef span{font:800 1.05em/1 "CT Dar",sans-serif;color:var(--mus);margin-right:.3em}
.ct .hedef.kucuk{font-size:1.2em;top:4.2em;background:rgba(6,34,41,.62)}
.ct .hedef.yeni{animation:ct-hd .5s both}@keyframes ct-hd{0%{opacity:0;transform:translate(-50%,-60%)}70%{transform:translate(-50%,8%)}}
.ct .yon{position:absolute;left:0;top:0;text-align:center;font:800 1.35em/1 "CT Dar",sans-serif;text-shadow:0 .06em .22em rgba(3,18,24,.9)}
.ct .yon span svg{width:1.9em;height:3.3em;display:block;margin:0 auto .1em;filter:drop-shadow(0 .15em .2em rgba(3,18,24,.6));animation:ct-yn 1.5s ease-in-out infinite}@keyframes ct-yn{50%{transform:translateY(-.35em)}}
.ct .yon i{display:none;position:absolute;left:50%;top:1.55em;width:0;height:0}.ct .yon i svg{position:absolute;width:1.3em;left:-.65em;top:-3.7em;fill:var(--mus);stroke:#22303a;stroke-width:1.5}
.ct .yon.dis i{display:block}
.ct .kart{position:absolute;left:2em;bottom:2em;width:29em;color:var(--ink);background:repeating-linear-gradient(0deg,rgba(40,60,70,.045) 0 1px,transparent 1px 3px),linear-gradient(100deg,#f4f2ec,#fff 42%,#eeebe3);border-radius:.4em;padding:1.5em 1.4em 1em;box-shadow:0 .7em 1.5em rgba(3,18,24,.45);opacity:0;transform:translateY(1.5em) rotate(-1deg);transition:opacity .25s,transform .25s;visibility:hidden}
.ct .kart.on{opacity:1;transform:rotate(-1deg);visibility:visible}.ct .kart:before{content:"";position:absolute;left:.8em;right:.8em;top:.6em;border-top:.18em dashed var(--red)}
.ct .kart.sag{left:auto;right:2em;transform:translateY(1.5em) rotate(1deg)}.ct .kart.sag.on{transform:rotate(1deg)}
.ct .kart .sahne{width:100%;height:8.6em;display:block;overflow:visible}
.ct .yz{display:flex;gap:1em;align-items:center;margin-top:.5em;min-height:4.2em}.ct .yz p{font-size:1.3em;line-height:1.3;font-weight:700;flex:1}
.ct .ks{display:flex;gap:.25em}.ct .ks kbd{font-size:2em;background:var(--ink);color:#fff;box-shadow:0 .16em 0 #0b151b}
.ct .ks.yr{display:grid;grid-template-columns:repeat(3,1fr)}.ct .ks.yr kbd{font-size:1.35em}.ct .ks.yr kbd:first-child{grid-column:2}.ct .ks.yr kbd:nth-child(2){grid-column:1}
.ct .kart .bar{height:.5em;border-radius:1em;background:#c9cfd0;overflow:hidden;margin-top:.5em;transition:opacity .2s}.ct .kart .bar u{display:block;height:100%;background:var(--red)}
.ct .dk{display:flex;gap:.45em;margin-top:.7em;align-items:center}.ct .dk i{width:1.5em;height:.4em;border-radius:1em;background:#c9cfd0}.ct .dk .d{background:var(--petrol)}.ct .dk .c{background:var(--red)}
.ct .kart small{margin-left:auto;font-size:1em;color:#4b5b63}
.ct .kart.tamam:after{content:"";position:absolute;right:-.7em;top:-1em;width:3.4em;height:3.4em;border-radius:50%;background:#2e8f5b url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5 13l5 5 9-11" fill="none" stroke="white" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>') center/70% no-repeat;animation:ct-tm .35s cubic-bezier(.3,1.7,.5,1) both}@keyframes ct-tm{0%{transform:scale(0)}}
/* tekrar oynama */
.ct .dg{display:flex;align-items:center;gap:.35em}.ct .dg svg{width:1.35em;height:1.35em}
.ct .info .dg{justify-content:flex-end;font-weight:700}
.ct .yan{position:absolute;display:grid;justify-items:end;gap:.3em;font:800 1.45em/1 "CT Dar",sans-serif;font-variant-numeric:tabular-nums;text-shadow:0 .06em .22em rgba(3,18,24,.85)}
.ct .yan{top:2.75em;right:1.03em}.ct .par{display:flex;align-items:center;gap:.3em}.ct .par svg{height:1.25em}.ct .par.gec{opacity:.5;text-decoration:line-through}.ct .par:empty,.ct .dg:empty{display:none}
.ct .hop{animation:ct-hop .6s}@keyframes ct-hop{35%{transform:scale(1.5) rotate(-6deg);color:var(--mus)}}
.ct .toast.iyi{background:#4fbf6b}.ct .toast.kotu{background:#f0744f}
.ct .askı small{display:block;font-size:.95em;color:#ffb59e;margin-top:.15em}
.ct .dgs{text-align:center;font-size:1.15em}.ct .dgs div{display:flex;justify-content:center;gap:.45em;margin-bottom:.35em}.ct .dgs svg{width:2em;height:2em;display:block}.ct .dgs .yok{opacity:.28;filter:grayscale(1)}.ct .dgs .yeni{animation:ct-pg .42s .9s cubic-bezier(.3,1.6,.5,1) both}
.ct .odul{display:flex;align-items:center;gap:1em;padding:.7em 1.2em;border-radius:1.2em;background:rgba(255,194,51,.16)}.ct .odul i,.ct .lastik i{display:block;height:1.15em;border-radius:1em;background-size:1.6em 100%;box-shadow:inset 0 .3em .3em rgba(255,255,255,.28),inset 0 -.35em .35em rgba(0,0,0,.35)}.ct .odul i{width:9em}.ct .odul b{font:800 1.9em/1 "CT Dar",sans-serif}.ct .odul .btn{font-size:1.5em}.ct .odul.az{background:rgba(6,34,41,.6);font-size:1.15em}.ct .odul.az i{width:6em}
.ct .lastik{position:absolute;right:1.6em;top:5.6em;width:19em;padding:1em 1.1em 1.1em;border-radius:1.2em;background:rgba(6,34,41,.88)}.ct .lastik h2{font:800 1.9em/1 "CT Dar",sans-serif;margin:0 0 .35em .3em}
.ct .lastik button{display:block;width:100%;text-align:left;padding:.55em .8em .6em;border-radius:.8em}.ct .lastik i{margin-bottom:.35em}.ct .lastik span{font-weight:700;font-size:1.15em}.ct .lastik small{float:right;font-size:1em;color:#bcd9d8;line-height:1.6}.ct .lastik em{font-style:normal;color:var(--mus)}
.ct .lastik .sec span:after{content:" ✓";color:var(--mus)}.ct .lastik .kapali i{filter:grayscale(1) brightness(.55)}.ct .lastik .kapali span{color:#a9c3c4}
.ct .prompt.duz{bottom:9.4em;max-width:22em;padding:.55em 1em .6em;font-size:1.45em;line-height:1.15;text-align:center}
.ct .pause .label{width:33em}.ct .pause .ne{min-height:1.5em;font-size:1.2em;margin:.5em 0 0 .3em;color:#4a5a62}.ct .pause .not{font-size:1.15em;margin:.6em 0 0 .3em;padding-top:.6em;border-top:.12em dashed #b9c2c4;font-weight:700}
.ct .ortak{position:absolute;left:50%;bottom:17.5em;transform:translateX(-50%);padding:.45em .9em .5em;border-radius:.7em;background:rgba(6,34,41,.86);font-weight:700;font-size:1.2em;opacity:0;transition:opacity .2s}.ct .ortak.on{opacity:1}
.ct .toast.uzun{animation-duration:5s;max-width:26em}
`;

// node_modules/@fontsource/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-800-normal.woff2
var sofia_sans_extra_condensed_latin_800_normal_default = "data:font/woff2;base64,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";

// node_modules/@fontsource/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-ext-800-normal.woff2
var sofia_sans_extra_condensed_latin_ext_800_normal_default = "data:font/woff2;base64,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";

// node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-500-normal.woff2
var sofia_sans_latin_500_normal_default = "data:font/woff2;base64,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";

// node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-ext-500-normal.woff2
var sofia_sans_latin_ext_500_normal_default = "data:font/woff2;base64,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";

// node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-700-normal.woff2
var sofia_sans_latin_700_normal_default = "data:font/woff2;base64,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";

// node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-ext-700-normal.woff2
var sofia_sans_latin_ext_700_normal_default = "data:font/woff2;base64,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";

// src/i18n.js
var LANGS = { tr: "Türkçe", en: "English", de: "Deutsch" }, T = {
  tr: {
    ghost: "Hayaletin",
    sn: "sn",
    t_dugme: "Kayıp düğme: {x}",
    t_degisti: "Bu bölüm yenilendi, rekorun sıfırlandı.",
    pg2_kac: "{x} sn geç kaldınız",
    pg3_kac: "{x} düşüş (R dahil)",
    d_ipucu: "Biri şurada: {x}",
    l_baslik: "Lastik",
    l_yeni: "yeni",
    l_dugme: "{x} düğme bul",
    l_mandal: "{x} mandal topla",
    l_tak: "Tak",
    l_takili: "Takıldı",
    l_acildi: "Yeni lastik: {x}",
    l_kald: "{y} lastiğine {x} düğme kaldı",
    l_kalm: "{y} lastiğine {x} mandal kaldı",
    l_klasik: "Klasik",
    l_seker: "Şeker",
    l_mezura: "Mezura",
    l_isik: "Işıl Işıl",
    l_gokkusagi: "Gökkuşağı",
    l_altin: "Altın",
    d_cp: "Düşüş sayılır.",
    d_cp2: "İkiniz de dönersiniz, düşüş sayılır.",
    d_re: "Süre sıfırlanır.",
    d_re2: "İkiniz için de baştan başlar.",
    d_ch: "Bu tur silinir, düğmeler kalır.",
    d_ch2: "Arkadaşın odada bekler, bölümü sen seçersin.",
    d_leave: "Arkadaşın tek başına sürdürür.",
    d_close: "Oda kapanır, arkadaşın tek başına sürdürür.",
    together: "Arkadaşınla baştan başla",
    d_together: "Arkadaşın odada, seni bekliyor.",
    rejoin: "Odaya yeniden katıl",
    d_rejoin: "Aynı kodla tekrar bağlanır.",
    tochapters: "Bölüm seç",
    leaveroom: "Odadan ayrıl",
    closeroom: "Odayı kapat",
    emin: "Emin misin? Bir daha bas",
    n_guest: "Bölümü odayı kuran seçer ve baştan başlatır.",
    n_kod: "Oda hâlâ açık. Arkadaşın {x} koduyla dönebilir.",
    pkapat: "Arkadaşın odayı kapattı.",
    pkop: "Arkadaşının bağlantısı koptu.",
    psende: "Çorabı artık sende, Tab ile geç.",
    o_menu: "Arkadaşın menüde, çorabı tutunuyor",
    o_zayif: "Arkadaşınla bağlantı zayıf",
    hints: "İpuçları",
    c_skip: "Öğreticiyi geç",
    ondalik: ",",
    r_hedef: "Hedef",
    r_izle: "Mandal işaretini izleyin.",
    r_gec: "öğreticiyi geç",
    r_gecildi: "Öğretici kapandı. Ayarlar, İpuçları ile geri açabilirsin.",
    r_yuru: "Yürü. Fareyle etrafına bak.",
    r_zip: "Zıpla. Uzun basarsan daha yükseğe çıkarsın.",
    r_sapan: "Basılı tut ve geril, bakarak nişan al. Bırakınca fırlarsın.",
    r_bekle: "Önce ortağın tutunsun, sonra sen gerilip fırla.",
    r_topla: "Basılı tut. Lastik seni öbür çorabın yanına çeker.",
    r_yakin: "Çoraplar yan yana. Önce biraz uzaklaş, sonra lastiği topla.",
    r_bekle2: "Ortağın tutununca lastiği topla, yanına çekilirsin.",
    r_tut: "Basılı tut ve tutun. Ortağın senden güç alıp fırlayacak.",
    r_cek: "Tutunmaya devam et. Ortağın lastiği toplayıp yanına gelecek.",
    r_son: "Hazırsınız! Biri fırlasın, öbürü lastiği toplasın. Takılırsanız bu tuş son mandala döndürür.",
    r_kanca: "Sarı halka tutunma yeri. Basılı tut, orada asılı kal.",
    r_islak: "Islandın! Ağırsın: az zıplar, yakına uçarsın. Ama pedallara basarsın ve ortağını daha uzağa atarsın. Fırladıkça suyun sıkılır.",
    r_kuru: "Kurudun! Hafifsin, artık en uzağa sen uçarsın.",
    r_gecis: "Öbür çoraba geç. Bıraktığın çorap olduğu yere tutunur.",
    "h_camasir-odasi_tezgah": "Makineden çıkın, tezgâha tırmanın.",
    "h_camasir-odasi_yuksekraf": "Kurutucu uyuyor. Biriniz lavaboda ıslanıp pedala bassın, kuru olan sıcak havayla rafa çıksın.",
    "h_camasir-odasi_mandalsepeti_a": "Süngerin üstünde zıplayın, çamaşır ipindeki mandal sepetine geçin.",
    "h_camasir-odasi_mandalsepeti_b": "İpten sıradaki mandal sepetine geçin.",
    "h_camasir-odasi_utumasasi": "Sepetle yukarı uçun, trapezde sallanın, kayma ipiyle ütü masasına inin.",
    "h_camasir-odasi_kovalamaca": "Ütü masasından yere inin. Şşt, süpürge uyuyor!",
    "h_camasir-odasi_pencere": "Süpürgeden kaçın, pencereye tırmanın!",
    "h_camasir-odasi_son": "Biriniz ipi tutsun, öteki açılan sineklikten dışarı çıksın.",
    "h_camasir-ipi_k0": "Eşyalara basıp balkon korkuluğuna çıkın.",
    "h_camasir-ipi_k1": "İpteki çamaşırların üstünden ilerleyin.",
    "h_camasir-ipi_k2": "Karşı apartmana geçin. Rüzgârda ıslak çorap daha az savrulur.",
    "h_camasir-ipi_k3": "Klimanın ve tentenin üstünden yukarı tırmanın.",
    "h_camasir-ipi_k4": "Üst balkona tırmanın.",
    "h_camasir-ipi_k5": "Üst iplerden geri dönün.",
    "h_camasir-ipi_k6": "Rüzgârlı ipin sonuna ulaşın.",
    "h_camasir-ipi_son": "Açık pencereden yatak odasına girin.",
    "h_yatak-alti_k0": "Toz ormanını geçip fenerin yanına varın.",
    "h_yatak-alti_k1": "Biriniz feneri tutsun, öteki ışığın içinde yürüyüp otobüsün farını yaksın.",
    "h_yatak-alti_k2": "Kutunun üstüne çıkın.",
    "h_yatak-alti_k3": "Kitapların üstüne geçin.",
    "h_yatak-alti_k4": "Termoforda ıslanıp toz duvarını silin, kurabiye kutusuna geçin.", "h_yatak-alti_k5": "Yatağın yaylarına tutunup hamağa sallanın.", "h_yatak-alti_k6": "Yaylardan ve sallanan düğmeden bavula geçin.",
    "h_yatak-alti_son": "Bavuldan inin, dev toz topunu robota yutturun. Sıcak hava sizi komodine uçurur.",
    h_cekmece_k0: "Kitap ve şapkadan pufun üstüne çıkın.",
    h_cekmece_k1: "Kazak çekmecesine girin.",
    h_cekmece_k2: "Kravat çekmecesine tırmanın.",
    h_cekmece_k3: "Eldivenleri aşıp bir üst çekmeceye çıkın.",
    h_cekmece_k4: "Dolabın tepesine tırmanın.",
    h_cekmece_son: "Çorap Sarayı’na atlayın. Çift olarak girmeniz lazım!",
    socks: "Çoraplar",
    socks_d: "Kim hangi çorap olacak?",
    socks_led: "SEÇ 2",
    left: "Sol tek",
    right: "Sağ tek",
    credits: "Emeği geçenler",
    closed: "Kapalı",
    color: "Renk",
    mine: "Senin çorabın",
    done: "Tamam",
    ambience: "Ortam sesi",
    sfx: "Efektler",
    c_sling: "Sapan (basılı)",
    c_reel: "Lastiği topla",
    c_swap: "Öteki çorap",
    c_back: "Son mandal",
    c_pause: "Durdur",
    pad: "Oyun kolu",
    prompt_tutun: "Tutun",
    prompt_sapan: "Ger ve bırak",
    prompt_topla: "Lastiği topla",
    solo: "Tek başına",
    solo_d: "İki çorabı da sen yönetirsin.",
    solo_led: "TEK 1:00",
    local: "Aynı klavyede",
    local_d: "İki kişi, bir klavye, bir lastik.",
    local_led: "ÇİFT 60°",
    online: "Arkadaşınla",
    online_d: "Oda kodunu ver, uzaktan bağlansın.",
    online_led: "KODLU 40°",
    settings: "Ayarlar",
    settings_d: "Ses, kamera, görüntü ve dil.",
    settings_led: "BAKIM",
    quit: "Çık",
    quit_d: "Makineyi kapat.",
    quit_led: "KAPALI",
    back: "Geri",
    chapters: "Bölümler",
    chapter: "Bölüm",
    play: "Başla",
    best: "En iyi",
    notyet: "Daha oynanmadı",
    locked: "Hâlâ ıslak. Önce {x} bölümünü bitir.",
    hostpicks: "Bölümü odayı kuran seçiyor.",
    "camasir-odasi": "Çamaşır Odası",
    "camasir-ipi": "Balkonlar Arası",
    "yatak-alti": "Yatak Altı Ormanı",
    cekmece: "Çekmece Sarayı",
    "camasir-odasi_d": "Makineden kaç, raflara tırman.",
    "camasir-ipi_d": "Rüzgârı arkana al, ipten ipe geç.",
    "yatak-alti_d": "Tozların arasından sessizce sıvış.",
    cekmece_d: "Çift olarak gir, yoksa toz bezi olursun.",
    room: "Arkadaşınla",
    open: "Oda aç",
    open_d: "Kodu al, arkadaşına söyle.",
    join: "Odaya katıl",
    join_d: "Arkadaşının verdiği kodu yaz.",
    opening: "Oda açılıyor",
    yourcode: "Oda kodun",
    copy: "Kodu kopyala",
    copied: "Kopyalandı",
    waiting: "Öbür tek bekleniyor",
    paired: "Çift tamam!",
    pick: "Bölüm seç",
    entercode: "Kodu yaz",
    connect: "Bağlan",
    connecting: "Bağlanılıyor",
    waithost: "Arkadaşın bölümü seçiyor",
    e_notfound: "Bu kodla açık bir oda yok. Harfleri arkadaşınla karşılaştır.",
    e_full: "Bu odada zaten iki kişi var. Arkadaşın yeni oda açsın.",
    f11: "Buradan olmadı. F11 tuşuna bas.",
    e_version: "Sürümleriniz farklı. İkiniz de oyunu kapatıp en yeni sürümle açın.",
    e_offline: "İnternete ulaşılamadı. Bağlantını kontrol edip yeniden dene.",
    retry: "Yeniden dene",
    care: "Bakım talimatı",
    master: "Genel ses",
    music: "Müzik",
    effects: "Efektler",
    camera: "Kamera hızı",
    invert: "Kamerayı ters çevir",
    shake: "Ekran sarsıntısı",
    quality: "Görüntü",
    q0: "Düşük",
    q1: "Orta",
    q2: "Yüksek",
    fullscreen: "Tam ekran",
    language: "Dil",
    on: "Açık",
    off: "Kapalı",
    controls: "Tuşlar",
    c_move: "Yürü",
    c_jump: "Zıpla",
    c_grab: "Tutun",
    c_pull: "Lastiği çek",
    c_camera: "Kamera",
    p1: "1. oyuncu",
    p2: "2. oyuncu",
    mouse: "Fare",
    prompt_kay: "Kay",
    prompt_yayli: "İnerken zıpla",
    prompt_atla: "Zıpla, ortağını uçur",
    prompt_bekle: "Tutun, uçacaksın",
    prompt_vazgec: "Vazgeç",
    prompt_ortak: "Ortağın tutunmalı",
    prompt_birak: "Atla, bırak",
    paused: "Program durdu",
    paused_online: "Menü açık, oyun sürüyor",
    resume: "Devam et",
    checkpoint: "Son mandala dön",
    restart: "Bölümü baştan al",
    tomenu: "Ana menü",
    finish: "ÇİFT TAMAM",
    finish_all: "ÇEKMECEDESİNİZ",
    time: "Süre",
    falls: "Düşüş",
    newbest: "Yeni rekor!",
    next: "Sonraki bölüm",
    again: "Tekrar oyna",
    pg1: "Bitirdin",
    pg2: "{x} altında",
    pg3: "Hiç düşmeden",
    dried: "{x} kurudu, artık açık.",
    cp: "Mandal takıldı",
    pin: "Arkadaşın geldi",
    pout: "Arkadaşın ayrıldı",
    loading: "Su alınıyor",
    hint_nav: "Seç",
    hint_ok: "Tamam",
    hint_back: "Geri"
  },
  en: {
    ghost: "Your ghost",
    sn: "s",
    t_dugme: "Lost buttons: {x}",
    t_degisti: "This chapter has changed, so your record was reset.",
    pg2_kac: "{x} s too late",
    pg3_kac: "{x} falls (R counts too)",
    d_ipucu: "One is here: {x}",
    l_baslik: "Elastic",
    l_yeni: "new",
    l_dugme: "Find {x} buttons",
    l_mandal: "Collect {x} pegs",
    l_tak: "Wear it",
    l_takili: "On",
    l_acildi: "New elastic: {x}",
    l_kald: "{y} elastic: {x} buttons to go",
    l_kalm: "{y} elastic: {x} pegs to go",
    l_klasik: "Classic",
    l_seker: "Candy",
    l_mezura: "Tape Measure",
    l_isik: "Fairy Lights",
    l_gokkusagi: "Rainbow",
    l_altin: "Gold",
    "k_makine arkası": "behind the washer",
    "k_lavabo altı": "under the sink",
    "k_dolap ile kurutma arası": "between cupboard and dryer",
    "k_dolabın içi": "inside the cupboard",
    "k_valizin üstü": "on the suitcase",
    k_terlik: "slipper",
    "k_dolap tepesi": "top of the cupboard",
    "k_petek üstü": "on the radiator",
    d_cp: "Counts as a fall.",
    d_cp2: "You both go back. Counts as a fall.",
    d_re: "The clock starts again.",
    d_re2: "Starts over for both of you.",
    d_ch: "This run is lost, buttons are kept.",
    d_ch2: "Your friend waits in the room while you pick.",
    d_leave: "Your friend carries on alone.",
    d_close: "The room closes and your friend carries on alone.",
    together: "Start over together",
    d_together: "Your friend is in the room, waiting.",
    rejoin: "Rejoin the room",
    d_rejoin: "Connects again with the same code.",
    tochapters: "Pick a chapter",
    leaveroom: "Leave room",
    closeroom: "Close room",
    emin: "Sure? Press again",
    n_guest: "The room owner picks and restarts chapters.",
    n_kod: "The room is still open. Your friend can return with code {x}.",
    pkapat: "Your friend closed the room.",
    pkop: "Your friend lost the connection.",
    psende: "You have both socks now. Tab switches.",
    o_menu: "Your friend is in the menu, holding on",
    o_zayif: "Weak connection to your friend",
    hints: "Hints",
    c_skip: "Skip tutorial",
    ondalik: ".",
    r_hedef: "Goal",
    r_izle: "Follow the peg marker.",
    r_gec: "skip tutorial",
    r_gecildi: "Tutorial closed. Turn it back on in Settings, Hints.",
    r_yuru: "Walk. Look around with the mouse.",
    r_zip: "Jump. Hold it to go higher.",
    r_sapan: "Hold to stretch and look to aim. Let go to launch.",
    r_bekle: "Your partner holds on first, then you stretch and launch.",
    r_topla: "Hold it. The elastic pulls you to the other sock.",
    r_yakin: "The socks are side by side. Move away a little, then reel in.",
    r_bekle2: "Once your partner holds on, reel in to get pulled over.",
    r_tut: "Hold it to hang on. Your partner launches off you.",
    r_cek: "Keep holding on. Your partner reels in and joins you.",
    r_son: "You are ready! One launches, the other reels in. If you get stuck, this key takes you to the last peg.",
    r_kanca: "A yellow ring is a grab point. Hold the key to hang there.",
    r_islak: "You are wet! Heavy, so jumps and flights are short. But you press pedals down and throw your partner farther. Every launch wrings you out.",
    r_kuru: "You are dry! Light again, so you fly the farthest.",
    r_gecis: "Switch to the other sock. The one you leave holds on by itself.",
    "h_camasir-odasi_tezgah": "Get out of the machine and climb onto the worktop.",
    "h_camasir-odasi_yuksekraf": "The dryer is asleep. One of you gets soaked in the sink and stands on the pedal, the dry one rides the hot air to the shelf.",
    "h_camasir-odasi_mandalsepeti_a": "Bounce on the sponge and reach the peg basket on the clothesline.",
    "h_camasir-odasi_mandalsepeti_b": "Follow the line to the next peg basket.",
    "h_camasir-odasi_utumasasi": "Fly up with the basket, swing on the trapeze, then slide down to the ironing board.",
    "h_camasir-odasi_kovalamaca": "Climb down to the floor. Shh, the vacuum is asleep!",
    "h_camasir-odasi_pencere": "Run from the vacuum and climb up to the window!",
    "h_camasir-odasi_son": "One of you holds the cord, the other slips out past the open fly screen.",
    "h_camasir-ipi_k0": "Climb the clutter up to the balcony railing.",
    "h_camasir-ipi_k1": "Cross along the laundry on the line.",
    "h_camasir-ipi_k2": "Reach the building opposite. Wind pushes a wet sock less.",
    "h_camasir-ipi_k3": "Climb up over the air conditioner and the awning.",
    "h_camasir-ipi_k4": "Climb to the upper balcony.",
    "h_camasir-ipi_k5": "Head back along the upper lines.",
    "h_camasir-ipi_k6": "Reach the end of the windy line.",
    "h_camasir-ipi_son": "Go through the open window into the bedroom.",
    "h_yatak-alti_k0": "Cross the dust forest to the flashlight.",
    "h_yatak-alti_k1": "One holds the flashlight, the other walks in its beam and turns on the bus headlight.",
    "h_yatak-alti_k2": "Get up onto the box.",
    "h_yatak-alti_k3": "Get across to the books.",
    "h_yatak-alti_k4": "Get wet on the hot water bottle, wipe through the dust wall and reach the biscuit tin.", "h_yatak-alti_k5": "Swing along the bed springs to the hammock.", "h_yatak-alti_k6": "Take the springs and the swinging button to the suitcase.",
    "h_yatak-alti_son": "Climb down the suitcase and feed the giant dust ball to the robot. Hot air lifts you to the nightstand.",
    h_cekmece_k0: "Climb the book and the hat onto the pouffe.",
    h_cekmece_k1: "Get into the jumper drawer.",
    h_cekmece_k2: "Climb to the tie drawer.",
    h_cekmece_k3: "Get past the gloves to the drawer above.",
    h_cekmece_k4: "Climb to the top of the dresser.",
    h_cekmece_son: "Jump into the Sock Palace. You have to arrive as a pair!",
    socks: "Socks",
    socks_d: "Who wears what?",
    socks_led: "PICK 2",
    left: "Left sock",
    right: "Right sock",
    credits: "Credits",
    closed: "Locked",
    color: "Colour",
    mine: "Your sock",
    done: "Done",
    ambience: "Ambience",
    sfx: "Effects",
    c_sling: "Sling (hold)",
    c_reel: "Reel in",
    c_swap: "Other sock",
    c_back: "Last peg",
    c_pause: "Pause",
    pad: "Gamepad",
    prompt_tutun: "Grab",
    prompt_sapan: "Stretch and release",
    prompt_topla: "Reel in",
    solo: "On your own",
    solo_d: "You control both socks.",
    solo_led: "SOLO 1:00",
    local: "Same keyboard",
    local_d: "Two players, one keyboard, one elastic.",
    local_led: "PAIR 60°",
    online: "With a friend",
    online_d: "Share a room code and play from anywhere.",
    online_led: "CODE 40°",
    settings: "Settings",
    settings_d: "Sound, camera, picture and language.",
    settings_led: "CARE",
    quit: "Quit",
    quit_d: "Switch the machine off.",
    quit_led: "OFF",
    back: "Back",
    chapters: "Chapters",
    chapter: "Chapter",
    play: "Start",
    best: "Best",
    notyet: "Not played yet",
    locked: "Still wet. Finish {x} first.",
    hostpicks: "The room owner picks the chapter.",
    "camasir-odasi": "Laundry Room",
    "camasir-ipi": "Between the Balconies",
    "yatak-alti": "Under-Bed Forest",
    cekmece: "Drawer Palace",
    "camasir-odasi_d": "Escape the machine and climb the shelves.",
    "camasir-ipi_d": "Catch the wind from line to line.",
    "yatak-alti_d": "Sneak through the dust.",
    cekmece_d: "Get in as a pair or end up a duster.",
    room: "With a friend",
    open: "Open a room",
    open_d: "Get a code and tell your friend.",
    join: "Join a room",
    join_d: "Type the code your friend gave you.",
    opening: "Opening the room",
    yourcode: "Your room code",
    copy: "Copy code",
    copied: "Copied",
    waiting: "Waiting for the other sock",
    paired: "Pair complete!",
    pick: "Pick a chapter",
    entercode: "Type the code",
    connect: "Connect",
    connecting: "Connecting",
    waithost: "Your friend is picking a chapter",
    e_notfound: "No open room has this code. Compare the letters with your friend.",
    e_full: "This room already has two players. Ask your friend to open a new one.",
    f11: "That did not work here. Press F11.",
    e_version: "Your game versions differ. Both of you, close the game and open the newest version.",
    e_offline: "Could not reach the internet. Check your connection and try again.",
    retry: "Try again",
    care: "Care instructions",
    master: "Main volume",
    music: "Music",
    effects: "Effects",
    camera: "Camera speed",
    invert: "Invert camera",
    shake: "Screen shake",
    quality: "Picture",
    q0: "Low",
    q1: "Medium",
    q2: "High",
    fullscreen: "Full screen",
    language: "Language",
    on: "On",
    off: "Off",
    controls: "Keys",
    c_move: "Walk",
    c_jump: "Jump",
    c_grab: "Grab",
    c_pull: "Pull the elastic",
    c_camera: "Camera",
    p1: "Player 1",
    p2: "Player 2",
    mouse: "Mouse",
    prompt_kay: "Slide",
    prompt_yayli: "Jump as you land",
    prompt_atla: "Jump to launch your partner",
    prompt_bekle: "Hold on, you will fly",
    prompt_vazgec: "Cancel",
    prompt_ortak: "Partner must hold on",
    prompt_birak: "Jump off",
    paused: "Cycle paused",
    paused_online: "Menu open, game still running",
    resume: "Resume",
    checkpoint: "Back to last peg",
    restart: "Restart chapter",
    tomenu: "Main menu",
    finish: "PAIR COMPLETE",
    finish_all: "SAFE IN THE DRAWER",
    time: "Time",
    falls: "Falls",
    newbest: "New best!",
    next: "Next chapter",
    again: "Play again",
    pg1: "Finished",
    pg2: "Under {x}",
    pg3: "No falls",
    dried: "{x} is dry and now open.",
    cp: "Peg clipped",
    pin: "Your friend is here",
    pout: "Your friend left",
    loading: "Filling with water",
    hint_nav: "Choose",
    hint_ok: "OK",
    hint_back: "Back"
  },
  de: {
    ghost: "Dein Geist",
    sn: "s",
    t_dugme: "Verlorene Knöpfe: {x}",
    t_degisti: "Dieses Kapitel ist neu, deine Bestzeit wurde gelöscht.",
    pg2_kac: "{x} s zu spät",
    pg3_kac: "{x} Stürze (R zählt mit)",
    d_ipucu: "Einer ist hier: {x}",
    l_baslik: "Gummi",
    l_yeni: "neu",
    l_dugme: "Finde {x} Knöpfe",
    l_mandal: "Sammle {x} Klammern",
    l_tak: "Anlegen",
    l_takili: "Dran",
    l_acildi: "Neues Gummi: {x}",
    l_kald: "Gummi {y}: noch {x} Knöpfe",
    l_kalm: "Gummi {y}: noch {x} Klammern",
    l_klasik: "Klassisch",
    l_seker: "Zuckerstange",
    l_mezura: "Maßband",
    l_isik: "Lichterkette",
    l_gokkusagi: "Regenbogen",
    l_altin: "Gold",
    "k_makine arkası": "hinter der Waschmaschine",
    "k_lavabo altı": "unter dem Waschbecken",
    "k_dolap ile kurutma arası": "zwischen Schrank und Trockner",
    "k_dolabın içi": "im Schrank",
    "k_valizin üstü": "auf dem Koffer",
    k_terlik: "Hausschuh",
    "k_dolap tepesi": "oben auf dem Schrank",
    "k_petek üstü": "auf der Heizung",
    d_cp: "Zählt als Sturz.",
    d_cp2: "Ihr geht beide zurück. Zählt als Sturz.",
    d_re: "Die Zeit beginnt neu.",
    d_re2: "Beginnt für euch beide neu.",
    d_ch: "Dieser Lauf ist weg, Knöpfe bleiben.",
    d_ch2: "Dein Mitspieler wartet im Raum, du wählst.",
    d_leave: "Dein Mitspieler macht allein weiter.",
    d_close: "Der Raum schließt, dein Mitspieler macht allein weiter.",
    together: "Zusammen neu starten",
    d_together: "Dein Mitspieler wartet im Raum.",
    rejoin: "Raum wieder beitreten",
    d_rejoin: "Verbindet erneut mit demselben Code.",
    tochapters: "Kapitel wählen",
    leaveroom: "Raum verlassen",
    closeroom: "Raum schließen",
    emin: "Sicher? Nochmal drücken",
    n_guest: "Wer den Raum öffnet, wählt und startet Kapitel.",
    n_kod: "Der Raum ist noch offen. Code für die Rückkehr: {x}.",
    pkapat: "Dein Mitspieler hat den Raum geschlossen.",
    pkop: "Verbindung zum Mitspieler verloren.",
    psende: "Beide Socken gehören jetzt dir. Tab wechselt.",
    o_menu: "Dein Mitspieler ist im Menü und hält sich fest",
    o_zayif: "Schwache Verbindung zum Mitspieler",
    hints: "Hinweise",
    c_skip: "Einführung überspringen",
    ondalik: ",",
    r_hedef: "Ziel",
    r_izle: "Folgt der Klammer.",
    r_gec: "Einführung überspringen",
    r_gecildi: "Einführung beendet. Unter Einstellungen, Hinweise kommt sie zurück.",
    r_yuru: "Laufe. Sieh dich mit der Maus um.",
    r_zip: "Spring. Halte länger für mehr Höhe.",
    r_sapan: "Halten zum Spannen, mit dem Blick zielen. Loslassen zum Fliegen.",
    r_bekle: "Erst hält sich dein Partner fest, dann spannst du und fliegst.",
    r_topla: "Gedrückt halten. Das Gummi zieht dich zur anderen Socke.",
    r_yakin: "Die Socken stehen nebeneinander. Geh erst etwas weg, dann einholen.",
    r_bekle2: "Sobald dein Partner sich festhält, hol das Gummi ein.",
    r_tut: "Halte dich fest. Dein Partner schießt sich von dir ab.",
    r_cek: "Halte dich weiter fest. Dein Partner holt das Gummi ein.",
    r_son: "Ihr seid bereit! Eine fliegt, die andere holt ein. Wenn ihr festhängt, bringt euch diese Taste zur letzten Klammer.",
    r_kanca: "Ein gelber Ring ist ein Haltepunkt. Taste halten und dranhängen.",
    r_islak: "Du bist nass! Schwer, also kurze Sprünge und Flüge. Dafür drückst du Pedale runter und schleuderst deinen Partner weiter. Jeder Abschuss wringt dich aus.",
    r_kuru: "Du bist trocken! Wieder leicht, also fliegst du am weitesten.",
    r_gecis: "Wechsle zur anderen Socke. Die verlassene hält sich selbst fest.",
    "h_camasir-odasi_tezgah": "Raus aus der Maschine, rauf auf die Arbeitsplatte.",
    "h_camasir-odasi_yuksekraf": "Der Trockner schläft. Eine Socke macht sich im Becken nass und stellt sich aufs Pedal, die trockene fliegt mit der Heißluft aufs Regal.",
    "h_camasir-odasi_mandalsepeti_a": "Federt auf dem Schwamm und springt zum Klammerkorb an der Leine.",
    "h_camasir-odasi_mandalsepeti_b": "An der Leine weiter zum nächsten Klammerkorb.",
    "h_camasir-odasi_utumasasi": "Fliegt mit dem Korb hoch, schaukelt am Trapez und rutscht zum Bügelbrett.",
    "h_camasir-odasi_kovalamaca": "Runter auf den Boden. Psst, der Staubsauger schläft!",
    "h_camasir-odasi_pencere": "Weg vom Staubsauger und hoch zum Fenster!",
    "h_camasir-odasi_son": "Einer hält die Schnur, der andere schlüpft am offenen Fliegengitter vorbei.",
    "h_camasir-ipi_k0": "Über den Krempel hoch aufs Balkongeländer.",
    "h_camasir-ipi_k1": "Über die Wäsche auf der Leine weiter.",
    "h_camasir-ipi_k2": "Zum Haus gegenüber. Der Wind schiebt eine nasse Socke weniger.",
    "h_camasir-ipi_k3": "Über Klimagerät und Markise nach oben.",
    "h_camasir-ipi_k4": "Hoch auf den oberen Balkon.",
    "h_camasir-ipi_k5": "Über die oberen Leinen zurück.",
    "h_camasir-ipi_k6": "Bis ans Ende der windigen Leine.",
    "h_camasir-ipi_son": "Durchs offene Fenster ins Schlafzimmer.",
    "h_yatak-alti_k0": "Durch den Staubwald zur Taschenlampe.",
    "h_yatak-alti_k1": "Einer hält die Taschenlampe, der andere geht im Lichtstrahl und schaltet den Busscheinwerfer ein.",
    "h_yatak-alti_k2": "Hoch auf die Schachtel.",
    "h_yatak-alti_k3": "Weiter zu den Büchern.",
    "h_yatak-alti_k4": "Auf der Wärmflasche nass werden, die Staubwand wegwischen und zur Keksdose.", "h_yatak-alti_k5": "An den Bettfedern entlang zur Hängematte schwingen.", "h_yatak-alti_k6": "Über die Federn und den schaukelnden Knopf zum Koffer.",
    "h_yatak-alti_son": "Vom Koffer runter und den Roboter die Riesenstaubkugel fressen lassen. Warme Luft trägt euch zum Nachttisch.",
    h_cekmece_k0: "Über Buch und Hut auf den Hocker.",
    h_cekmece_k1: "In die Pulloverschublade.",
    h_cekmece_k2: "Hoch zur Krawattenschublade.",
    h_cekmece_k3: "An den Handschuhen vorbei eine Schublade höher.",
    h_cekmece_k4: "Ganz nach oben auf die Kommode.",
    h_cekmece_son: "Springt in den Sockenpalast. Ihr müsst zu zweit ankommen!",
    socks: "Socken",
    socks_d: "Wer nimmt welche?",
    socks_led: "WAHL 2",
    left: "Linke Socke",
    right: "Rechte Socke",
    credits: "Mitwirkende",
    closed: "Gesperrt",
    color: "Farbe",
    mine: "Deine Socke",
    done: "Fertig",
    ambience: "Umgebung",
    sfx: "Effekte",
    c_sling: "Schleuder (halten)",
    c_reel: "Einholen",
    c_swap: "Andere Socke",
    c_back: "Letzte Klammer",
    c_pause: "Pause",
    pad: "Gamepad",
    prompt_tutun: "Festhalten",
    prompt_sapan: "Spannen und loslassen",
    prompt_topla: "Einholen",
    solo: "Allein",
    solo_d: "Du steuerst beide Socken.",
    solo_led: "SOLO 1:00",
    local: "Eine Tastatur",
    local_d: "Zwei Leute, eine Tastatur, ein Gummi.",
    local_led: "PAAR 60°",
    online: "Mit Freunden",
    online_d: "Raumcode teilen und von überall spielen.",
    online_led: "CODE 40°",
    settings: "Einstellungen",
    settings_d: "Ton, Kamera, Bild und Sprache.",
    settings_led: "PFLEGE",
    quit: "Beenden",
    quit_d: "Maschine ausschalten.",
    quit_led: "AUS",
    back: "Zurück",
    chapters: "Kapitel",
    chapter: "Kapitel",
    play: "Start",
    best: "Bestzeit",
    notyet: "Noch nicht gespielt",
    locked: "Noch nass. Schaffe zuerst {x}.",
    hostpicks: "Wer den Raum öffnet, wählt das Kapitel.",
    "camasir-odasi": "Waschküche",
    "camasir-ipi": "Zwischen den Balkonen",
    "yatak-alti": "Wald unterm Bett",
    cekmece: "Schubladenpalast",
    "camasir-odasi_d": "Raus aus der Maschine, rauf aufs Regal.",
    "camasir-ipi_d": "Mit dem Wind von Leine zu Leine.",
    "yatak-alti_d": "Leise durch den Staub.",
    cekmece_d: "Als Paar hinein, sonst wirst du Putzlappen.",
    room: "Mit Freunden",
    open: "Raum öffnen",
    open_d: "Code holen und weitersagen.",
    join: "Raum beitreten",
    join_d: "Gib den Code ein, den du bekommen hast.",
    opening: "Raum wird geöffnet",
    yourcode: "Dein Raumcode",
    copy: "Code kopieren",
    copied: "Kopiert",
    waiting: "Die andere Socke fehlt noch",
    paired: "Paar komplett!",
    pick: "Kapitel wählen",
    entercode: "Code eingeben",
    connect: "Verbinden",
    connecting: "Verbindung läuft",
    waithost: "Das Kapitel wird gerade gewählt",
    e_notfound: "Zu diesem Code gibt es keinen offenen Raum. Vergleicht die Buchstaben.",
    e_full: "In diesem Raum sind schon zwei Leute. Öffnet einen neuen.",
    f11: "Hier ging es nicht. Drücke F11.",
    e_version: "Eure Spielversionen sind verschieden. Schließt beide das Spiel und öffnet die neueste Version.",
    e_offline: "Kein Internet. Prüfe die Verbindung und versuche es noch einmal.",
    retry: "Noch einmal",
    care: "Pflegehinweise",
    master: "Lautstärke",
    music: "Musik",
    effects: "Effekte",
    camera: "Kameratempo",
    invert: "Kamera umkehren",
    shake: "Bildwackeln",
    quality: "Bild",
    q0: "Niedrig",
    q1: "Mittel",
    q2: "Hoch",
    fullscreen: "Vollbild",
    language: "Sprache",
    on: "An",
    off: "Aus",
    controls: "Tasten",
    c_move: "Laufen",
    c_jump: "Springen",
    c_grab: "Festhalten",
    c_pull: "Gummi ziehen",
    c_camera: "Kamera",
    p1: "Spieler 1",
    p2: "Spieler 2",
    mouse: "Maus",
    prompt_kay: "Rutschen",
    prompt_yayli: "Beim Landen springen",
    prompt_atla: "Springen, Partner fliegt",
    prompt_bekle: "Festhalten, gleich fliegst du",
    prompt_vazgec: "Abbrechen",
    prompt_ortak: "Partner muss sich festhalten",
    prompt_birak: "Abspringen",
    paused: "Programm angehalten",
    paused_online: "Menü offen, das Spiel läuft weiter",
    resume: "Weiter",
    checkpoint: "Zur letzten Klammer",
    restart: "Kapitel neu starten",
    tomenu: "Hauptmenü",
    finish: "PAAR KOMPLETT",
    finish_all: "IN DER SCHUBLADE",
    time: "Zeit",
    falls: "Stürze",
    newbest: "Neue Bestzeit!",
    next: "Nächstes Kapitel",
    again: "Noch einmal",
    pg1: "Geschafft",
    pg2: "Unter {x}",
    pg3: "Ohne Sturz",
    dried: "{x} ist trocken und offen.",
    cp: "Klammer sitzt",
    pin: "Dein Mitspieler ist da",
    pout: "Dein Mitspieler ist weg",
    loading: "Wasser läuft ein",
    hint_nav: "Wählen",
    hint_ok: "OK",
    hint_back: "Zurück"
  }
};

// src/knit.js
var G = { A: "01110100011000111111100011000110001", B: "11110100011000111110100011000111110", C: "01111100001000010000100001000001111", D: "11110100011000110001100011000111110", E: "11111100001000011110100001000011111", F: "11111100001000011110100001000010000", G: "01111100001000010011100011000101111", H: "10001100011000111111100011000110001", I: "111010010010010010111", J: "00111000100001000010000101001001100", K: "10001100101010011000101001001010001", L: "10000100001000010000100001000011111", M: "10001110111010110101100011000110001", N: "10001110011010110011100011000110001", O: "01110100011000110001100011000101110", P: "11110100011000111110100001000010000", Q: "01110100011000110001101011001001101", R: "11110100011000111110101001001010001", S: "01111100001000001110000010000111110", T: "11111001000010000100001000010000100", U: "10001100011000110001100011000101110", V: "10001100011000110001100010101000100", W: "10001100011000110101101011101110001", X: "10001100010101000100010101000110001", Y: "10001100010101000100001000010000100", Z: "11111000010001000100010001000011111" }, BASE = { Ç: ["C", "ced"], Ş: ["S", "ced"], İ: ["I", "dot"], Ğ: ["G", "bar"], Ü: ["U", "um"], Ö: ["O", "um"], Ä: ["A", "um"] };
function glyph(ch) {
  let mark = null, b = ch;
  BASE[ch] && ([b, mark] = BASE[ch]);
  let s = G[b];
  if (!s) return { w: 3, px: [] };
  let w = s.length / 7, px = [];
  for (let i = 0; i < s.length; i++) s[i] === "1" && px.push([i % w, 2 + (i / w | 0)]);
  let c = (w - 1) / 2;
  return mark === "dot" && px.push([c, 0]), mark === "um" && px.push([c - 1, 0], [c + 1, 0]), mark === "bar" && px.push([c - 1, 0], [c, 0], [c + 1, 0]), mark === "ced" && px.push([c, 9], [c - 1, 10], [c, 10]), { w, px };
}
function measure(t) {
  let x = 0;
  for (let ch of t) x += glyph(ch).w + 1;
  return x - 1;
}
function shade(hex, k) {
  let n = parseInt(hex.slice(1), 16), f = (v) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`;
}
function stitch(c, x, y, s, h, col, j) {
  let dark = shade(col, 0.62 * j), mid = shade(col, j), hi = shade(col, 1.14 * j);
  for (let d of [-1, 1])
    c.save(), c.translate(x + s / 2 + d * s * 0.235, y + h * 0.55), c.rotate(d * -0.44), c.fillStyle = dark, c.beginPath(), c.ellipse(0, h * 0.07, s * 0.285, h * 0.74, 0, 0, 7), c.fill(), c.fillStyle = mid, c.beginPath(), c.ellipse(0, 0, s * 0.235, h * 0.66, 0, 0, 7), c.fill(), c.strokeStyle = hi, c.lineWidth = s * 0.07, c.beginPath(), c.moveTo(-s * 0.06, -h * 0.4), c.lineTo(-s * 0.06, h * 0.34), c.stroke(), c.restore();
}
function knit(lines, o = {}) {
  let { s = 8, dbl = 2, bg = "#d8371f", fg = "#fff1dc", alt = "#ffc233", alt2 = "#0f4a55", cuff = !0, pad = 4 } = o, h = s * 0.82, tw = Math.max(...lines.map(measure)) * dbl, cols = tw + pad * 2, lh = 11 * dbl, top = cuff ? 11 : 3, bot = cuff ? 11 : 3, rows = top + lines.length * lh + (lines.length - 1) * 0 + bot, grid = new Array(rows * cols).fill(bg), set = (x, y, c2) => {
    x >= 0 && y >= 0 && x < cols && y < rows && (grid[y * cols + x] = c2);
  };
  if (cuff)
    for (let x = 0; x < cols; x++) {
      for (let y0 of [7, rows - 8]) {
        let z = Math.abs(x % 8 - 4);
        set(x, y0 + (z >> 1), alt), z === 4 && set(x, y0 - 1, alt), z === 0 && set(x, y0 + 3, alt);
      }
      x % 4 < 2 && (set(x, rows - 3, alt2), set(x, rows - 2, alt2));
    }
  lines.forEach((t, i) => {
    let x = pad + Math.floor((tw - measure(t) * dbl) * (o.align === "left" ? 0 : 0.5)), y = top + i * lh;
    for (let ch of t) {
      let g = glyph(ch);
      for (let [px, py] of g.px) for (let a = 0; a < dbl; a++) for (let b = 0; b < dbl; b++) set(Math.round(x + px * dbl) + a, y + py * dbl + b, fg);
      x += (g.w + 1) * dbl;
    }
  });
  let m = s * 1.5, cv = document.createElement("canvas");
  cv.width = Math.ceil(cols * s + m * 2), cv.height = Math.ceil(rows * h + m * 2 + h);
  let c = cv.getContext("2d"), r = 7, rnd = () => (r = r * 16807 % 2147483647) / 2147483647, wob = (y) => Math.sin(y * 0.21) * s * 0.22;
  for (let y = rows - 1; y >= 0; y--) for (let x = 0; x < cols; x++) {
    let j = 0.94 + rnd() * 0.1;
    cuff && y < 5 && (j *= x % 4 < 2 ? 1.06 : 0.7), stitch(c, m + x * s + wob(y) * (x / cols - 0.5) * 2, m + y * h + Math.sin(x * 0.16) * h * 0.25, s, h, grid[y * cols + x], j);
  }
  return cv.setAttribute("role", "img"), cv.setAttribute("aria-label", lines.join(" ")), cv;
}

// src/band.js
var Band = class {
  constructor(svg) {
    this.svg = svg;
    let p = () => svg.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "path"));
    this.sh = p(), this.a = p(), this.b = p(), this.sh.setAttribute("class", "band-sh"), this.a.setAttribute("class", "band-a"), this.b.setAttribute("class", "band-b"), this.e = [0, 0, 0, 0].map(() => ({ x: 0, v: 0 })), this.t = null, this.on = !1, this.punch = 0, this.calm = !1;
  }
  target(r, jump) {
    if (!r) {
      this.on = !1, this.svg.style.opacity = 0;
      return;
    }
    let n = [r.left, r.top, r.right, r.bottom];
    (!this.on || jump || this.calm) && this.e.forEach((s, i) => {
      s.x = n[i], s.v = 0;
    }), this.on = !0, this.svg.style.opacity = 1, this.t = n;
  }
  snap() {
    this.punch = 1;
    let [l, t, r, b] = this.e;
    l.v -= 420, r.v += 420, t.v -= 260, b.v += 260;
  }
  update(dt) {
    if (!this.on) return;
    dt = Math.min(dt, 0.033);
    let mx = this.t[0] + this.t[2] - this.e[0].x - this.e[2].x, my = this.t[1] + this.t[3] - this.e[1].x - this.e[3].x, lead = [mx < 0, my < 0, mx > 0, my > 0];
    for (let k = 0; k < 2; k++) this.e.forEach((s, i) => {
      let w2 = lead[i] ? 620 : 250, d2 = lead[i] ? 30 : 19, f = (this.t[i] - s.x) * w2 - s.v * d2;
      s.v += f * dt / 2, s.x += s.v * dt / 2;
    });
    let [l, t, r, b] = this.e.map((s) => s.x), v = this.e.map((s) => Math.max(-26, Math.min(26, s.v * 0.022))), w = r - l, h = b - t, q = Math.max(4, Math.min(h / 2, w / 2, 26)), d = `M${l + q},${t}Q${l + w / 2},${t - v[1]} ${r - q},${t}Q${r},${t} ${r},${t + q}Q${r - v[2]},${t + h / 2} ${r},${b - q}Q${r},${b} ${r - q},${b}Q${l + w / 2},${b - v[3]} ${l + q},${b}Q${l},${b} ${l},${b - q}Q${l - v[0]},${t + h / 2} ${l},${t + q}Q${l},${t} ${l + q},${t}Z`, stretch = Math.max(0, (w + h) / (this.t[2] - this.t[0] + (this.t[3] - this.t[1]) || 1) - 1), lw = Math.max(3, 6.5 - stretch * 3);
    this.sh.setAttribute("d", d), this.a.setAttribute("d", d), this.b.setAttribute("d", d), this.a.style.strokeWidth = lw, this.b.style.strokeWidth = lw * 0.28, this.sh.style.strokeWidth = lw;
  }
};

// src/rehber.js
var clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (x) => x * x * (3 - 2 * x), lerp = (a, b, t) => a + (b - a) * t, seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1), TUS = { tut: [["E"], ["Enter"], ["RT"]], sapan: [["F"], ["Ctrl ▸"], ["LT"]], topla: [["Q"], ["⌫"], ["X"]], zip: [["Space"], ["Shift ▸"], ["A"]], yuru: [["W", "A", "S", "D"], ["↑", "←", "↓", "→"], ["L"]], gec: [["Tab"], ["Tab"], ["Y"]], don: [["R"], ["Del"], ["Back"]] };
function createGuide({ el, t, toast, play, store, K, sock: sock2, colors, device, visible }) {
  let seen = { ...store.get("rehber", {}) }, on = store.get("ipucu", !0) !== !1;
  el.insertAdjacentHTML("beforeend", `<div class="hedef" aria-live="polite"></div>${[0, 1].map(() => '<div class="yon"></div><div class="kart"></div>').join("")}`);
  let box = el.querySelector(".hedef"), yon = [...el.querySelectorAll(".yon")], kart = [...el.querySelectorAll(".kart")];
  yon.forEach((y) => {
    y.style.display = "none", y.innerHTML = `<i><svg viewBox="0 0 20 20"><path d="M10 1l8 13H2z"/></svg></i><span>${K("#ffc233")}</span><b></b>`;
  });
  let bild = el.parentNode.querySelector(".toasts"), alan = { w: 0, b: 0 }, olc = () => {
    alan = { w: box.offsetWidth, b: box.offsetTop + box.offsetHeight }, el.parentNode.style.setProperty("--hedef", (box.classList.contains("on") ? alan.b : 0) + "px");
  };
  new ResizeObserver(olc).observe(box), box.addEventListener("transitionend", olc);
  let g = null, clk = 0, prevClk = 0, sess = null, tipQ = [], lastKey = "", save = () => store.set("rehber", seen), solo = () => g.mode === "solo", who = () => g.mode === "local" ? [0, 1] : [g.active], keys = (a, i) => {
    let L = g.mode === "local", pads = (navigator.getGamepads ? [...navigator.getGamepads()] : []).filter(Boolean).length, p = L ? i ? pads > 0 : pads > 1 && device() === "pad" : device() === "pad";
    return TUS[a][p ? 2 : L && i ? 1 : 0];
  }, dist = () => {
    let [a, b] = g.socks;
    return Math.hypot(a.p[0] - b.p[0], a.p[1] - b.p[1], a.p[2] - b.p[2]);
  }, A = {
    yuru: { k: ["yuru"], s: "yuru", ok: (f) => f.yol > 2.5 },
    zip: { k: ["zip"], s: "zip", ok: (f) => f.zip },
    sapan: { k: ["sapan"], s: "sapan", ok: (f) => f.firla, txt: (i, o) => !solo() && !o.tut && !g.socks[i].sapan ? "r_bekle" : "r_sapan", bar: (i) => g.socks[i].sapan },
    gec: { k: ["gec"], s: "gec", ok: (f) => f.gec, txt: () => "r_gecis" },
    topla: { k: ["topla"], s: "topla", ok: (f) => f.topla, txt: (i, o) => dist() < 1.7 && !g.socks[i].topla ? "r_yakin" : !solo() && !o.tut ? "r_bekle2" : "r_topla" },
    tut: { k: ["tut"], s: "tut", ok: (f, i, o) => f.tuttu && f.oFirla },
    cek: { k: ["tut"], s: "topla", ok: (f) => f.oTopla },
    son: { k: ["don"], s: "hedef", sure: 6, ok: () => !1 }
  }, PLAN = { solo: [["yuru", "zip", "sapan", "gec", "topla", "son"]], cift: [["yuru", "zip", "sapan", "cek", "son"], ["yuru", "zip", "tut", "topla", "son"]] };
  function begin() {
    sess = {
      ch: g.chapter,
      mode: g.mode,
      cp: -1,
      goalT: 0,
      f: [0, 1].map(() => ({ yol: 0 })),
      old: g.socks.map((b) => [...b.p]),
      act: g.active,
      run: on && g.chapter === "camasir-odasi" && !seen.ogretici && g.cp <= 1,
      st: [0, 0],
      stT: [0, 0],
      okT: [0, 0],
      tip: [null, null],
      wasWet: [!1, !1]
    }, kart.forEach((k) => {
      k._k = "", k.classList.remove("on", "tamam");
    });
  }
  let plan = (i) => solo() ? PLAN.solo[0] : PLAN.cift[i];
  function facts(dt) {
    let s = sess;
    if (g.socks.forEach((b, i) => {
      let f = s.f[i], o = g.socks[1 - i], q = s.old[i], m = Math.hypot(b.p[0] - q[0], b.p[2] - q[2]);
      !(b.ucus > 0) && !b.topla && !b.uz && m < 1 && Math.hypot(b.v[0], b.v[2]) > 1 && (f.yol += m), !b.yer && b.v[1] > 3.5 && !(b.ucus > 0) && !b.topla && !b.tut && f.yer && !b.ruzgar && (f.zip = !0), f.yer = b.yer, b.ucus > 1 && (f.firla = !0), o.ucus > 0.2 && b.tut && (f.oFirla = !0), b.tut && (f.tuttu = !0), b.topla ? (f.tt = (f.tt || 0) + dt, f.tt > 0.25 && (f.topla = !0)) : (f.tt && dist() < 1.7 && (f.topla = !0), f.tt = 0), o.topla && (f.oTopla = !0), s.old[i] = [...b.p];
    }), g.active !== s.act && solo() && (s.f.forEach((f) => f.gec = !0), s.run && (s.f[g.active].topla = !1)), s.act = g.active, solo()) {
      let [a, b] = s.f;
      for (let k of ["zip", "firla"]) a[k] = b[k] = a[k] || b[k];
      a.yol = b.yol = Math.max(a.yol, b.yol);
    }
  }
  function end(skip) {
    sess.run = !1, seen.ogretici = 1, save(), skip && toast(t("r_gecildi"));
  }
  let TIP = { kanca: { k: ["tut"], s: "kanca", sure: 9 }, islak: { k: [], s: "islak", sure: 7 }, kuru: { k: [], s: "kuru", sure: 6 } };
  function tips(i, prompt) {
    let b = g.socks[i], s = sess, tp = s.tip[i];
    if (tp)
      return (clk > tp.son || tp.id === "kanca" && b.tut?.g) && (s.tip[i] = null), s.tip[i];
    b.w >= 0.5 && (s.wasWet[i] = !0);
    let yeni = (id) => seen[id] ? !1 : (seen[id] = 1, save(), s.tip[i] = { id, son: clk + TIP[id].sure }, play("ui_open"), !0);
    return b.w >= 0.5 && !b.sapan && !s.okT[i] && yeni("islak") || s.wasWet[i] && b.w < 0.25 && yeni("kuru") || !s.run && prompt === "tutun" && i === g.active && yeni("kanca") ? s.tip[i] : null;
  }
  function card(slot, i, id, def, txt, dots, bar, done) {
    let k = kart[slot], ks = def.k.flatMap((a) => keys(a, i)), key = [id, txt, ks.join(), dots, done].join("|");
    if (k._k !== key) {
      k._k = key;
      let yr = def.k[0] === "yuru" && ks.length === 4;
      k.innerHTML = `<svg class="sahne" viewBox="0 0 260 92"></svg><div class="yz">${ks.length ? `<div class="ks${yr ? " yr" : ""}">${ks.map((x) => `<kbd>${x}</kbd>`).join("")}</div>` : ""}<p>${t(txt)}</p></div><div class="bar"><u></u></div>${dots ? `<div class="dk">${dots}<small>${g.mode !== "local" && device() === "pad" ? "B" : "H"}: ${t("r_gec")}</small></div>` : ""}`, k._s = scene(k.querySelector(".sahne"));
    }
    k.classList.toggle("tamam", !!done), k.classList.add("on"), k.querySelector(".bar").style.opacity = bar ? 1 : 0, k.querySelector(".bar u").style.width = (bar || 0) * 100 + "%", k._s(def.s, clk);
  }
  function steps(i, slot) {
    let s = sess, P2 = plan(i), n = s.st[i], id = P2[n], a = A[id];
    if (!a) return !1;
    let f = s.f[i], o = g.socks[1 - i], age = clk - s.stT[i];
    !s.okT[i] && (a.sure ? age > a.sure : age > 0.9 && a.ok(f, i, o)) && (s.okT[i] = clk, a.sure || play("checkpoint"));
    let done = s.okT[i] && !a.sure;
    if (s.okT[i] && (a.sure || clk - s.okT[i] > 0.8))
      return s.okT[i] = 0, s.st[i]++, s.stT[i] = clk, solo() && (s.st = [s.st[i], s.st[i]], s.stT = [clk, clk]), who().every((w) => s.st[w] >= plan(w).length) && end(), steps(i, slot);
    let dots = P2.map((_, k) => `<i class="${k < n || k === n && done ? "d" : k === n ? "c" : ""}"></i>`).join("");
    return card(slot, i, id, a, a.txt ? a.txt(i, o) : "r_" + id, dots, a.bar?.(i), done), !0;
  }
  function goalLine() {
    let s = sess, n = (g.checkpoints || [])[g.cp], id = n ? n.id : "son", key = g.chapter + "|" + g.cp + "|" + t("r_hedef");
    if (key !== lastKey || s.cp < 0) {
      lastKey = key, s.cp = g.cp, s.goalT = clk;
      let h = t("h_" + g.chapter + "_" + id), m = h.startsWith("h_") ? t("r_izle") : h;
      box.innerHTML = `<span>${t("r_hedef")}</span> ${m}`, box.classList.remove("yeni"), box.offsetWidth, box.classList.add("yeni");
    }
    box.classList.contains("on") !== (on && !g.over) && (box.classList.toggle("on", on && !g.over), olc()), box.classList.toggle("kucuk", clk - s.goalT > 7), bild.firstChild && olc();
  }
  function marker(slot, i) {
    let y = yon[slot], n = (g.checkpoints || [])[g.cp] || g.goal, cam = g.cameras[i];
    if (!n || !cam || g.over || g.intro || !on) {
      y.style.display = "none";
      return;
    }
    let b = g.socks[i], d = Math.hypot(n.c[0] - b.p[0], n.c[1] - b.p[1], n.c[2] - b.p[2]);
    if (d < 2.2) {
      y.style.display = "none";
      return;
    }
    let m = cam.matrixWorldInverse.elements, P2 = cam.projectionMatrix.elements, [x, z0, z] = [n.c[0], n.c[1] + (n === g.goal ? 0 : 0.4), n.c[2]], vx = m[0] * x + m[4] * z0 + m[8] * z + m[12], vy = m[1] * x + m[5] * z0 + m[9] * z + m[13], vz = m[2] * x + m[6] * z0 + m[10] * z + m[14], w = Math.max(0.01, Math.abs(vz)), nx = P2[0] * vx / w, ny = P2[5] * vy / w, ark = vz > -0.05, L = g.mode === "local", W = el.clientWidth, H = el.clientHeight, hw = L ? W / 2 : W, x0 = L && slot ? W / 2 : 0, mx = 1 - Math.max(11, Math.min(W * 0.01, H * 0.017778)) * 12.6 / hw, yu = 1 - 230 / H, ya = -1 + (kart[slot].classList.contains("on") ? 2 * (kart[slot].offsetHeight + 58) : 330) / H;
    if (ark) {
      let q = Math.hypot(nx, ny) || 1;
      nx = nx / q * 3, ny = -Math.abs(ny / q) * 0.4;
    }
    let dis = ark || Math.abs(nx) > mx || ny > yu || ny < ya, px = nx, py = ny;
    dis && (px = clamp(nx, -mx, mx), py = clamp(ny, ya, yu)), y.style.display = "", y.classList.toggle("dis", dis);
    let X = x0 + (px + 1) / 2 * hw, Y = (1 - py) / 2 * H;
    Math.abs(X - W / 2) < alan.w / 2 + y.offsetWidth / 2 + 8 && (Y = Math.max(Y, alan.b + y.offsetHeight * 1.12 + 8)), y.style.opacity = bild.children.length && Math.abs(X - W / 2) < W * 0.16 && Y - y.offsetHeight < alan.b + W * 0.05 ? 0 : 1, y.style.transform = `translate(${X}px,${Y}px) translate(-50%,-100%)`, dis && (y.firstChild.style.transform = `rotate(${Math.atan2(nx - px || 1e-6 * nx, ny - py)}rad)`);
    let cm = d * 10, tx = cm < 100 ? Math.round(cm / 5) * 5 + " cm" : (cm / 100).toFixed(1).replace(".", t("ondalik")) + " m";
    y._t !== tx && (y.lastChild.textContent = y._t = tx);
  }
  function scene(svg) {
    let c = colors(), peg = K("#ffc233").replace(/<\/?svg[^>]*>/g, "");
    svg.innerHTML = `<path class="z" d="M4 84H256" stroke="#22303a" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/><path class="z2" stroke="#22303a" stroke-opacity=".5" stroke-width="5" stroke-linecap="round" fill="none"/><path class="nk" fill="none" stroke="#22303a" stroke-opacity=".45" stroke-width="3" stroke-dasharray="1 8" stroke-linecap="round"/><path class="l" fill="none" stroke-linecap="round"/>${[1, 0].map((i) => `<g class="c${i}"><path d="${sock2}" fill="${c[i]}" stroke="#22303a" stroke-width="4"/><rect x="8" y="2" width="26" height="11" fill="#fff1dc" stroke="#22303a" stroke-width="3"/><path class="su" fill="#2f9fc4" opacity="0" d="M10 40h24q3 9 17 10 11 3 9 12-2 8-14 8H28Q11 70 10 50z"/><circle cx="17" cy="26" r="5" fill="#fff"/><circle cx="29" cy="26" r="5" fill="#fff"/><circle cx="18.500" cy="26.500" r="2.500"/><circle cx="30.500" cy="26.500" r="2.500"/></g>`).join("")}<g class="mn"><g transform="scale(.8)">${peg}</g></g><circle class="hl" r="9" fill="none" stroke="#e9a800" stroke-width="4"/>`;
    let q = (x) => svg.querySelector(x), E = { a: q(".c0"), b: q(".c1"), l: q(".l"), z2: q(".z2"), nk: q(".nk"), mn: q(".mn"), hl: q(".hl"), sa: q(".c0 .su") }, put = (e, x, y, o = {}) => {
      let sx = (o.f ? -1 : 1) * 0.62 * (o.sx || 1), sy = 0.62 * (o.sy || 1);
      e.setAttribute("transform", `translate(${x} ${y}) rotate(${o.r || 0}) scale(${sx} ${sy}) translate(-24 -74)`), e.style.opacity = o.o ?? 1;
    };
    return (name, now) => {
      let a = [70, 84, {}], b = [176, 84, { f: 1 }], z = "", nk = "", mn = null, hl = null, ger = 0, su = 0, T2 = (n) => now % n / n;
      if (name === "yuru") {
        let u = T2(3);
        a = [u < 0.5 ? lerp(48, 120, ease(u * 2)) : lerp(120, 48, ease(u * 2 - 1)), 84 - Math.abs(Math.sin(now * 9)) * 5, { f: u >= 0.5 }];
      } else if (name === "zip") {
        let u = T2(1.3), h = seg(u, 0.2, 0.8);
        a = [84, 84 - Math.sin(h * Math.PI) * 34, { sy: u < 0.2 ? 1 - 0.22 * Math.sin(u / 0.2 * 3.14) : 1 }];
      } else if (name === "sapan") {
        z = "M206 44H250";
        let u = T2(3.2);
        if (u < 0.45) {
          let k = ease(u / 0.45);
          a = [lerp(98, 34, k), 84, { r: -16 * k, sx: 1 + 0.1 * k }], ger = k, nk = "M70 60Q150 -34 226 34";
        } else if (u < 0.72) {
          let k = (u - 0.45) / 0.27;
          a = [lerp(34, 226, k), 84 - 40 * k - Math.sin(k * Math.PI) * 42, { r: -16 + 376 * k }];
        } else a = [226, 44, { sy: 1 - 0.2 * Math.sin(seg(u, 0.72, 0.8) * 3.14), f: 1 }];
        b = [128, 84, {}], mn = [118, 30];
      } else if (name === "gec") {
        let u = T2(2.4) < 0.5;
        a = [70, 84 - (u ? Math.abs(Math.sin(now * 6)) * 6 : 0), { o: u ? 1 : 0.5 }], b = [186, 84 - (u ? 0 : Math.abs(Math.sin(now * 6)) * 6), { f: 1, o: u ? 0.5 : 1 }], hl = [u ? 70 : 186, 22];
      } else if (name === "topla") {
        z = "M170 42H250", b = [212, 42, { f: 1 }];
        let u = T2(2.6), k = ease(seg(u, 0.3, 0.75));
        a = [lerp(52, 180, k), lerp(84, 42, k) - Math.sin(k * 3.14) * 10, { r: k > 0 && k < 1 ? 24 : 0 }], ger = u < 0.3 ? 0.7 : 0.7 * (1 - k);
      } else if (name === "tut") {
        let u = 0.5 + 0.5 * Math.sin(now * 2.4);
        a = [176, 84, {}], b = [lerp(120, 46, u), 84, { r: -14 * u }], ger = u, mn = [166, 30];
      } else if (name === "kanca") {
        hl = [130, 14];
        let r2 = Math.sin(now * 2.6) * 9;
        a = [130 + r2 * 0.4, 74, { r: r2 }], b = [214, 84, { f: 1 }];
      } else if (name === "islak")
        su = 1, a = [92, 84, { sx: 1.12, sy: 0.93 + 0.03 * Math.sin(now * 4) }], b = [196, 84 - Math.abs(Math.sin(now * 5)) * 9, { f: 1 }], mn = [82, 34];
      else if (name === "kuru") {
        let u = T2(2);
        a = [lerp(40, 150, u), 84 - Math.sin(u * 3.14) * 52, { r: u * 14 }], b = [214, 84, { f: 1 }];
      } else {
        let y = Math.abs(Math.sin(now * 7));
        a = [lerp(30, 58, 0.5 + 0.5 * Math.sin(now)), 84 - y * 5, {}], b = [a[0] + 66, 84 - Math.abs(Math.sin(now * 7 + 1)) * 5, {}], mn = [212, 40 + Math.sin(now * 3) * 5];
      }
      put(E.a, ...a), put(E.b, ...b), E.sa.setAttribute("opacity", su * 0.8);
      let w = (v) => {
        let q2 = (v[2].r || 0) * Math.PI / 180;
        return [v[0] + Math.sin(q2) * 22, v[1] - Math.cos(q2) * 22];
      }, [p, r] = [w(a), w(b)], L = Math.hypot(p[0] - r[0], p[1] - r[1]), sg = Math.max(0, 34 - L * 0.12) * (1 - ger);
      E.l.setAttribute("d", `M${p}Q${(p[0] + r[0]) / 2} ${(p[1] + r[1]) / 2 + sg} ${r}`), E.l.style.stroke = ger > 0.75 ? "#f0a500" : "#e23f28", E.l.style.strokeWidth = 6 - ger * 2.5, E.z2.setAttribute("d", z || "M0 0"), E.z2.style.opacity = z ? 1 : 0, E.nk.setAttribute("d", nk || "M0 0"), E.nk.style.opacity = nk ? 1 : 0, E.mn.style.display = mn ? "" : "none", mn && E.mn.setAttribute("transform", `translate(${mn[0]} ${mn[1] - 14})`), E.hl.style.display = hl ? "" : "none", hl && (E.hl.setAttribute("cx", hl[0]), E.hl.setAttribute("cy", hl[1]));
    };
  }
  function hide() {
    kart.forEach((k) => k.classList.remove("on")), yon.forEach((y) => {
      y.style.display = "none";
    }), box.classList.remove("on"), olc();
  }
  return {
    tick(dt) {
      visible() && (clk += dt);
    },
    frame(s, prompt) {
      if (g = s, !sess || sess.ch !== g.chapter || g.cp < sess.cp) begin();
      else if (sess.mode !== g.mode) {
        let r = sess.run;
        begin(), sess.run = r && g.mode !== "solo";
      }
      let dt = clamp(clk - prevClk, 0, 0.1);
      prevClk = clk, goalLine();
      let w = who();
      kart[1].classList.toggle("sag", !0), el.classList.toggle("ikili", g.mode === "local"), !on || g.over ? kart.forEach((k) => k.classList.remove("on")) : (facts(dt), g.intro ? (sess.stT = [clk, clk], kart.forEach((k) => k.classList.remove("on"))) : w.forEach((i, slot) => {
        let tp = tips(i, prompt), v = !0;
        tp ? (card(slot, i, tp.id, TIP[tp.id], "r_" + tp.id, "", 0, !1), sess.run && (sess.stT[i] += dt)) : v = sess.run && steps(i, slot), v || kart[slot].classList.remove("on");
      }), w.length < 2 && kart[1].classList.remove("on")), w.forEach((i, slot) => marker(slot, i)), w.length < 2 && (yon[1].style.display = "none");
    },
    // öğretici aynı şeyi anlatırken küçük tuş ipucu susar
    get teaching() {
      return !!(sess && on && g.intro) || !!(sess && on && kart.some((k) => k.classList.contains("on")));
    },
    get step() {
      return sess?.run ? plan(who()[0])[sess.st[who()[0]]] : null;
    },
    get tip() {
      return sess?.tip.map((x) => x?.id || null);
    },
    skip() {
      return sess?.run && on ? (end(!0), !0) : !1;
    },
    reset() {
      sess = null, lastKey = "", hide();
    },
    get on() {
      return on;
    },
    set on(v) {
      if (on = v, store.set("ipucu", v), v) {
        for (let k in seen) delete seen[k];
        save();
      } else hide();
      sess && (lastKey = ""), v && g && sess && begin();
    }
  };
}

// src/surat.js
var lerp2 = (a, b, t) => a + (b - a) * t, clamp2 = (v, a, b) => Math.max(a, Math.min(b, v)), seg2 = (t, a, b) => (t = clamp2((t - a) / (b - a), 0, 1), t * t * (3 - 2 * t)), INK = "#1b1420", KR = "#fff1dc", RAHAT = { ry: 4.4, rx: 5.6, b: 2.9, ky: 16.8, ke: -0.6, w: 5.5, u: 4.6, a: 4.6 }, IKIN = { ry: 4.6, rx: 6.2, b: 2.5, ky: 20.2, ke: 3.2, w: 8.8, u: -8, a: 8 }, PANIK = { ry: 7.6, rx: 6.9, b: 1.7, ky: 13.6, ke: -3.4, w: 6.6, u: -7, a: 11 }, SIKI = { ry: 5.8, rx: 6.6, b: 1.9, ky: 17.4, ke: 3.6, w: 9.8, u: -11, a: 12 }, mix = (p, q, t) => {
  let o = {};
  for (let k in p) o[k] = lerp2(p[k], q[k], t);
  return o;
};
function createFace(g, i) {
  let X = [16.6, 30.4], MY = 41.5;
  g.innerHTML = `${[0, 1].map((n) => `<ellipse class="g" fill="#fff" stroke="${INK}" stroke-width="1.2" cx="${X[n]}" cy="27"/><circle class="b" fill="${INK}"/>`).join("")}<path class="kk" fill="none" stroke="${KR}" stroke-width="5.4" stroke-linecap="round"/><path class="k" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/><path class="ak" fill="${KR}" stroke="${KR}" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path class="a" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path class="di" fill="none" stroke="${INK}" stroke-width="1.3"/><path class="dl" fill="#f2694f"/>${[0, 1].map(() => '<path class="t" d="M0-5Q4.600 1.200 0 4 -4.600 1.200 0-5z" fill="#bff0ff" stroke="#2f7f9c" stroke-width="1"/>').join("")}`;
  let all = (q2) => [...g.querySelectorAll(q2)], [G2, B, T2] = [all(".g"), all(".b"), all(".t")], q = (s2) => g.querySelector(s2), kk = q(".kk"), ka = q(".k"), ak = q(".ak"), ag = q(".a"), di = q(".di"), dl = q(".dl"), k = 0, s = 0, son = 0, kirp = 1 + i * 1.3;
  return (hedef, { grip = !1 } = {}) => {
    let now = performance.now() / 1e3, dt = clamp2(now - son, 0, 0.05);
    son = now, k += (hedef - k) * (1 - Math.exp(-dt * (hedef > k ? 14 : 5))), s += ((grip ? 1 : 0) - s) * (1 - Math.exp(-dt * 8));
    let p1 = seg2(k, 0.12, 0.5), p2 = seg2(k, 0.55, 0.95), f = mix(mix(RAHAT, IKIN, p1), mix(PANIK, SIKI, s), p2);
    kirp -= dt, kirp < -0.13 && (kirp = 2 + Math.random() * 3);
    let goz = kirp < 0 && p2 < 0.3 ? 0.12 : 1, tr = p1 * 0.35 + p2 * 1.1, jx = Math.sin(now * 47 + i) * tr, jy = Math.cos(now * 61 + i * 2) * tr * 0.7;
    g.setAttribute("transform", `translate(${jx.toFixed(2)} ${jy.toFixed(2)})`), G2.forEach((e, n) => {
      e.setAttribute("rx", f.rx), e.setAttribute("ry", Math.max(0.6, f.ry * goz)), B[n].setAttribute("cx", X[n] + lerp2(1.5, 2.3, p1) * (1 - p2 * 0.55)), B[n].setAttribute("cy", 27 + lerp2(0.8, 0, p1)), B[n].setAttribute("r", Math.min(f.b, f.ry * goz));
    });
    let [l, r] = X, d = `M${l - 5} ${f.ky - f.ke / 2}L${l + 4.5} ${f.ky + f.ke / 2}M${r - 4.5} ${f.ky + f.ke / 2}L${r + 5} ${f.ky - f.ke / 2}`;
    kk.setAttribute("d", d), ka.setAttribute("d", d);
    let c = 23.5, x0 = c - f.w, x1 = c + f.w, y = MY - lerp2(1.5, 0, p1), m = `M${x0} ${y}Q${c} ${y + f.u} ${x1} ${y}Q${c} ${y + f.a} ${x0} ${y}Z`;
    ak.setAttribute("d", m), ag.setAttribute("d", m);
    let dis = p1 * (1 - p2 * (1 - s));
    ag.setAttribute("fill", dis > 0.5 ? "#fff" : "#5a1220");
    let z = `M${x0 + 1} ${y}H${x1 - 1}`;
    for (let n = -2; n <= 2; n++) z += `M${c + n * f.w * 0.34} ${y - 2.6}v5.2`;
    di.setAttribute("d", z), di.style.opacity = dis > 0.5 ? 1 : 0;
    let dil = p2 * (1 - s);
    dl.style.opacity = dil > 0.6 ? 1 : 0, dl.setAttribute("d", `M${c - 3.6} ${y + f.a * 0.42}Q${c} ${y + f.a * 0.12} ${c + 3.6} ${y + f.a * 0.42}Q${c} ${y + f.a * 0.56} ${c - 3.6} ${y + f.a * 0.42}Z`), T2.forEach((e, n) => {
      let u = (now * 1.5 + n * 0.5) % 1, o = seg2(k, 0.6, 0.85) * Math.sin(u * Math.PI);
      e.style.opacity = o, e.setAttribute("transform", `translate(${n ? 41 + u * 6 : 3 - u * 6} ${17 - Math.sin(u * 2.4) * 8 + u * 9})`);
    });
  };
}

// src/tekrar.js
var halka = (x, c, a, b) => {
  x.fillStyle = c, x.fillRect(a, 0, b, 64);
}, orgu = (x, c = "#0002") => {
  x.strokeStyle = c, x.lineWidth = 2;
  for (let i = 0; i < 64; i += 6) for (let j = 0; j < 64; j += 16)
    x.beginPath(), x.moveTo(i, j), x.lineTo(i + 4, j + 8), x.lineTo(i, j + 16), x.stroke();
}, LASTIK = [
  { id: "klasik", ciz(x) {
    halka(x, "#fff4e2", 0, 64), halka(x, "#ff7a59", 0, 22), halka(x, "#3f6fb5", 38, 9), orgu(x);
  } },
  { id: "seker", dugme: 3, ciz(x) {
    halka(x, "#fffaf3", 0, 64);
    for (let [c, k, w] of [["#e3263b", 0, 20], ["#2f9e5b", 31, 6]]) {
      x.fillStyle = c;
      for (let o = -128; o <= 128; o += 64)
        x.beginPath(), x.moveTo(o + k, 0), x.lineTo(o + k + w, 0), x.lineTo(o + k + w + 64, 64), x.lineTo(o + k + 64, 64), x.fill();
    }
  } },
  { id: "mezura", mandal: 3, ciz(x) {
    halka(x, "#ffd23f", 0, 64), x.fillStyle = "#22303a";
    for (let i = 0; i < 8; i++) {
      let h = i ? i === 4 ? 22 : 13 : 34;
      x.fillRect(i * 8, 0, 2.6, h), x.fillRect(i * 8, 64 - h, 2.6, h);
    }
    halka(x, "#e23f28", 20, 0), x.fillStyle = "#e23f28", x.fillRect(0, 29, 64, 6);
  } },
  { id: "isik", dugme: 8, isik: 1, ciz(x) {
    halka(x, "#0f3b2c", 0, 64), orgu(x, "#0008"), [["#ff4d4d", 8, 14], ["#ffd84d", 24, 46], ["#4dd2ff", 40, 14], ["#ff8ad8", 56, 46]].forEach(([c, a, b]) => {
      let g = x.createRadialGradient(a, b, 1, a, b, 11);
      g.addColorStop(0, "#fff"), g.addColorStop(0.35, c), g.addColorStop(1, "#0f3b2c00"), x.fillStyle = g, x.beginPath(), x.arc(a, b, 11, 0, 7), x.fill();
    });
  } },
  { id: "gokkusagi", mandal: 8, ciz(x) {
    ["#ef4136", "#f98e2b", "#ffd23f", "#3fae5a", "#2f8fd0", "#7a4fc9"].forEach((c, i) => halka(x, c, i * 10.67, 10.8)), orgu(x, "#0001");
  } },
  { id: "altin", mandal: 12, metal: 1, ciz(x) {
    let g = x.createLinearGradient(0, 0, 64, 0);
    [[0, "#8a5a08"], [0.18, "#ffe08a"], [0.32, "#fff7d6"], [0.5, "#e0a21b"], [0.72, "#ffe9a8"], [1, "#8a5a08"]].forEach((a) => g.addColorStop(...a)), x.fillStyle = g, x.fillRect(0, 0, 64, 64), orgu(x, "#6b420544");
  } }
], resim = {};
function ornek(id) {
  if (!resim[id]) {
    let c = document.createElement("canvas");
    c.width = c.height = 64, LASTIK.find((l) => l.id === id).ciz(c.getContext("2d")), resim[id] = c.toDataURL();
  }
  return resim[id];
}
var DUGME = (renk = "#f0452b") => `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="${renk}"/><circle cx="16" cy="16" r="10.500" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2.500"/><g fill="#22303a"><circle cx="12.500" cy="12.500" r="2.200"/><circle cx="19.500" cy="12.500" r="2.200"/><circle cx="12.500" cy="19.500" r="2.200"/><circle cx="19.500" cy="19.500" r="2.200"/></g><path d="M12.500 12.500l7 7M19.500 12.500l-7 7" stroke="#fff1dc" stroke-width="1.700"/></svg>`, DRENK = ["#f0643f", "#ffc233", "#2f8f9d"];
function createReplay({ THREE, t, toast, play, store, prog, save, fmt: fmt2 }) {
  prog.dugme ??= {}, prog.toplam ??= {}, prog.imza ??= {}, prog.ara ??= {}, prog.lastikler ??= ["klasik"];
  let tur = null, sure = 0, bekle = !1, hayaletAcik = store.get("hayalet-acik", !0) !== !1, topDugme = () => Object.values(prog.dugme).reduce((a, b) => a + b.length, 0), topMandal = () => Object.values(prog.pegs).reduce((a, b) => a + b.filter(Boolean).length, 0), kalan = (l) => Math.max(0, (l.dugme || 0) - topDugme(), (l.mandal || 0) - topMandal()), acikMi = (l) => kalan(l) === 0 || prog.lastikler.includes(l.id), secili = () => {
    let l = LASTIK.find((l2) => l2.id === store.get("lastik", "klasik"));
    return l && acikMi(l) ? l : LASTIK[0];
  }, imza = (m) => JSON.stringify([...(m.checkpoints || []).map((c) => c.c), m.goal?.c].map((c) => c && c.map((v) => Math.round(v))));
  function giydir(o) {
    let l = secili(), mt = o?.o?.material, map = mt?.map, c = map?.image;
    if (!c?.getContext || l.id === "klasik") return;
    let x = c.getContext("2d");
    x.clearRect(0, 0, c.width, c.height), x.save(), x.scale(c.width / 64, c.height / 64), l.ciz(x), x.restore(), map.needsUpdate = !0, l.isik && (mt.emissive.set("#ffffff"), mt.emissiveMap = map, mt.emissiveIntensity = 0.9), l.metal && (mt.metalness = 0.55, mt.roughness = 0.32), mt.needsUpdate = !0;
  }
  let paket = (a) => {
    let u = new Uint8Array(Int16Array.from(a).buffer), s = "";
    for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192));
    return btoa(s);
  }, ac = (s) => {
    let b = atob(s), u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return new Int16Array(u.buffer);
  };
  function hayaletKur(scene, d) {
    let s = new THREE.Shape(), p = (x, y) => [(x - 21) * 0.0208, (74 - y) * 0.0208];
    s.moveTo(...p(8, 2)), s.lineTo(...p(34, 2)), s.lineTo(...p(34, 42)), s.bezierCurveTo(...p(37, 49), ...p(45, 50), ...p(51, 50)), s.bezierCurveTo(...p(64, 52), ...p(64, 60), ...p(62, 64)), s.bezierCurveTo(...p(58, 74), ...p(52, 74), ...p(46, 74)), s.lineTo(...p(28, 74)), s.bezierCurveTo(...p(8, 72), ...p(8, 60), ...p(8, 50));
    let g = new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: !0, bevelSize: 0.07, bevelThickness: 0.1, bevelSegments: 3, curveSegments: 8, steps: 1 });
    g.translate(0, 0.07, -0.17), g.rotateY(-Math.PI / 2);
    let m = [0, 1].map(() => {
      let mt = new THREE.MeshBasicMaterial({ color: "#bfefff", transparent: !0, opacity: 0, depthWrite: !1, fog: !0 }), o = new THREE.Mesh(g, mt);
      return o.renderOrder = 6, o.visible = !1, scene.add(o), o;
    }), lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(6), 3));
    let li = new THREE.Line(lg, new THREE.LineBasicMaterial({ color: "#bfefff", transparent: !0, opacity: 0.35, depthWrite: !1 }));
    return li.frustumCulled = !1, li.visible = !1, scene.add(li), { d, m, li, g };
  }
  function hayaletOyna(s) {
    let h = tur.h;
    if (!h) return;
    let f = sure * 8, i = Math.floor(f), u = f - i, n = h.d.length / 8, var_ = hayaletAcik && i < n - 1 && !s.over, en = 1;
    if (h.m.forEach((o, k) => {
      if (o.visible = var_, !var_) return;
      let a = i * 8 + k * 4, b = a + 8, D = h.d, atla = Math.hypot(D[a] - D[b], D[a + 1] - D[b + 1], D[a + 2] - D[b + 2]) > 400, w = atla ? 0 : u;
      o.position.set((D[a] + (D[b] - D[a]) * w) / 100, (D[a + 1] + (D[b + 1] - D[a + 1]) * w) / 100, (D[a + 2] + (D[b + 2] - D[a + 2]) * w) / 100);
      let dy = (D[b + 3] - D[a + 3]) / 1e3;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy)), o.rotation.y = D[a + 3] / 1e3 + dy * w;
      let yakin = Math.min(...s.socks.map((q) => Math.hypot(q.p[0] - o.position.x, q.p[1] - o.position.y, q.p[2] - o.position.z)), ...s.cameras.map((c) => c.position.distanceTo(o.position) - 1)), op = Math.max(0, Math.min(1, (yakin - 1) / 2.5));
      o.material.opacity = 0.42 * op, o.visible = op > 0.01, en = Math.min(en, op);
    }), h.li.visible = var_ && en > 0.01, h.li.visible) {
      let p = h.li.geometry.attributes.position;
      h.m.forEach((o, k) => p.setXYZ(k, o.position.x, o.position.y + 0.8, o.position.z)), p.needsUpdate = !0, h.li.material.opacity = 0.35 * en;
    }
  }
  function birak() {
    let h = tur?.h;
    h && (h.g.dispose(), h.m.forEach((o) => o.material.dispose()), h.li.geometry.dispose(), h.li.material.dispose());
  }
  return {
    start({ chapter, map = {}, scene, elastic, found } = {}) {
      birak();
      let im = imza(map), eski = prog.imza[chapter], P2 = map.pickups || [];
      sure = 0, bekle = !1, eski !== im && (prog.best[chapter] && (delete prog.best[chapter], toast(t("t_degisti"))), delete prog.ara[chapter], store.del("hayalet-" + chapter)), prog.imza[chapter] = im, prog.toplam[chapter] = P2.length;
      let var_ = (prog.dugme[chapter] || []).filter((id) => P2.some((q) => q.id === id));
      for (let id of var_) {
        found?.add?.(id);
        let o = map.group?.getObjectByName?.(id);
        o && (o.visible = !1);
      }
      save(), giydir(elastic);
      let h = null;
      if (scene && prog.best[chapter]) try {
        let k = store.get("hayalet-" + chapter, null);
        k?.i === im && (h = hayaletKur(scene, ac(k.d)));
      } catch {
      }
      tur = { ch: chapter, P: P2, im, cp: null, ara: {}, kayit: [], h, yeni: [] };
    },
    pickup(id) {
      if (!tur) return;
      let L = prog.dugme[tur.ch] ??= [];
      L.includes(id) || (L.push(id), tur.yeni.push(id), save());
      let n = L.filter((x) => tur.P.some((q) => q.id === x)).length;
      toast(t("t_dugme", n + " / " + tur.P.length));
    },
    checkpoint() {
      bekle = !0;
    },
    time(s) {
      sure = s;
    },
    frame(s) {
      if (!(!tur || tur.ch !== s.chapter)) {
        if (tur.cp === null && (tur.cp = s.cp), s.cp > tur.cp && (tur.cp = s.cp, tur.ara[s.cp] = sure), bekle) {
          bekle = !1;
          let e = prog.ara[tur.ch]?.[s.cp], f = e == null ? null : sure - e;
          toast(t("cp") + (f == null ? "" : `  ${f <= 0 ? "−" : "+"}${Math.abs(f).toFixed(1).replace(".", t("ondalik"))} ${t("sn")}`), f == null ? "" : f <= 0 ? "iyi" : "kotu");
        }
        if (!s.over && s.socks) {
          let K = tur.kayit, n = Math.floor(sure * 8);
          for (; K.length / 8 <= n && K.length / 8 < 7200; ) for (let b of s.socks) K.push(...b.p.map((v) => Math.max(-32e3, Math.min(32e3, Math.round(v * 100)))), Math.round(Math.atan2(Math.sin(b.yaw || 0), Math.cos(b.yaw || 0)) * 1e3));
        }
        hayaletOyna(s);
      }
    },
    // yeni rekorda tur saklanır
    rekor(ch) {
      !tur || tur.ch !== ch || (prog.ara[ch] = tur.ara, prog.imza[ch] = tur.im, tur.kayit.length && store.set("hayalet-" + ch, { i: tur.im, d: paket(tur.kayit) }));
    },
    dugme(ch) {
      let n = prog.toplam[ch] || 0, P2 = tur?.ch === ch ? tur.P : null, L = prog.dugme[ch] || [];
      return { top: n, var: Math.min(n, P2 ? L.filter((x) => P2.some((q) => q.id === x)).length : L.length), liste: P2?.map((q) => ({ id: q.id, ad: q.ad, var: L.includes(q.id), yeni: tur.yeni.includes(q.id) })) };
    },
    lastikler: () => LASTIK.map((l) => ({ ...l, acik: acikMi(l), kalan: kalan(l), yeni: acikMi(l) && !prog.lastikler.includes(l.id), sec: secili().id === l.id })),
    gorundu(id) {
      prog.lastikler.includes(id) || (prog.lastikler.push(id), save());
    },
    tak(id) {
      let l = LASTIK.find((l2) => l2.id === id);
      return !l || !acikMi(l) ? !1 : (store.set("lastik", id), !0);
    },
    get hayalet() {
      return hayaletAcik;
    },
    set hayalet(v) {
      hayaletAcik = v, store.set("hayalet-acik", v);
    },
    secili,
    get tur() {
      return tur;
    }
  };
}

// src/art.js
var P = { petrol: "#0f4a55", deep: "#0a333c", red: "#e23f28", mus: "#ffc233", cream: "#fff1dc", pink: "#ff9fb0", sky: "#8fd3e0", blue: "#2f7fc4", dust: "#b9a6c9", wood: "#b5653a" };
function sockPath(c, x, y, s, rot, flip) {
  c.save(), c.translate(x, y), c.rotate(rot || 0), c.scale(flip ? -s : s, s), c.beginPath(), c.moveTo(-20, -60), c.lineTo(20, -60), c.lineTo(20, 8), c.bezierCurveTo(24, 20, 52, 18, 56, 38), c.bezierCurveTo(58, 58, 40, 62, 20, 60), c.bezierCurveTo(-4, 58, -20, 48, -21, 24), c.closePath(), c.restore();
}
function sock(c, x, y, s, rot, flip, col, cuff) {
  sockPath(c, x, y, s, rot, flip), c.fillStyle = col, c.fill(), c.save(), c.clip(), c.translate(x, y), c.rotate(rot || 0), c.scale(flip ? -s : s, s), c.fillStyle = cuff, c.fillRect(-30, -62, 60, 16), c.fillRect(-30, -38, 60, 6), c.beginPath(), c.ellipse(56, 42, 17, 26, 0, 0, 7), c.fill(), c.restore(), c.save(), c.translate(x, y), c.rotate(rot || 0), c.scale(flip ? -s : s, s), c.fillStyle = "#fff";
  for (let ex of [2, 17])
    c.beginPath(), c.arc(ex, -14, 7.5, 0, 7), c.fill();
  c.fillStyle = "#1b1420";
  for (let ex of [4.5, 19.5])
    c.beginPath(), c.arc(ex, -14, 3.8, 0, 7), c.fill();
  c.strokeStyle = "#1b1420", c.lineWidth = 2.6, c.lineCap = "round", c.beginPath(), c.arc(11, -3, 5.5, 0.2, 2.9), c.stroke(), c.restore();
}
function band(c, x1, y1, x2, y2, sag, w = 11) {
  c.strokeStyle = P.red, c.lineWidth = w, c.lineCap = "round", c.beginPath(), c.moveTo(x1, y1), c.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag, x2, y2), c.stroke();
}
var art = [
  (c) => {
    c.fillStyle = P.mus, c.fillRect(0, 0, 900, 1160), c.fillStyle = "#f6b01f";
    for (let i = 0; i < 12; i++)
      c.save(), c.translate(450, 650), c.rotate(i * Math.PI / 6), c.beginPath(), c.moveTo(0, 0), c.lineTo(-90, -1200), c.lineTo(90, -1200), c.fill(), c.restore();
    let cir = (r, f) => {
      c.fillStyle = f, c.beginPath(), c.arc(450, 650, r, 0, 7), c.fill();
    };
    cir(372, P.petrol), cir(338, P.cream), cir(280, P.deep), c.save(), c.beginPath(), c.arc(450, 650, 280, 0, 7), c.clip(), c.fillStyle = "#174f5c";
    for (let a = 0; a < 6; a++) for (let r = 60; r < 280; r += 44) for (let k = 0; k < r / 7; k++) {
      let t = k / (r / 7) * 6.283 + a;
      c.beginPath(), c.arc(450 + Math.cos(t) * r, 650 + Math.sin(t) * r, 5, 0, 7), c.fill();
    }
    c.fillStyle = P.sky, c.beginPath(), c.moveTo(100, 760);
    for (let x = 100; x <= 800; x += 10) c.lineTo(x, 760 + Math.sin(x / 48) * 20);
    c.lineTo(800, 1e3), c.lineTo(100, 1e3), c.fill(), c.fillStyle = P.cream;
    for (let [x, y, r] of [[250, 770, 38], [310, 790, 26], [610, 775, 44], [670, 760, 28], [560, 795, 22], [350, 770, 17]])
      c.beginPath(), c.arc(x, y, r, 0, 7), c.fill();
    c.restore(), band(c, 395, 690, 640, 320, 40), sock(c, 370, 730, 2.3, -0.25, !0, P.pink, P.cream), sock(c, 660, 300, 2.5, 0.5, !1, P.blue, P.cream);
  },
  (c) => {
    c.fillStyle = P.sky, c.fillRect(0, 0, 900, 1160), c.fillStyle = "#fff6e6";
    for (let [x, y, r] of [[180, 300, 70], [260, 280, 95], [350, 310, 65], [640, 520, 60], [720, 500, 85], [800, 530, 55]])
      c.beginPath(), c.arc(x, y, r, 0, 7), c.fill();
    c.fillStyle = "#e8744f", c.fillRect(0, 960, 900, 200), c.fillStyle = "#cf5836";
    for (let r = 0; r < 5; r++) for (let i = -1; i < 12; i++)
      c.beginPath(), c.arc(i * 84 + r % 2 * 42, 960 + r * 44, 42, 0, Math.PI), c.fill();
    let rope = (y1, y2, s) => {
      c.strokeStyle = P.petrol, c.lineWidth = 9, c.beginPath(), c.moveTo(-10, y1), c.quadraticCurveTo(450, (y1 + y2) / 2 + s, 910, y2), c.stroke();
    };
    rope(220, 160, 90), rope(620, 700, 110);
    let cloth = (x, y, w, h, f, g) => {
      c.fillStyle = f, c.beginPath(), c.moveTo(x, y), c.lineTo(x + w, y + 8), c.bezierCurveTo(x + w + 50, y + h * 0.4, x + w + 10, y + h * 0.7, x + w + 70, y + h), c.quadraticCurveTo(x + w * 0.5 + 40, y + h + 40, x + 60, y + h), c.bezierCurveTo(x + 10, y + h * 0.7, x + 44, y + h * 0.4, x, y), c.fill(), c.strokeStyle = g, c.lineWidth = 20, c.beginPath(), c.moveTo(x + 36, y + h * 0.8), c.quadraticCurveTo(x + w * 0.5 + 30, y + h * 0.86, x + w + 44, y + h * 0.8), c.stroke();
      for (let px of [x + 20, x + w - 20])
        c.fillStyle = P.mus, c.fillRect(px - 9, y - 30, 18, 62);
    };
    cloth(60, 245, 210, 250, P.cream, P.red), cloth(120, 665, 190, 220, P.pink, P.cream), cloth(420, 685, 220, 240, P.mus, P.petrol), band(c, 770, 250, 520, 480, -60), sock(c, 760, 270, 2.2, 0.1, !0, P.pink, P.cream), sock(c, 500, 500, 2.5, -0.9, !1, P.blue, P.cream);
  },
  (c) => {
    c.fillStyle = "#3a2a55", c.fillRect(0, 0, 900, 1160), c.fillStyle = "#e9a35f", c.beginPath(), c.moveTo(900, 470), c.lineTo(900, 930), c.lineTo(0, 1160), c.lineTo(0, 1080), c.closePath(), c.fill(), c.fillStyle = "#59407a", c.fillRect(0, 900, 900, 260), c.fillStyle = "rgba(255,190,110,.55)", c.beginPath(), c.moveTo(900, 850), c.lineTo(900, 1060), c.lineTo(150, 1160), c.lineTo(0, 1160), c.lineTo(0, 1100), c.closePath(), c.fill(), c.fillStyle = P.wood, c.fillRect(0, 150, 900, 90), c.fillStyle = "#8d4a29", c.fillRect(0, 240, 900, 24), c.fillStyle = P.red, c.beginPath(), c.moveTo(0, 0), c.lineTo(900, 0), c.lineTo(900, 150);
    for (let x = 900; x >= 0; x -= 100) c.quadraticCurveTo(x - 50, x % 200 ? 300 : 230, x - 100, 160);
    c.fill(), c.fillStyle = P.wood, c.fillRect(70, 240, 90, 760), c.fillRect(770, 240, 70, 680), c.strokeStyle = "#9d8ab8", c.lineWidth = 10;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      let x = 230 + i * 150;
      for (let k = 0; k <= 8; k++) c.lineTo(x + (k % 2 ? 34 : -34), 264 + k * 20);
      c.stroke();
    }
    let dust = (x, y, r) => {
      c.fillStyle = P.dust;
      for (let i = 0; i < 18; i++) {
        let a = i / 18 * 6.283;
        c.beginPath(), c.ellipse(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.36, r * 0.2, a, 0, 7), c.fill();
      }
      c.beginPath(), c.arc(x, y, r * 0.88, 0, 7), c.fill(), c.fillStyle = "#2b1f3d", c.beginPath(), c.arc(x - r * 0.3, y - r * 0.1, r * 0.13, 0, 7), c.arc(x + r * 0.3, y - r * 0.1, r * 0.13, 0, 7), c.fill();
    };
    dust(300, 1e3, 92), dust(660, 1040, 64), dust(420, 590, 46), band(c, 250, 520, 560, 800, 70), sock(c, 250, 520, 2.2, 0.2, !1, P.pink, P.cream), sock(c, 580, 830, 2.4, -0.1, !0, P.blue, P.cream);
  },
  (c) => {
    c.fillStyle = P.deep, c.fillRect(0, 0, 900, 1160), c.fillStyle = "#ffc45a", c.beginPath(), c.arc(700, 190, 310, 0, 7), c.globalAlpha = 0.25, c.fill(), c.beginPath(), c.arc(700, 190, 190, 0, 7), c.fill(), c.globalAlpha = 1, c.fillStyle = "#ffd98a", c.beginPath(), c.moveTo(610, 110), c.lineTo(790, 110), c.lineTo(850, 270), c.lineTo(550, 270), c.fill(), c.fillStyle = P.wood, c.fillRect(685, 270, 30, 120), c.fillStyle = "#9c4f2c", c.fillRect(60, 390, 780, 770), c.fillStyle = "#7d3c20", c.fillRect(60, 390, 780, 26), c.fillStyle = "#3a1b12", c.fillRect(110, 450, 680, 190);
    let cols = [P.red, P.mus, P.sky, P.pink, P.cream, "#6fb58a", P.blue];
    for (let i = 0; i < 7; i++) {
      c.fillStyle = cols[i], c.beginPath(), c.arc(168 + i * 94, 625, 62, Math.PI, 0), c.fill(), c.strokeStyle = "rgba(0,0,0,.18)", c.lineWidth = 7;
      for (let r of [20, 40])
        c.beginPath(), c.arc(168 + i * 94, 625, r, Math.PI, 0), c.stroke();
    }
    c.fillStyle = "#c97843", c.fillRect(40, 620, 820, 210), c.fillStyle = "#e29357", c.fillRect(40, 620, 820, 20), c.fillStyle = "#b5653a", c.fillRect(110, 880, 680, 210), c.fillStyle = P.mus;
    for (let y of [725, 985])
      c.beginPath(), c.arc(450, y, 34, 0, 7), c.fill();
    band(c, 330, 360, 560, 330, 130), sock(c, 310, 350, 2.3, 0.25, !1, P.pink, P.cream), sock(c, 585, 320, 2.4, -0.2, !0, P.blue, P.cream);
  }
];
function towel(i) {
  let cv = document.createElement("canvas");
  cv.width = 900, cv.height = 1160;
  let c = cv.getContext("2d");
  art[i](c), c.fillStyle = P.cream, c.fillRect(0, 0, 900, 54), c.fillRect(0, 1056, 900, 104), c.fillRect(0, 0, 26, 1160), c.fillRect(874, 0, 26, 1160), c.fillStyle = [P.red, P.petrol, P.mus, P.red][i], c.fillRect(0, 1086, 900, 12), c.fillRect(0, 1110, 900, 24);
  let n = document.createElement("canvas");
  n.width = n.height = 90;
  let g = n.getContext("2d"), r = 3, R = () => (r = r * 16807 % 2147483647) / 2147483647;
  for (let y = 0; y < 90; y += 5) for (let x = 0; x < 90; x += 5)
    g.fillStyle = R() > 0.5 ? `rgba(255,255,255,${0.05 + R() * 0.13})` : `rgba(30,10,30,${0.05 + R() * 0.13})`, g.beginPath(), g.ellipse(x + 2.5, y + 2.5, 2.4, 1.7, R() * 3, 0, 7), g.fill();
  return c.fillStyle = c.createPattern(n, "repeat"), c.fillRect(0, 0, 900, 1160), cv;
}

// src/scene.js
function createScene(THREE, { createSock, quality = 2 } = {}) {
  let V = (x, y, z) => new THREE.Vector3(x, y, z), scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 120);
  scene.background = new THREE.Color("#0d4450"), scene.fog = new THREE.Fog("#0d4450", 30, 70);
  let trash = [], keep = (o) => (trash.push(o), o), M = (color, rough = 0.6, metal = 0, x = {}) => keep(new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...x })), tex = (w, h, fn, rep, srgb = !0) => {
    let c = document.createElement("canvas");
    c.width = w, c.height = h, fn(c.getContext("2d"), w, h);
    let t2 = keep(new THREE.CanvasTexture(c));
    return srgb && (t2.colorSpace = THREE.SRGBColorSpace), rep && (t2.wrapS = t2.wrapT = THREE.RepeatWrapping, t2.repeat.set(...rep)), t2.anisotropy = 8, t2;
  }, mesh = (g, m, p, par = scene, sh2 = !0) => {
    keep(g);
    let o = new THREE.Mesh(g, m);
    return p && o.position.set(...p), o.castShadow = o.receiveShadow = sh2, par.add(o), o;
  }, seed = 11, rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  function rbox(w, h, d, r, s = 5) {
    let g = new THREE.BoxGeometry(w, h, d, s * 2, s * 2, s * 2), p = g.attributes.position, n = g.attributes.normal, a = V(), b = V(), hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
    for (let i = 0; i < p.count; i++) {
      a.fromBufferAttribute(p, i);
      let sq = (v, H, k) => {
        let t2 = v / H, q = Math.abs(t2);
        return Math.sign(t2) * (q < 0.5 ? q / 0.5 * k : k + (q - 0.5) / 0.5 * (H - k));
      };
      a.set(sq(a.x, w / 2, hx), sq(a.y, h / 2, hy), sq(a.z, d / 2, hz)), b.set(Math.max(-hx, Math.min(hx, a.x)), Math.max(-hy, Math.min(hy, a.y)), Math.max(-hz, Math.min(hz, a.z))), a.sub(b);
      let L = a.length();
      L > 1e-5 && (a.divideScalar(L), n.setXYZ(i, a.x, a.y, a.z), b.addScaledVector(a, r)), p.setXYZ(i, b.x, b.y, b.z);
    }
    return g;
  }
  let tile = (bump) => (c, w, h) => {
    c.fillStyle = bump ? "#404040" : "#0c3c46", c.fillRect(0, 0, w, h);
    let n = 4, s = w / n;
    for (let y = 0; y < n * 2; y++) for (let x = -1; x <= n; x++) {
      let X = x * s + y % 2 * s / 2, k = rnd();
      c.fillStyle = bump ? "#e0e0e0" : `hsl(${188 + k * 5} ${52 + k * 8}% ${26 + k * 5}%)`, c.beginPath(), c.roundRect(X + 3, y * s / 2 + 3, s - 6, s / 2 - 6, 5), c.fill(), bump && (c.strokeStyle = "#909090", c.lineWidth = 3, c.stroke());
    }
  }, wall = M("#ffffff", 0.28, 0, { map: tex(1024, 1024, tile(0), [11, 2.6]), bumpMap: tex(1024, 1024, tile(1), [11, 2.6], !1), bumpScale: 2 });
  mesh(new THREE.PlaneGeometry(80, 18), wall, [14, 9, 0]);
  let plaster = M("#e8b98e", 0.95, 0, { map: tex(256, 256, (c, w, h) => {
    c.fillStyle = "#fff", c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++)
      c.fillStyle = `rgba(120,70,40,${rnd() * 0.05})`, c.beginPath(), c.arc(rnd() * w, rnd() * h, rnd() * 9, 0, 7), c.fill();
  }, [16, 3]) });
  mesh(new THREE.PlaneGeometry(80, 14), plaster, [14, 21.6, 0.02]), mesh(rbox(80, 0.5, 0.5, 0.18), M("#f2e3cb", 0.5), [14, 14.6, 0.2]);
  let wood = tex(1024, 1024, (c, w, h) => {
    for (let i = 0; i < 6; i++) {
      let y = i * h / 6;
      c.fillStyle = `hsl(${22 + rnd() * 5} 48% ${35 + rnd() * 8}%)`, c.fillRect(0, y, w, h / 6);
      for (let k = 0; k < 70; k++) {
        c.strokeStyle = `rgba(60,25,10,${rnd() * 0.22})`, c.lineWidth = rnd() * 2.4;
        let yy = y + rnd() * h / 6;
        c.beginPath(), c.moveTo(0, yy), c.bezierCurveTo(w * 0.3, yy + rnd() * 12 - 6, w * 0.6, yy + rnd() * 12 - 6, w, yy), c.stroke();
      }
      c.fillStyle = "rgba(30,10,5,.7)", c.fillRect(0, y, w, 3), c.fillRect(rnd() * w, y, 3, h / 6);
    }
  }, [7, 4]), fl = mesh(new THREE.PlaneGeometry(80, 40), M("#fff", 0.55, 0, { map: wood }), [14, 0, 20]);
  fl.rotation.x = -Math.PI / 2, mesh(rbox(80, 1.1, 0.5, 0.12), M("#f2e3cb", 0.5), [14, 0.55, 0.25]);
  let mc = new THREE.Group();
  scene.add(mc);
  let D = 5.6, cy = 3.95, R0 = 2.02, white = M("#fffdf8", 0.3, 0), chrome = M("#eef4f6", 0.2, 1, { envMapIntensity: 1.7 }), dark = M("#1b2a30", 0.45), red = M("#e23f28", 0.42), sh = new THREE.Shape();
  {
    sh.moveTo(-3.1 + 0.5, 0.35), sh.lineTo(3.1 - 0.5, 0.35), sh.quadraticCurveTo(3.1, 0.35, 3.1, 0.35 + 0.5), sh.lineTo(3.1, 8.9 - 0.5), sh.quadraticCurveTo(3.1, 8.9, 3.1 - 0.5, 8.9), sh.lineTo(-3.1 + 0.5, 8.9), sh.quadraticCurveTo(-3.1, 8.9, -3.1, 8.9 - 0.5), sh.lineTo(-3.1, 0.35 + 0.5), sh.quadraticCurveTo(-3.1, 0.35, -3.1 + 0.5, 0.35);
    let ho = new THREE.Path();
    ho.absarc(0, cy, R0, 0, Math.PI * 2, !0), sh.holes.push(ho);
  }
  mesh(new THREE.ExtrudeGeometry(sh, { depth: D - 0.3, bevelEnabled: !0, bevelSize: 0.14, bevelThickness: 0.15, bevelSegments: 4, curveSegments: 48 }), white, [0, 0, 0.55], mc);
  for (let x of [-2.4, 2.4]) for (let z of [1.2, 5]) mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.4, 20), dark, [x, 0.2, z], mc);
  let fz = D + 0.55;
  mesh(rbox(5.9, 0.06, 0.05, 0.02), M("#c9c8c0", 0.6), [0, 6.95, fz - 0.13], mc), mesh(rbox(1.9, 1.15, 0.22, 0.1), white, [-1.95, 7.9, fz], mc), mesh(rbox(1.15, 0.2, 0.2, 0.09), chrome, [-1.95, 7.62, fz + 0.12], mc);
  let ledC = document.createElement("canvas");
  ledC.width = 512, ledC.height = 176;
  let ledT = keep(new THREE.CanvasTexture(ledC));
  ledT.colorSpace = THREE.SRGBColorSpace, mesh(rbox(2.35, 0.98, 0.16, 0.08), dark, [0.42, 7.95, fz], mc);
  let led = mesh(new THREE.PlaneGeometry(2.1, 0.72), keep(new THREE.MeshBasicMaterial({ map: ledT, toneMapped: !1 })), [0.42, 7.95, fz + 0.095], mc, !1), ledText = "", ledProg = 0;
  function drawLed() {
    let c = ledC.getContext("2d");
    c.fillStyle = "#101d1f", c.fillRect(0, 0, 512, 176), c.fillStyle = "#ffb52e", c.shadowColor = "#ff9a1f", c.shadowBlur = 16, c.font = '800 104px "CT Dar",sans-serif', c.textAlign = "center", c.textBaseline = "middle", c.fillText(ledText, 256, 80, 480), c.shadowBlur = 6;
    for (let i = 0; i < 16; i++)
      c.globalAlpha = i < ledProg ? 1 : 0.18, c.fillRect(22 + i * 29.5, 146, 22, 10);
    c.globalAlpha = 1, ledT.needsUpdate = !0;
  }
  let dial = new THREE.Group();
  dial.position.set(2.32, 7.92, fz + 0.02), mc.add(dial);
  {
    let s = new THREE.Shape(), n = 28;
    for (let i = 0; i <= n * 4; i++) {
      let a = i / (n * 4) * 6.2832, r = 0.52 + 0.022 * Math.cos(a * n);
      s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r);
    }
    mesh(new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: !0, bevelSize: 0.05, bevelThickness: 0.07, bevelSegments: 3 }), red, [0, 0, 0.05], dial), mesh(rbox(0.09, 0.36, 0.06, 0.03), M("#fff1dc", 0.5), [0, 0.27, 0.44], dial);
    for (let i = 0; i < 12; i++) {
      let a = i / 12 * 6.2832, d = mesh(new THREE.CircleGeometry(0.035, 12), dark, [2.32 + Math.sin(a) * 0.74, 7.92 + Math.cos(a) * 0.74, fz + 5e-3], mc, !1);
      d.castShadow = !1;
    }
  }
  let lathe = (pts, m, z) => {
    let o = mesh(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), 72), m, [0, cy, z], mc);
    return o.rotation.x = Math.PI / 2, o;
  }, ring = (ri, ro, h, b = 0.1) => [[ri, 0], [ri, h - b], [ri + b * 0.3, h - b * 0.3], [ri + b, h], [ro - b, h], [ro - b * 0.3, h - b * 0.3], [ro, h - b], [ro, 0]];
  lathe([[2.56, 0], ...[...Array(19)].map((_, i) => {
    let a = i / 18 * Math.PI;
    return [2.2 + Math.cos(a) * 0.36, Math.sin(a) * 0.34];
  }), [1.84, 0]], chrome, fz), lathe(ring(1.74, 1.95, 0.24, 0.07).reverse(), dark, fz + 0.05), mesh(rbox(0.34, 1.05, 0.26, 0.11), red, [2.5, cy, fz + 0.36], mc), mesh(rbox(0.3, 0.95, 0.3, 0.1), chrome, [-2.5, cy, fz + 0.1], mc);
  let holes = (c, w, h) => {
    c.fillStyle = "#b9c3c8", c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      let X = (x + y % 2 / 2 + 0.25) * w / 8, Y = (y + 0.5) * h / 8;
      c.fillStyle = "#e8eef0", c.beginPath(), c.arc(X, Y + 2, 11, 0, 7), c.fill(), c.fillStyle = "#16282d", c.beginPath(), c.arc(X, Y, 9, 0, 7), c.fill();
    }
  }, drum = new THREE.Group();
  drum.position.set(0, cy, 0), mc.add(drum);
  let dm = M("#c6d2d6", 0.38, 0.75, { map: tex(512, 512, holes, [7, 2]), side: THREE.BackSide }), cyl = mesh(new THREE.CylinderGeometry(R0 - 0.07, R0 - 0.07, 3.9, 96, 1, !0), dm, [0, 0, fz - 2.1], drum);
  cyl.rotation.x = Math.PI / 2, cyl.castShadow = !1;
  let bk = mesh(new THREE.CircleGeometry(R0, 64), M("#aab8bd", 0.4, 0.7, { map: tex(512, 512, holes, [2.4, 2.4]) }), [0, 0, fz - 4], drum);
  for (let i = 0; i < 3; i++) {
    let a = i * 2.094, f = mesh(rbox(0.5, 0.55, 3.6, 0.2), M("#8fa3aa", 0.35, 0.6), [Math.sin(a) * 1.85, Math.cos(a) * 1.85, fz - 2.2], drum);
    f.rotation.z = -a;
  }
  let inner = new THREE.PointLight("#ffe2b0", 26, 9, 1.6);
  inner.position.set(0, cy + 1.2, fz - 0.9), scene.add(inner);
  let wg = keep(new THREE.PlaneGeometry(4, 2.4, 48, 1)), wm = keep(new THREE.MeshPhysicalMaterial({ color: "#4fc0d8", transparent: !0, opacity: 0.42, roughness: 0.08, depthWrite: !1 })), waters = [-0.55, -1.9].map((z) => {
    let o = new THREE.Mesh(wg.clone(), wm);
    return keep(o.geometry), o.position.set(0, cy, fz + z), o.renderOrder = 2, mc.add(o), o;
  }), NB = 70, foam = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(1, 18, 14)), keep(new THREE.MeshPhysicalMaterial({ color: "#f2fdff", roughness: 0.12, transparent: !0, opacity: 0.8, iridescence: 0.7, clearcoat: 1 })), NB);
  foam.frustumCulled = !1, mc.add(foam);
  let fo = [...Array(NB)].map(() => ({ x: rnd() * 2 - 1, z: rnd(), r: 0.05 + rnd() * rnd() * 0.24, p: rnd() * 7 }));
  {
    let pts = [];
    for (let i = 0; i <= 16; i++) {
      let a = i / 16 * 1.15;
      pts.push([Math.sin(a) / Math.sin(1.15) * 1.78, (Math.cos(a) - Math.cos(1.15)) * 0.95]);
    }
    let g = lathe(pts, keep(new THREE.MeshPhysicalMaterial({ color: "#d6f4ff", transparent: !0, opacity: 0.13, roughness: 0.02, clearcoat: 1, envMapIntensity: 2.2, depthWrite: !1, side: THREE.DoubleSide })), fz + 0.12);
    g.castShadow = !1, g.renderOrder = 5;
  }
  {
    let box = tex(512, 700, (c, w, h) => {
      c.fillStyle = "#ffc233", c.fillRect(0, 0, w, h), c.fillStyle = "#e23f28", c.beginPath();
      for (let i = 0; i < 28; i++) {
        let a = i / 28 * 6.283, r = i % 2 ? 215 : 170;
        c.lineTo(w / 2 + Math.cos(a) * r, h * 0.42 + Math.sin(a) * r);
      }
      c.fill(), c.fillStyle = "#fff1dc", c.font = '900 170px "CT Dar",sans-serif', c.textAlign = "center", c.save(), c.translate(w / 2, h * 0.42), c.rotate(-0.1), c.fillText("TEKİŞ", 0, 25), c.font = '800 58px "CT Dar",sans-serif', c.fillText("ÇİFTLERİ AYIRMAZ", 0, 92), c.restore(), c.fillStyle = "#0f4a55", c.fillRect(0, h - 130, w, 130), c.fillStyle = "#fff1dc", c.font = '800 66px "CT Dar",sans-serif', c.fillText("8 KG · 53 ÇORAP", w / 2, h - 42);
    }), y0 = 9.05, b = mesh(rbox(1.9, 2.6, 0.9, 0.07), [0, 1, 2, 3, 4, 5].map((i) => i === 4 ? M("#fff", 0.6, 0, { map: box }) : M("#ffc233", 0.6)), [-1.7, y0 + 1.3, 3.4], mc);
    b.rotation.y = 0.22;
    let lp = [[0, 0], [0.52, 0], [0.6, 0.1], [0.62, 1.2], [0.5, 1.7], [0.27, 1.95], [0.26, 2.15]], bt = mesh(new THREE.LatheGeometry(lp.map((p) => new THREE.Vector2(...p)), 40), M("#ff9fb0", 0.35), [0.4, y0, 3.2], mc);
    mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.55, 30), M("#fff1dc", 0.4), [0.4, y0 + 2.35, 3.2], mc);
    let lab = mesh(new THREE.CylinderGeometry(0.635, 0.635, 0.8, 40, 1, !0, -1, 2), M("#fff", 0.6, 0, { map: tex(512, 256, (c, w, h) => {
      c.fillStyle = "#fff1dc", c.fillRect(0, 0, w, h), c.fillStyle = "#e23f28", c.font = '900 130px "CT Dar",sans-serif', c.textAlign = "center", c.fillText("PAMUŞ", w / 2, 150), c.font = '800 44px "CT Dar",sans-serif', c.fillText("yumuşatıcı, gıdıklamaz", w / 2, 212);
    }) }), [0.4, y0 + 0.75, 3.2], mc);
  }
  {
    let bs = new THREE.Group();
    bs.position.set(6.6, 0, 4.6), scene.add(bs);
    let wv = tex(256, 256, (c, w, h) => {
      c.fillStyle = "#7a431f", c.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
        let v = (x + y) % 2;
        c.fillStyle = v ? "#d79a57" : "#c4853f", c.beginPath(), c.roundRect(x * 32 + (v ? 0 : 4), y * 32 + (v ? 4 : 0), v ? 32 : 24, v ? 24 : 32, 8), c.fill();
      }
    }, [9, 3]);
    mesh(new THREE.CylinderGeometry(1.95, 1.6, 2.7, 48, 1, !0), M("#fff", 0.8, 0, { map: wv, bumpMap: wv, bumpScale: 4, side: THREE.DoubleSide }), [0, 1.35, 0], bs);
    let rim = mesh(new THREE.TorusGeometry(1.96, 0.15, 14, 60), M("#b87434", 0.7), [0, 2.7, 0], bs);
    rim.rotation.x = Math.PI / 2;
    let cc = ["#e23f28", "#8fd3e0", "#fff1dc", "#ffc233", "#ff9fb0", "#2f7fc4", "#6fb58a"];
    for (let i = 0; i < 13; i++) {
      let g = new THREE.IcosahedronGeometry(0.85, 10), p = g.attributes.position, q = V();
      for (let k = 0; k < p.count; k++) {
        q.fromBufferAttribute(p, k);
        let n = 1 + 0.12 * Math.sin(q.x * 7 + i) * Math.sin(q.z * 6 + i * 2) + 0.07 * Math.sin(q.y * 11 + q.x * 5);
        p.setXYZ(k, q.x * n, q.y * n * 0.55, q.z * n);
      }
      g.computeVertexNormals();
      let a = i * 2.4, r = i < 8 ? 1 : 0.45;
      mesh(g, M(cc[i % 7], 0.95), [Math.cos(a) * r, 2.35 + (i < 8 ? 0 : 0.5) + rnd() * 0.2, Math.sin(a) * r], bs).rotation.y = rnd() * 6;
    }
  }
  let LX = 24, LZ = 5, LY = 11.2, CW = 4.5, CH = 5.8, GAP = 5.35;
  {
    let c = new THREE.CatmullRomCurve3([V(LX - 15, LY + 0.9, LZ), V(LX - 8, LY + 0.18, LZ), V(LX, LY, LZ), V(LX + 8, LY + 0.18, LZ), V(LX + 15, LY + 0.9, LZ)]);
    mesh(new THREE.TubeGeometry(c, 80, 0.06, 10), M("#fff1dc", 0.8), null);
  }
  let pegM = [M("#ffc233", 0.55), M("#e23f28", 0.55)], spring = M("#c8ced0", 0.3, 1);
  function peg(par, x, y, z) {
    let g = new THREE.Group();
    g.position.set(x, y, z);
    for (let s of [-1, 1]) {
      let h = mesh(rbox(0.2, 1.05, 0.11, 0.045, 3), pegM[(x * 7 | 0) & 1], [0, -0.05, s * 0.09], g);
      h.rotation.x = s * 0.1;
    }
    let r = mesh(new THREE.TorusGeometry(0.09, 0.028, 8, 16), spring, [0, 0.08, 0], g);
    return r.rotation.y = Math.PI / 2, par.add(g), g;
  }
  let towels = [0, 1, 2, 3].map((i) => {
    let t2 = keep(new THREE.CanvasTexture(towel(i)));
    t2.colorSpace = THREE.SRGBColorSpace, t2.anisotropy = 8;
    let u = { value: 1 }, m = M("#fff", 0.96, 0, { map: t2, side: THREE.DoubleSide }), g = keep(new THREE.PlaneGeometry(CW, CH, 30, 36)), x = LX + (i - 1.5) * GAP, o = mesh(g, m, [x, LY - CH / 2 - 0.02 + Math.abs(i - 1.5) * 0.05, LZ]), base = g.attributes.position.array.slice();
    for (let s of [-1, 1]) peg(scene, x + s * CW * 0.4, LY + 0.05, LZ);
    return m.onBeforeCompile = (s) => {
      s.uniforms.uKapali = u, s.fragmentShader = `uniform float uKapali;
` + s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
float gri=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.62,.7)*(gri*.75+.06),uKapali*.86);`);
    }, { o, m, u, g, base, x, wet: 1, pop: 0 };
  }), ND = 36, drops = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(0.055, 8, 8)), M("#a9e4f2", 0.05, 0, { transparent: !0, opacity: 0.85 }), ND);
  drops.frustumCulled = !1, scene.add(drops);
  let dr = [...Array(ND)].map((_, i) => ({ t: rnd() * 2, i: i % 4, x: rnd() * 2 - 1, z: 0 }));
  {
    let g = mesh(new THREE.LatheGeometry([[0, 0], [1.5, 0], [1.9, 1.2], [2.1, 1.25], [2.05, 1.35], [1.8, 1.3], [1.45, 0.15], [0, 0.15]].map((p) => new THREE.Vector2(...p)), 48), M("#2f7fc4", 0.4, 0, { side: THREE.DoubleSide }), [LX + 6.5, 0, 4]);
  }
  let sun = new THREE.DirectionalLight("#ffdfb0", 3.3);
  sun.position.set(-9, 19, 24), sun.target.position.set(6, 3, 2), sun.castShadow = !0, sun.shadow.mapSize.set(2048, 2048), Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 20, bottom: -20, near: 1, far: 70 }), sun.shadow.bias = -4e-4, sun.shadow.normalBias = 0.04, sun.shadow.radius = 5, scene.add(sun, sun.target), scene.add(new THREE.HemisphereLight("#bfe6ee", "#8a4f30", 0.75));
  let envRT = null;
  function makeEnv(renderer) {
    let s = new THREE.Scene();
    s.background = new THREE.Color("#355a63");
    let p = (c, k, w, h, x, y, z) => {
      let m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
      m.position.set(x, y, z), m.lookAt(0, 0, 0), s.add(m);
    };
    p("#fff0d8", 9, 5, 5, -5, 6, 6), p("#fff", 3, 9, 1.4, 0, 8, 1), p("#ffd0a0", 1.6, 8, 4, 8, 1, 3), p("#7a3d22", 1, 16, 16, 0, -6, 0), p("#9fdcea", 2, 2, 7, 7, 3, -5), p("#0a1d22", 1, 16, 2.2, 0, 2.4, 9), p("#fff3dc", 5, 12, 1, 0, 4.6, 9);
    let g = new THREE.PMREMGenerator(renderer);
    envRT = g.fromScene(s, 0.03), g.dispose(), s.traverse((o) => {
      o.geometry?.dispose(), o.material?.dispose();
    }), scene.environment = envRT.texture, scene.environmentIntensity = 0.55;
  }
  function plainSock(T2, { renk }) {
    let g = new T2.Group(), m = M(["#ff8fa6", "#3b8fd6", "#7a4fc9", "#3f8f4f"][renk] || "#ff8fa6", 0.9), w = M("#fff1dc", 0.9), cv = new T2.CatmullRomCurve3([V(0, 0.95, -0.05), V(0, 0.6, -0.05), V(0, 0.28, -0.03), V(0, 0.17, 0.12), V(0, 0.16, 0.36)]), tg = new T2.TubeGeometry(cv, 28, 0.19, 20);
    mesh(tg, m, null, g), mesh(new T2.SphereGeometry(0.19, 20, 16), w, [0, 0.16, 0.36], g);
    let rim = mesh(new T2.TorusGeometry(0.17, 0.055, 12, 28), w, [0, 0.95, -0.05], g);
    rim.rotation.x = Math.PI / 2, mesh(new T2.CylinderGeometry(0.17, 0.17, 0.02, 24), dark, [0, 0.94, -0.05], g);
    for (let s of [-1, 1])
      mesh(new T2.SphereGeometry(0.068, 16, 14), M("#fff", 0.2), [s * 0.075, 0.68, 0.12], g), mesh(new T2.SphereGeometry(0.035, 12, 10), M("#1b1420", 0.15), [s * 0.08, 0.68, 0.176], g);
    let link = new T2.Object3D();
    return link.position.set(0, 0.5, -0.05), g.add(link), { group: g, update() {
    }, anchors: { link, hand: link }, dispose() {
    } };
  }
  let make = createSock || plainSock, socks = [];
  function setSocks(l) {
    l.forEach((o, i) => {
      let k = JSON.stringify(o), old = socks[i];
      if (old?.key === k) return;
      let x = make(THREE, { ...o, tek: i ? "sag" : "sol", scale: 1 });
      scene.add(x.group), x.key = k, x.pos = old ? old.pos : V(0, cy, fz - 1.4), x.md = old?.md, x.yaw = old?.yaw, old && (scene.remove(old.group), old.dispose?.()), socks[i] = x;
    });
  }
  let eg = keep(new THREE.BufferGeometry()), EN = 28, ES = 8;
  {
    let idx = [];
    for (let i = 0; i < EN; i++) for (let j = 0; j < ES; j++) {
      let a = i * (ES + 1) + j, b = a + ES + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    eg.setIndex(idx), eg.setAttribute("position", new THREE.BufferAttribute(new Float32Array((EN + 1) * (ES + 1) * 3), 3));
    let u = new Float32Array((EN + 1) * (ES + 1) * 2);
    for (let i = 0; i <= EN; i++) for (let j = 0; j <= ES; j++) u.set([i / EN, j / ES], (i * (ES + 1) + j) * 2);
    eg.setAttribute("uv", new THREE.BufferAttribute(u, 2));
  }
  let el = new THREE.Mesh(eg, M("#ff4126", 0.38, 0, { side: THREE.DoubleSide }));
  el.frustumCulled = !1, el.castShadow = !0, scene.add(el);
  let deseni = null, duz = el.material, desenli = keep(M("#ffffff", 0.7, 0, { side: THREE.DoubleSide }));
  function lastik(l) {
    if (!l || l.id === "klasik") {
      el.material = duz;
      return;
    }
    let c = deseni?.image || Object.assign(document.createElement("canvas"), { width: 64, height: 64 }), x = c.getContext("2d");
    x.clearRect(0, 0, 64, 64), l.ciz(x), deseni || (deseni = keep(new THREE.CanvasTexture(c)), deseni.wrapS = deseni.wrapT = THREE.RepeatWrapping, deseni.repeat.set(9, 1), deseni.colorSpace = THREE.SRGBColorSpace, desenli.map = desenli.emissiveMap = deseni), deseni.needsUpdate = !0, desenli.emissive.set(l.isik ? "#ffffff" : "#000000"), desenli.metalness = l.metal ? 0.55 : 0, desenli.roughness = l.metal ? 0.32 : 0.7, desenli.needsUpdate = !0, el.material = desenli;
  }
  let A = V(), B = V(), C = V(), N1 = V(), N2 = V(), TT = V(), P0 = V();
  function elastic(on) {
    if (el.visible = on, !on) return;
    scene.updateMatrixWorld(), socks[0].anchors.link.getWorldPosition(A), socks[1].anchors.link.getWorldPosition(B);
    let L = A.distanceTo(B), sag = Math.max(0.08, 0.9 - L * 0.28), r = Math.max(0.035, 0.085 - L * 0.012), p = eg.attributes.position;
    for (let i = 0; i <= EN; i++) {
      let t2 = i / EN;
      P0.lerpVectors(A, B, t2), P0.y -= Math.sin(t2 * Math.PI) * sag, TT.subVectors(B, A), TT.y -= Math.cos(t2 * Math.PI) * Math.PI * sag, TT.normalize(), N1.set(0, 0, 1).cross(TT), N1.lengthSq() < 1e-4 && N1.set(1, 0, 0), N1.normalize(), N2.crossVectors(TT, N1);
      for (let j = 0; j <= ES; j++) {
        let a = j / ES * 6.2832;
        C.copy(P0).addScaledVector(N1, Math.cos(a) * r).addScaledVector(N2, Math.sin(a) * r), p.setXYZ(i * (ES + 1) + j, C.x, C.y, C.z);
      }
    }
    p.needsUpdate = !0, eg.computeVertexNormals();
  }
  let views = { main: { p: V(-3.9, 6, 23.5), t: V(-3.9, 5.35, 4) }, lobby: { p: V(-2.6, 4.7, 16.6), t: V(-2.75, 4.35, 4) }, socks: { p: V(-9.6, 4.4, 18.6), t: V(-9.6, 0.75, 8) }, chapters: { p: V(LX, 7.9, 28.2), t: V(LX, 7.75, LZ) }, settings: { p: V(-7.6, 6.4, 17.5), t: V(-6.6, 6, 4) } }, view = "main", mode = "tumble", dialT = 0, dialA = 0, dialV = 0, t = 0, aspect = 16 / 9, selT = 0, mx = 0, my = 0, cp = views.main.p.clone(), ct = views.main.t.clone(), dm4 = new THREE.Matrix4(), dmQ = new THREE.Quaternion(), dmS = V();
  function update(dt, calm) {
    t += dt;
    let v = views[view], k = calm ? 1 : 1 - Math.exp(-dt * 4.2), wide = Math.max(1, 16 / 9 / aspect);
    A.copy(v.p), wide > 1 && (A.z = v.t.z + (v.p.z - v.t.z) * wide), cp.lerp(A, k), ct.lerp(v.t, k), cam.position.copy(cp), calm || (cam.position.x += mx * 0.5 + Math.sin(t * 0.23) * 0.12, cam.position.y += -my * 0.28 + Math.sin(t * 0.31) * 0.07), cam.lookAt(ct), dialV += ((dialT - dialA) * 190 - dialV * 17) * Math.min(dt, 0.03), dialA += dialV * Math.min(dt, 0.03), dial.rotation.z = -dialA;
    let spin = mode === "tumble" ? 1 : 0;
    drum.rotation.z -= dt * 1.5 * spin, mc.position.x = spin && !calm ? Math.sin(t * 47) * 6e-3 : 0;
    let lvl = -1 + (mode === "tumble" ? 0 : -0.35);
    waters.forEach((w, i) => {
      let p = w.geometry.attributes.position, n = 49;
      for (let x = 0; x < n; x++) {
        let X = -2 + x * 4 / 48, top = lvl + Math.sin(X * 2.6 + t * 3 * (i ? -1 : 1) + i) * 0.09 * (spin * 0.8 + 0.25) + X * 0.1 * spin, lim = Math.sqrt(Math.max(0, 3.96 - X * X));
        p.setXYZ(x, X, Math.max(-lim, Math.min(lim, top)), 0), p.setXYZ(x + n, X, -lim, 0);
      }
      p.needsUpdate = !0;
    }), fo.forEach((f, i) => {
      let X = f.x * Math.sqrt(3.9 - lvl * lvl) * 0.93 + Math.sin(t * 0.8 + f.p) * 0.06 * (1 + spin), y = lvl + Math.sin(X * 2.6 + t * 3) * 0.07 * spin + Math.sin(t * 2 + f.p) * 0.03 + f.r * 0.3;
      dm4.compose(P0.set(X, cy + y, fz - 0.35 - f.z * 2.6), dmQ, dmS.setScalar(f.r)), foam.setMatrixAt(i, dm4);
    }), foam.instanceMatrix.needsUpdate = !0, socks.forEach((s, i) => {
      let S = 1.6, st = { anim: "idle", velocity: V(), grounded: !0, wet: 0.75, pull: null, grip: null, look: null, expression: null }, e = A, rz = 0, ry = 0;
      if (s.group.visible = !0, mode === "tumble") {
        let ph = (t / 2.6 + i * 0.5) % 1, a, r = 1.12;
        if (ph < 0.55)
          a = -0.5 * Math.PI + ph / 0.55 * 2.5, e.set(Math.cos(a) * r, Math.sin(a) * r, 0), rz = a + Math.PI / 2, st.anim = "hang";
        else {
          let q = (ph - 0.55) / 0.45, a0 = -0.5 * Math.PI + 2.5, x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r;
          e.set(x0 * (1 - q), y0 + (-r - y0) * q * q + Math.sin(q * 3.14) * 0.35, 0), rz = a0 + Math.PI / 2 + q * (6.283 - 2.5), st.anim = "fall";
        }
        e.set(e.x, cy + e.y, fz - 1.15 - i * 0.75), ry = 0.35 * (i ? 1 : -1), S = 1.5, e.x += Math.sin(rz) * 0.5 * S, e.y -= Math.cos(rz) * 0.5 * S;
      } else if (mode === "wait" || mode === "pair") {
        let pair = mode === "pair";
        e.set(pair ? i ? 0.78 : -0.78 : 0, cy - 1.62 + (pair ? Math.abs(Math.sin(t * 5 + i * 1.5)) * 0.28 : 0), fz - 1), ry = pair ? i ? -0.25 : 0.25 : Math.sin(t * 0.7) * 0.5, rz = pair ? 0 : Math.sin(t * 1.1) * 0.06, S = 1.95, st.wet = 0.4, st.anim = pair ? "win" : "idle", st.look = cam.position, i && !pair && (s.group.visible = !1);
      } else mode === "show" ? (e.set(-9.6 + (i ? 1.75 : -1.75), 0, 8), ry = i ? -0.22 : 0.22, S = 2.9, st.wet = 0, st.look = cam.position, st.anim = "idle") : mode === "towels" && (e.set(LX + (selT - 1.5) * GAP + (i ? 1.3 : -1.3), 0, 9.4), ry = (i ? -0.35 : 0.35) + Math.PI * 0, S = 1.6, st.wet = 0, st.look = null);
      let kk = mode === "tumble" ? s.md === mode ? 1 : 0.2 : s.md === mode || s.md === void 0 ? 1 - Math.exp(-dt * 9) : 1;
      s.md = mode;
      let lx = s.pos.x;
      if (s.pos.lerp(e, kk), mode === "towels") {
        let vx = (s.pos.x - lx) / Math.max(dt, 1e-3);
        Math.abs(vx) > 0.4 && (st.anim = "move", st.velocity.set(vx / S, 0, 0), ry = vx > 0 ? 1.2 : -1.2);
      }
      if (s.group.position.copy(s.pos), s.yaw = (s.yaw ?? ry) + (ry - (s.yaw ?? ry)) * Math.min(1, dt * 9), s.group.rotation.set(0, s.yaw, rz, "ZYX"), s.group.scale.setScalar(S), socks.length > 1) {
        st.pull = V().subVectors(socks[1 - i].pos, s.pos);
        let L = st.pull.length();
        st.pull.multiplyScalar(Math.min(1, L / 6) / (L || 1));
      }
      s.update(dt, st);
    }), socks.length > 1 && elastic(mode !== "wait"), (view === "chapters" || cp.x > 6) && towels.forEach((w, i) => {
      let p = w.g.attributes.position, b = w.base, amp = calm ? 0.25 : 1;
      w.pop += ((i === selT ? 1 : 0) - w.pop) * Math.min(1, dt * 8), w.wetNow = (w.wetNow ?? w.wet) + (w.wet - (w.wetNow ?? w.wet)) * Math.min(1, dt * 1.6);
      let q = w.wetNow, mv = (1 - q * 0.72) * amp;
      for (let j = 0; j < p.count; j++) {
        let x = b[j * 3], y = b[j * 3 + 1], d = (CH / 2 - y) / CH;
        p.setXYZ(j, x * (1 - q * 0.07 * d) + Math.sin(t * 1.1 + y * 0.8 + i) * 0.07 * d * mv, y - q * 0.12 * d, (Math.sin(x * 1.5 + t * 1.7 + i * 1.3 + y * 0.5) * 0.2 * mv + Math.sin(x * 3.1 + i) * 0.1 * (1 + q)) * (0.25 + d) + Math.sin(t * 0.9 + i) * 0.3 * d * mv + w.pop * d * 0.75);
      }
      p.needsUpdate = !0, w.g.computeVertexNormals(), w.u.value = q;
      let g = 1 - q * 0.3;
      w.m.color.setRGB(g * 0.92, g, g * 1.04), w.m.roughness = 0.96 - q * 0.5;
    }), dr.forEach((d, i) => {
      d.t += dt;
      let w = towels[d.i], on = w.wet > 0.5;
      d.t > 1.5 && (d.t = -rnd() * 1.6, d.x = rnd() * 2 - 1);
      let y = LY - CH - 0.2 - Math.max(0, d.t) ** 2 * 9;
      dm4.compose(P0.set(w.x + d.x * CW * 0.42, Math.max(0.03, y), LZ + 0.25), dmQ, on && y > 0 ? dmS.set(1, 1.5, 1) : dmS.setScalar(0)), drops.setMatrixAt(i, dm4);
    }), drops.instanceMatrix.needsUpdate = !0;
  }
  return drawLed(), {
    scene,
    cam,
    update,
    makeEnv,
    setSocks,
    lastik,
    drawLed,
    view(v, m, cut) {
      view = v, m && (mode = m), cut && (cp.copy(views[v].p), ct.copy(views[v].t));
    },
    get mode() {
      return mode;
    },
    set mode(m) {
      mode = m;
    },
    dial(i) {
      dialT = i * Math.PI / 6;
    },
    led(s, p = 0) {
      (s !== ledText || p !== ledProg) && (ledText = s, ledProg = p, drawLed());
    },
    select(i) {
      selT = i;
    },
    wet(i, w, now) {
      towels[i].wet = w, now && (towels[i].wetNow = w);
    },
    pointer(x, y) {
      mx = x, my = y;
    },
    rect(i, w, h) {
      let x = towels[i].x, q = (X, Y) => (P0.set(X, Y, LZ + 0.5).project(cam), [(P0.x + 1) / 2 * w, (1 - P0.y) / 2 * h]), a = q(x - CW / 2, LY), b = q(x + CW / 2, LY - CH);
      return { left: a[0], top: a[1], right: b[0], bottom: b[1] };
    },
    size(w, h) {
      aspect = w / h, cam.aspect = aspect, cam.updateProjectionMatrix();
    },
    dispose() {
      socks.forEach((s) => s.dispose?.()), envRT?.dispose(), foam.dispose(), drops.dispose(), sun.shadow.map?.dispose(), trash.forEach((o) => o.dispose?.());
    }
  };
}

// src/main.js
var BOLUMLER = ["camasir-odasi", "camasir-ipi", "yatak-alti", "cekmece"], ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", EXT = "U+0100-02BA,U+1E00-1E9F,U+20A0-20C0", FONT = [["CT Dar", "700 900", sofia_sans_extra_condensed_latin_800_normal_default], ["CT Dar", "700 900", sofia_sans_extra_condensed_latin_ext_800_normal_default, 1], ["CT Duz", "500", sofia_sans_latin_500_normal_default], ["CT Duz", "500", sofia_sans_latin_ext_500_normal_default, 1], ["CT Duz", "700", sofia_sans_latin_700_normal_default], ["CT Duz", "700", sofia_sans_latin_ext_700_normal_default, 1]].map(([f, w, u, x]) => `@font-face{font-family:"${f}";font-weight:${w};src:url(${u}) format("woff2");unicode-range:${x ? EXT : "U+0000-00FF,U+0131,U+2000-206F,U+20AC"}}`).join(""), YEDEK = [{ k: "corap", ad: "Kayıp Tek", soz: "Eşini 2019'dan beri arıyor.", renk: ["#f3e6cc", "#2f8f9d", "#7a4fc9", "#3f8f4f"] }], PAR = { "camasir-odasi": 240, "camasir-ipi": 300, "yatak-alti": 300, cekmece: 360 }, esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), fmt = (s) => (s = Math.max(0, s || 0), `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, "0")}`), clamp3 = (v, a, b) => Math.max(a, Math.min(b, v)), ls = { get(k, d) {
  try {
    return JSON.parse(localStorage.getItem("ct-" + k)) ?? d;
  } catch {
    return d;
  }
}, set(k, v) {
  try {
    localStorage.setItem("ct-" + k, JSON.stringify(v));
  } catch {
  }
}, del(k) {
  try {
    localStorage.removeItem("ct-" + k);
  } catch {
  }
} }, PEG = (c) => `<svg viewBox="0 0 24 42" aria-hidden="true"><path d="M5 2h5.4v38H8.200Q6 40 5.600 36z" fill="${c}"/><path d="M13.600 2H19l-.6 34q-.4 4-2.600 4h-2.200z" fill="${c}"/><path d="M5 2h2v36.500Q6 38 5.600 36z" fill="#fff" opacity=".35"/><rect x="3.500" y="15" width="17" height="4.500" rx="2" fill="#aeb8bc"/></svg>`, AR = '<svg viewBox="0 0 10 12"><path d="M9 1v10L1 6z"/></svg>', AL = '<svg viewBox="0 0 10 12"><path d="M1 1v10l8-5z"/></svg>', TUB = "M3 9l3 18h20l3-18", IC = { master: `<path d="${TUB}M3 9q3.250 4 6.500 0t6.500 0 6.500 0 6.500 0M13 23v-6l5 3z"/>`, music: `<path d="${TUB}M3 9q3.250 4 6.500 0t6.500 0 6.500 0 6.500 0M14 23v-7l6-1v7"/><circle cx="12.500" cy="23" r="1.500"/><circle cx="18.500" cy="22" r="1.500"/>`, sfx: '<rect x="4" y="4" width="24" height="24"/><circle cx="16" cy="16" r="9"/><path d="M13 16h6M16 13v6"/>', ambience: '<rect x="4" y="4" width="24" height="24"/><path d="M10 4v24M16 4v24M22 4v24"/>', sensitivity: '<circle cx="16" cy="16" r="11"/><path d="M16 9v7l5 3"/>', invertY: '<path d="M10 5v22M5 10l5-5 5 5M22 27V5M17 22l5 5 5-5"/>', shake: '<path d="M3 25h26l-3-12q-1-3-4-3h-9M8 25q1-8 8-8h11"/>', ipucu: '<path d="M11 12a5 5 0 1 1 7.500 4.300Q16 17.500 16 20M16 25v.5"/><circle cx="16" cy="16" r="13"/>', hayalet: '<path d="M9 4h9v13q1 4 7 4.500 4 1 3 4-1 3-5 3H14q-6 0-5-6z" stroke-dasharray="3 2.500"/>', quality: '<path d="M16 5l12 21H4z"/><path d="M12 21h8"/>', full: '<path d="M4 11V4h7M21 4h7v7M28 21v7h-7M11 28H4v-7"/>', lang: '<circle cx="16" cy="16" r="12"/><path d="M4 16h24M16 4q-9 12 0 24 9-12 0-24"/>' }, SOCK = "M8 2h26v40q3 7 17 8 13 2 11 14-2 10-16 9H28Q8 72 8 50z";
function createUI(THREE, { root, renderer, game, createSock, KARAKTERLER, par } = {}) {
  let chars = KARAKTERLER?.length ? KARAKTERLER : YEDEK, pars = { ...PAR, ...par }, calm = matchMedia("(prefers-reduced-motion:reduce)").matches, set = { ...{ master: 0.9, music: 0.7, sfx: 0.9, ambience: 0.7, sensitivity: 1, invertY: !1, quality: "mid", shake: !0 }, ...ls.get("ayar", {}) }, lang = ls.get("dil", "tr");
  T[lang] || (lang = "tr");
  let prog = { best: {}, pegs: {}, done: [], ...ls.get("ilerleme", {}) }, t = (k, x) => (T[lang][k] ?? T.tr[k] ?? k).replace("{x}", x ?? ""), rep = createReplay({ THREE, t: (...a) => t(...a), toast: (...a) => toast(...a), play: (n) => play(n), store: ls, prog, save: () => ls.set("ilerleme", prog) }), style = document.createElement("style");
  style.textContent = FONT + style_default, document.head.append(style);
  let el = document.createElement("div");
  el.className = "ct", el.lang = lang, root.append(el), el.innerHTML = `<div class="perde"></div>${["menu", "socks", "lobby", "chapters", "hud", "pause", "settings", "finish", "load"].map((s) => `<section class="scr ${s}" data-s="${s}"></section>`).join("")}<svg class="band" aria-hidden="true"></svg><div class="toasts" role="status"></div>`;
  let $ = (q, p = el) => p.querySelector(q), S = Object.fromEntries([...el.querySelectorAll(".scr")].map((s) => [s.dataset.s, s])), band2 = new Band($(".band"));
  band2.calm = calm;
  let sc = null, scr = "", cur = null, mode = "solo", role = null, partner = !1, chap = null, inGame = !1, device = "key", sel = 0, lob = "choose", code = "", sonKod = "", err = "", freshDry = null, dead = !1, setFrom = "menu", lastMenu = 0, timers = [], saved = ls.get("coraplar", null), pickOf = (o) => chars.find((c) => c.k === o?.karakter) || null, renks = (c) => [].concat(c.renk), mk = (c, r) => ({ karakter: c.k, renk: Number.isInteger(r) && r >= 0 && r < renks(c).length ? r : 0 }), renkOf = (s) => renks(pickOf(s) || chars[0])[s.renk], selection = [0, 1].map((i) => {
    let c = pickOf(saved?.[i]);
    return c ? mk(c, saved[i].renk) : mk(chars[0], i);
  }), play = (n) => {
    try {
      game?.audio?.play?.(n);
    } catch {
    }
  }, later = (f, ms) => timers.push(setTimeout(() => !dead && f(), ms));
  function volumes() {
    let a = game?.audio;
    for (let k of ["music", "sfx", "ambience"]) a?.setVolume?.(k, set[k] * set.master);
  }
  function pushSettings() {
    ls.set("ayar", set);
    let { master, ...v } = set;
    for (let k of ["music", "sfx", "ambience"]) v[k] *= master;
    volumes(), game?.settings?.({ ...v });
  }
  let open = (i) => i === 0 || prog.done.includes(BOLUMLER[i - 1]) || prog.done.includes(BOLUMLER[i]), isMenu = (s) => ["menu", "socks", "lobby", "chapters"].includes(s) || s === "settings" && setFrom === "menu", OYUN = (s) => !s || s === "hud" || s === "load", navs = () => [...S[scr]?.querySelectorAll("[data-n]:not([disabled])") || []].filter((e) => e.offsetParent !== null);
  function focus(e, quiet, jump) {
    !e || e === cur && !jump || OYUN(scr) || !S[scr]?.contains(e) || (cur?.classList.remove("cur"), cur = e, e.classList.add("cur"), e.matches("input") || e.focus({ preventScroll: !0 }), quiet || play("ui_move"), place(jump), onFocus(e));
  }
  function box(e) {
    let o = el.getBoundingClientRect(), r = e.getBoundingClientRect(), p = 2;
    return { left: r.left - o.left - p, top: r.top - o.top - p, right: r.right - o.left + p, bottom: r.bottom - o.top + p };
  }
  function place(j) {
    cur && cur.isConnected ? band2.target(box(cur), j) : band2.target(null);
  }
  function onFocus(e) {
    scr === "menu" && (lastMenu = +e.dataset.i, $(".desc", S.menu).textContent = t(e.dataset.a + "_d"), sc?.dial(lastMenu), sc?.led(t(e.dataset.a + "_led"), 3 + lastMenu * 2)), scr === "pause" && (S.pause.querySelectorAll("[data-hazir]").forEach((b) => {
      b !== e && (b.textContent = b.dataset.hazir, delete b.dataset.hazir);
    }), $(".ne", S.pause).textContent = e.dataset.d || ""), scr === "chapters" && e.dataset.c != null && (sel = +e.dataset.c, sc?.select(sel), info());
  }
  function step(dx, dy) {
    let L = navs();
    if (!L.length) return;
    if (!cur || !L.includes(cur)) return focus(L[0]);
    if (dx && cur.dataset.adj != null) {
      adjust(cur, dx);
      return;
    }
    let a = box(cur), cx = (a.left + a.right) / 2, cy = (a.top + a.bottom) / 2, best = null, bs = 1e9;
    for (let e of L) {
      if (e === cur) continue;
      let b = box(e), ex = (b.left + b.right) / 2 - cx, ey = (b.top + b.bottom) / 2 - cy, f = ex * dx + ey * dy;
      if (f <= 4) continue;
      let off2 = dx ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right), s = f + off2 * 3 + Math.abs(dx ? ey : ex) * 0.35;
      s < bs && (bs = s, best = e);
    }
    !best && dy && (best = dy > 0 ? L[0] : L[L.length - 1]), best && focus(best);
  }
  function press(e) {
    if (!e || e.disabled) return;
    if (band2.snap(), e.dataset.emin && !e.dataset.hazir) {
      e.dataset.hazir = e.textContent, e.textContent = t("emin"), play("ui_open"), place();
      return;
    }
    let a = e.dataset.a;
    a && A[a] && A[a](e);
  }
  function back() {
    if (!(scr === "menu" || scr === "load" || scr === "hud" || scr === "finish")) {
      if (play("ui_back"), scr === "pause") return A.resume();
      if (scr === "settings") return go(setFrom === "menu" ? "menu" : "pause");
      if (scr === "lobby")
        return lob !== "choose" ? (leave(), lob = "choose", go("lobby")) : go("menu");
      if (scr === "chapters" && mode === "online") return go("lobby");
      go("menu");
    }
  }
  function leave() {
    if (role)
      try {
        game?.leave?.();
      } catch {
      }
    role = null, partner = !1, code = "", err = "";
  }
  function hints() {
    return `<div class="hint">${device === "pad" ? `<span><kbd>✚</kbd>${t("hint_nav")}</span><span><kbd>A</kbd>${t("hint_ok")}</span><span><kbd>B</kbd>${t("hint_back")}</span>` : `<span><kbd>↑ ↓ ← →</kbd>${t("hint_nav")}</span><span><kbd>Enter</kbd>${t("hint_ok")}</span><span><kbd>Esc</kbd>${t("hint_back")}</span>`}</div>`;
  }
  let geri = () => `<button class="geri" data-n data-a="back"><svg viewBox="0 0 10 12" fill="currentColor"><path d="M9 1v10L1 6z"/></svg>${t("back")}</button>`, R = {
    menu() {
      let it = ["solo", "local", "online", "socks", "settings", ...game?.canQuit === !1 ? [] : ["quit"]];
      return S.menu.innerHTML = `<div class="col"><h1 class="logo"></h1><div><nav class="list">${it.map((k, i) => `<button data-n data-i="${i}" data-a="${k}">${t(k)}</button>`).join("")}</nav><p class="desc" style="margin-top:.7em"></p></div></div>`, $(".logo", S.menu).append(logo), sc?.view("main", "tumble"), navs()[lastMenu];
    },
    socks() {
      return S.socks.innerHTML = geri() + `<h1>${t("socks_d")}</h1>` + [0, 1].map((i) => {
        let c = pickOf(selection[i]) || chars[0];
        return `<div class="slot" style="left:${i ? 66 : 34}%" data-slot="${i}"><small>${t(mode === "online" && role && i === (role === "host" ? 0 : 1) ? "mine" : i ? "right" : "left")}</small><b class="${c.ad.length > 17 ? "uz" : ""}">${esc(c.ad)}</b><p>${esc(c.soz || "")}</p><div class="rk">${renks(c).map((r, k) => `<button data-n data-a="color" data-i="${i}" data-r="${k}" class="${selection[i].renk === k ? "sec" : ""}" style="background:${esc(r)}" aria-label="${t("color")} ${k + 1}" aria-pressed="${selection[i].renk === k}"></button>`).join("")}</div><button class="ar l" data-n data-a="prev" data-i="${i}" aria-label="‹">${AR}</button><button class="ar r" data-n data-a="nxt" data-i="${i}" aria-label="›">${AL}</button></div>`;
      }).join(""), S.socks.insertAdjacentHTML("beforeend", `<div class="lastik"><h2>${t("l_baslik")}</h2>${rep.lastikler().map((l) => `<button data-n data-a="lastik" data-l="${l.id}" class="${l.sec ? "sec" : ""} ${l.acik ? "" : "kapali"}" aria-pressed="${l.sec}"><i style="background-image:url(${ornek(l.id)})"></i><span>${t("l_" + l.id)}${l.yeni ? ` <em>${t("l_yeni")}</em>` : ""}</span>${l.acik ? "" : `<small>${sart(l)}</small>`}</button>`).join("")}</div>`), sc?.view("socks", "show"), sc?.led(t("socks_led"), 9), $(".ar.r", S.socks);
    },
    lobby() {
      let h = "", cells = () => [0, 1, 2, 3, 4].map((i) => `<div class="${lob === "join" && i === code.length ? "im" : ""}">${esc(code[i] || "")}</div>`).join("");
      lob === "choose" ? h = `<h2>${t("room")}</h2><button class="big" data-n data-a="host"><b>${t("open")}</b><span>${t("open_d")}</span></button><button class="big" data-n data-a="join"><b>${t("join")}</b><span>${t("join_d")}</span></button>` : lob === "host" ? h = `<h2>${t("yourcode")}</h2><div class="kod" style="margin-left:0;padding-left:0">${cells()}</div><p class="st ${err ? "err" : ""}">${t(err ? "e_" + err : code ? partner ? "paired" : "waiting" : "opening")}</p><div class="acts">${err ? `<button class="btn pr" data-n data-a="host">${t("retry")}</button>` : `<button class="btn pr" data-n data-a="topick" ${partner ? "" : "disabled"}>${t("pick")}</button><button class="btn" data-n data-a="copy" ${code ? "" : "disabled"}>${t("copy")}</button>`}</div>` : lob === "join" ? h = `<h2>${t("entercode")}</h2><label class="kod" data-n data-a="connect">${cells()}<input maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${t("entercode")}" value="${esc(code)}"></label><p class="st ${err ? "err" : ""}">${t(err ? "e_" + err : "join_d")}</p><div class="acts"><button class="btn pr" data-n data-a="connect" ${code.length === 5 ? "" : "disabled"}>${t("connect")}</button></div>` : h = `<h2>${t(lob === "connecting" ? "connecting" : "paired")}</h2><div class="kod" style="margin-left:0;padding-left:0">${cells()}</div><p class="st">${lob === "connecting" ? "" : t("waithost")}</p>`, S.lobby.innerHTML = geri() + `<div class="label">${h}</div>`, sc?.view("lobby", partner || lob === "guest" ? "pair" : "wait"), sc?.led(code || t("online_led"), partner ? 16 : 4);
      let inp = $(".kod input", S.lobby);
      return inp && (inp.oninput = () => {
        let v = [...inp.value.toUpperCase()].filter((c) => ABC.includes(c)).join("").slice(0, 5);
        v !== code && (code = v, err = "", play("ui_move")), R.lobby(), focus($(".kod", S.lobby), !0, !0), code.length === 5 && focus($(".btn", S.lobby), !0);
      }, inp.focus(), inp.setSelectionRange(9, 9)), $(".label [data-n]:not([disabled])", S.lobby) || $(".geri", S.lobby);
    },
    chapters() {
      if (S.chapters.innerHTML = geri() + `<h1>${t("chapters")}</h1>` + BOLUMLER.map((c, i) => `<button class="tw" data-n data-a="chapter" data-c="${i}" aria-label="${t(c)}${open(i) ? "" : ", " + t("locked", t(BOLUMLER[i - 1]))}">${open(i) && c !== freshDry ? "" : `<span class="kilit"><svg viewBox="0 0 40 48"><path d="M10 22v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#dfe6ea" stroke-width="6"/><rect x="3" y="20" width="34" height="26" rx="6" fill="#ffc233"/><path d="M20 29v8" stroke="#22303a" stroke-width="5" stroke-linecap="round"/></svg>${t("closed")}</span>`}</button>`).join("") + '<div class="info" aria-live="polite"></div>', sc?.view("chapters", "towels"), sc?.led(t("chapters"), 12), BOLUMLER.forEach((c, i) => sc?.wet(i, open(i) && c !== freshDry ? 0 : 1, !0)), freshDry) {
        let f = freshDry, i = BOLUMLER.indexOf(f);
        freshDry = null, sel = i, later(() => {
          sc?.wet(i, 0), S.chapters.querySelector(`[data-c="${i}"] .kilit`)?.classList.add("acil"), play("unlock"), toast(t("dried", t(f)));
        }, 900);
      }
      return layTowels(), $(`[data-c="${sel}"]`, S.chapters);
    },
    settings() {
      let sl = (k, lab, a = 0, b = 1) => `<div class="opt" data-n data-adj="${k}" role="slider" tabindex="-1" aria-label="${t(lab)}" aria-valuemin="${a}" aria-valuemax="${b}" aria-valuenow="${set[k]}"><svg viewBox="0 0 32 32">${IC[k]}</svg><b>${t(lab)}</b><div class="slider"><i></i><u></u><s></s></div></div>`, pk = (k, ic, lab, v) => `<button class="opt" data-n data-adj="${k}" data-a="cycle"><svg viewBox="0 0 32 32">${IC[ic]}</svg><b>${t(lab)}</b><span class="pick">${AR}<span>${v}</span>${AL}</span></button>`, yn = (v) => t(v ? "on" : "off"), K = (...a) => a.map((x) => `<kbd>${x}</kbd>`).join(" "), rows = [["c_move", "W A S D", "← → ↑ ↓", "L"], ["c_jump", "Space", "Shift ▸", "A"], ["c_grab", "E", "Enter", "RT"], ["c_sling", "F", "Ctrl ▸", "LT"], ["c_reel", "Q", "⌫", "X"], ["c_swap", "Tab", "", "Y"], ["c_back", "R", "Del", "Back"], ["c_skip", "H", "", "B"], ["c_pause", "Esc", "", "Start"]];
      return S.settings.classList.toggle("oyunda", setFrom !== "menu"), S.settings.innerHTML = geri() + `<div class="label"><h2>${t("care")}</h2><div>${sl("master", "master")}${sl("music", "music")}${sl("sfx", "sfx")}${sl("ambience", "ambience")}${sl("sensitivity", "camera", 0.2, 3)}${pk("invertY", "invertY", "invert", yn(set.invertY))}${pk("shake", "shake", "shake", yn(set.shake))}${pk("ipucu", "ipucu", "hints", yn(guide.on))}${pk("hayalet", "hayalet", "ghost", yn(rep.hayalet))}${pk("quality", "quality", "quality", t({ low: "q0", mid: "q1", high: "q2" }[set.quality]))}${pk("full", "full", "fullscreen", yn(tamMi()))}${pk("lang", "lang", "language", LANGS[lang])}</div><div><h3>${t("controls")}</h3><table><tr><th></th><th>${t("p1")}</th><th>${t("p2")}</th><th>${t("pad")}</th></tr>${rows.map((r) => `<tr><td>${t(r[0])}</td>${r.slice(1).map((k) => `<td>${k ? K(k) : ""}</td>`).join("")}</tr>`).join("")}</table><div class="emek"><h3>${t("credits")}</h3>FluidR3 GM soundfont, © 2000-2002, 2008 Frank Wen, MIT<br>three.js, © three.js authors, MIT<br>Sofia Sans, SIL Open Font License 1.1</div></div></div>`, ["master", "music", "sfx", "ambience", "sensitivity"].forEach(drawSlider), setFrom === "menu" && (sc?.view("settings", "tumble"), sc?.led(t("settings_led"), 10)), navs()[1];
    },
    // duraklatma: girdiler role göre. emin: öbür oyuncuyu da etkileyen seçim iki basışta olur
    pause() {
      let net = mode === "online", g = net && role === "guest", h = net && role === "host", I = [["resume", "resume"], ["checkpoint", "checkpoint", net ? "d_cp2" : "d_cp"], ...role === "host" && !net && partner ? [["together", "together", "d_together"]] : [], ...sonKod && !net ? [["rejoin", "rejoin", "d_rejoin"]] : [], ...g ? [] : [["restart", "restart", net ? "d_re2" : "d_re", h], ["tochapters", "tochapters", net ? "d_ch2" : "d_ch", h]], ["settings", "settings"], ["tomenu", g ? "leaveroom" : h ? "closeroom" : "tomenu", g ? "d_leave" : h ? "d_close" : "", net]], not = g ? t("n_guest") : role === "host" && !net && !partner && code ? t("n_kod", code) : "";
      return S.pause.innerHTML = `<div class="label"><h2>${t(net ? "paused_online" : "paused")}</h2><nav class="list">${I.map(([a, l, d, e]) => `<button data-n data-a="${a}" data-d="${d ? t(d) : ""}" ${e ? 'data-emin="1"' : ""}>${t(l)}</button>`).join("")}</nav><p class="ne" aria-live="polite"></p>${not ? `<p class="not">${not}</p>` : ""}</div>`, navs()[0];
    },
    hud() {
      return hudInit(), null;
    },
    load() {
      return S.load.innerHTML = `<div><svg viewBox="0 0 100 100"><defs><clipPath id="ct-cam"><circle cx="50" cy="50" r="36"/></clipPath></defs><circle cx="50" cy="50" r="48" fill="#dfe6ea"/><circle cx="50" cy="50" r="39" fill="#1b2a30"/><g clip-path="url(#ct-cam)"><rect width="100" height="100" fill="#0a2d36"/><path class="su" fill="#4fc0d8"/><path class="kp" fill="none" stroke="#f2fdff" stroke-width="5" stroke-linecap="round" stroke-dasharray="0 6.5"/></g><path d="M25 38q6-15 21-18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/></svg><p>${t(chap || "loading")}</p>${chap ? `<small>${t("loading")}</small>` : ""}</div>`, null;
    },
    finish() {
      return null;
    }
  };
  function go(s, o = {}) {
    if (dead) return;
    S[scr]?.classList.remove("on"), s !== "hud" && s !== "pause" && s !== "settings" && s !== "finish" && S.hud.classList.remove("on");
    let dk = s === "pause" || s === "settings" && setFrom !== "menu";
    if (dk !== ducked) {
      ducked = dk;
      try {
        game?.audio?.duck?.(dk);
      } catch {
      }
    }
    for (let k in S) k !== s && k !== "hud" && S[k].classList.remove("on");
    scr = el.dataset.ekran = s, cur?.classList.remove("cur"), cur = null, OYUN(s) && (document.activeElement?.closest?.(".ct") && document.activeElement.blur(), band2.target(null));
    let f = R[s](o);
    S[s].classList.add("on"), (s === "pause" || s === "settings" && setFrom !== "menu") && inGame && S.hud.classList.add("on"), s === "menu" && S[s].insertAdjacentHTML("beforeend", hints()), isMenu(s) && music(), f ? focus(f, !0, !band2.on) : band2.target(null), api.menuActive = isMenu(s);
  }
  let mus = "", ducked = !1;
  function music() {
    if (mus !== "menu") {
      mus = "menu";
      try {
        game?.audio?.music?.("menu");
      } catch {
      }
    }
  }
  function refresh(keep) {
    let k = cur && [cur.dataset.a, cur.dataset.adj, cur.dataset.i, cur.dataset.c, cur.dataset.r, cur.dataset.l].join();
    R[scr](), cur = null;
    let e = navs().find((e2) => [e2.dataset.a, e2.dataset.adj, e2.dataset.i, e2.dataset.c, e2.dataset.r, e2.dataset.l].join() === k) || navs()[0];
    focus(e, !0, !0);
  }
  function info() {
    let c = BOLUMLER[sel], ok = open(sel), n = (prog.pegs[c] || []).filter(Boolean).length;
    $(".info", S.chapters).innerHTML = `<div><b>${sel + 1}. ${t(c)}</b><p>${ok ? t(c + "_d") : t("locked", t(BOLUMLER[sel - 1]))}</p></div><div>${ok ? `<div class="pegs">${[0, 1, 2].map((i) => `<span class="${prog.pegs[c]?.[i] ? "" : "peg0"}">${PEG(i === 1 ? "#e23f28" : "#ffc233")}</span>`).join("")}</div>${prog.toplam[c] ? `<p class="dg">${DUGME()} ${rep.dugme(c).var} / ${prog.toplam[c]}</p>` : ""}` : ""}</div>${ok ? `<p style="grid-column:1/-1">${prog.best[c] ? `${t("best")} ${fmt(prog.best[c])}` : t("notyet")}</p>` : ""}`;
  }
  function layTowels() {
    if (!sc) return;
    let w = el.clientWidth, h = el.clientHeight;
    S.chapters.querySelectorAll(".tw").forEach((b, i) => {
      let r = sc.rect(i, w, h);
      b.style.cssText = `left:${r.left - 6}px;top:${r.top - 14}px;width:${r.right - r.left + 12}px;height:${r.bottom - r.top + 22}px`;
    }), cur?.classList.contains("tw") && place();
  }
  let RG = { master: [0, 1], music: [0, 1], sfx: [0, 1], ambience: [0, 1], sensitivity: [0.2, 3] };
  function drawSlider(k) {
    let o = $(`[data-adj="${k}"]`, S.settings);
    if (!o) return;
    let [a, b] = RG[k], p = (set[k] - a) / (b - a) * 100;
    $("u", o).style.width = p + "%", $("s", o).style.left = p + "%", o.setAttribute("aria-valuenow", set[k].toFixed(2));
  }
  function adjust(e, d) {
    let k = e.dataset.adj;
    if (RG[k]) {
      let [a, b] = RG[k];
      set[k] = clamp3(+(set[k] + d * (b - a) / (k === "sensitivity" ? 28 : 20)).toFixed(3), a, b), drawSlider(k), pushSettings(), play("ui_move");
      return;
    }
    if ((k === "invertY" || k === "shake") && (set[k] = !set[k]), k === "ipucu" && (guide.on = !guide.on), k === "hayalet" && (rep.hayalet = !rep.hayalet), k === "quality") {
      let q = ["low", "mid", "high"];
      set.quality = q[(q.indexOf(set.quality) + d + 3) % 3];
    }
    if (k === "lang") {
      let L = Object.keys(LANGS);
      lang = L[(L.indexOf(lang) + d + L.length) % L.length], ls.set("dil", lang), el.lang = lang;
    }
    if (k === "full") {
      play("ui_select"), tamEkran(!tamMi());
      return;
    }
    pushSettings(), play("ui_select"), refresh();
  }
  let tamMi = () => !!document.fullscreenElement || innerWidth >= screen.width - 2 && innerHeight >= screen.height - 2;
  function tamYaz() {
    let s = scr === "settings" && $('[data-adj="full"] .pick>span', S.settings);
    s && (s.textContent = t(tamMi() ? "on" : "off"));
  }
  let tamT = 0;
  function tamEkran(ac) {
    let kabuk = /Electron/.test(navigator.userAgent);
    clearTimeout(tamT), !ac && document.fullscreenElement && document.exitFullscreen().catch(() => {
    }), kabuk && window.open("ct-ekran:" + (ac ? "tam" : "pencere"));
    let son = () => {
      dead || (tamMi() !== ac && (ac ? document.documentElement.requestFullscreen?.().catch(() => toast(t("f11"))) : toast(t("f11"))), tamYaz());
    };
    kabuk || !ac ? tamT = setTimeout(son, 700) : son();
  }
  let sart = (l) => t(l.dugme ? "l_dugme" : "l_mandal", l.dugme || l.mandal);
  function begin(c) {
    sonKod = "", guide.reset(), chap = c, go("load"), load(0), game?.start?.({ chapter: c, mode });
  }
  function cyc(i, d) {
    let n = chars.findIndex((c) => c.k === selection[i].karakter);
    selection[i] = mk(chars[(n + d + chars.length) % chars.length]), picked();
  }
  function picked() {
    ls.set("coraplar", selection), sc?.setSocks(selection), play("ui_move"), refresh();
  }
  let A = {
    back,
    solo() {
      mode = "solo", play("ui_select"), go("chapters");
    },
    local() {
      mode = "local", play("ui_select"), go("chapters");
    },
    online() {
      mode = "online", lob = role ? lob : "choose", play("ui_open"), go("lobby");
    },
    socks() {
      play("ui_open"), go("socks");
    },
    settings() {
      setFrom = scr === "pause" ? "pause" : "menu", play("ui_open"), go("settings");
    },
    quit() {
      play("ui_back"), sc?.led(t("quit_led"), 0), later(() => game?.exit ? game.exit() : window.close(), 250);
    },
    prev: (e) => cyc(+e.dataset.i, -1),
    color: (e) => {
      selection[+e.dataset.i].renk = +e.dataset.r, picked();
    },
    nxt: (e) => cyc(+e.dataset.i, 1),
    cycle: (e) => adjust(e, 1),
    lastik(e) {
      let id = e.dataset.l;
      if (!rep.tak(id)) {
        play("get_wet"), e.classList.remove("shake"), e.offsetWidth, e.classList.add("shake");
        return;
      }
      rep.gorundu(id), play("twang"), sc?.lastik(rep.secili()), scr === "socks" ? refresh() : (e.disabled = !0, e.textContent = t("l_takili"), focus(navs()[0], !0));
    },
    async host() {
      leave(), sonKod = "", role = "host", lob = "host", play("ui_select"), go("lobby");
      let mine = /* @__PURE__ */ Symbol();
      A.tok = mine;
      try {
        let c = await game.host();
        if (A.tok !== mine || lob !== "host") return;
        code = String(c);
      } catch (e) {
        if (A.tok !== mine || lob !== "host") return;
        role = null, err = T.tr["e_" + e?.reason] ? e.reason : "offline", play("ui_back");
      }
      scr === "lobby" && go("lobby");
    },
    join() {
      leave(), lob = "join", play("ui_select"), go("lobby");
    },
    async connect() {
      if (sonKod = "", code.length < 5) {
        $(".kod input", S.lobby)?.focus();
        return;
      }
      let mine = /* @__PURE__ */ Symbol();
      A.tok = mine, err = "", lob = "connecting", role = "guest", play("ui_select"), go("lobby");
      try {
        if (await game.join(code), A.tok !== mine || lob !== "connecting") return;
        partner = !0, lob = "guest", play("sock_happy");
      } catch (e) {
        if (A.tok !== mine || lob !== "connecting") return;
        role = null, lob = "join", err = T.tr["e_" + e?.reason] ? e.reason : "offline", play("ui_back");
      }
      scr === "lobby" && go("lobby");
    },
    copy() {
      navigator.clipboard?.writeText(code).then(() => toast(t("copied")), () => toast(code)), play("ui_select");
    },
    topick() {
      play("ui_select"), go("chapters");
    },
    chapter(e) {
      let i = +e.dataset.c;
      if (role === "guest") return toast(t("hostpicks"));
      if (!open(i)) {
        play("get_wet");
        let n = $(".info", S.chapters);
        n.classList.remove("shake"), n.offsetWidth, n.classList.add("shake");
        return;
      }
      play("ui_select"), begin(BOLUMLER[i]);
    },
    resume() {
      play("ui_select"), go("hud"), game?.resume?.();
    },
    checkpoint() {
      play("ui_select"), go("hud"), game?.resume?.(), game?.toCheckpoint?.();
    },
    restart() {
      play("ui_select"), go("hud"), game?.resume?.(), game?.restart?.();
    },
    tomenu() {
      play("ui_back"), inGame = !1, sonKod = "", leave(), game?.quit?.(), go("menu");
    },
    together() {
      mode = "online", play("ui_select"), begin(chap);
    },
    rejoin() {
      let k = sonKod;
      inGame = !1, game?.quit?.(), mode = "online", code = k, A.connect();
    },
    next() {
      begin(BOLUMLER[BOLUMLER.indexOf(chap) + 1]);
    },
    again() {
      begin(chap);
    },
    tochapters() {
      inGame = !1, game?.quit?.(), go("chapters");
    }
  }, H = {};
  function hudInit() {
    if (H.ok) return;
    S.hud.insertAdjacentHTML("afterbegin", `<div class="ip"><svg viewBox="0 0 340 42"><path d="M4 8Q170 24 336 8" fill="none" stroke="#fff1dc" stroke-width="3.500" stroke-linecap="round"/><path class="yol" d="M4 8Q170 24 336 8" fill="none" stroke="#f0452b" stroke-width="4.500" stroke-linecap="round" pathLength="100"/><g class="mn"><g transform="translate(-9 -14) scale(.76)">${PEG("#ffc233").replace(/<\/?svg[^>]*>/g, "")}</g></g></svg></div><div class="sure"></div><div class="ortak" role="status"></div><div class="yan"><p class="par"></p><p class="dg"></p></div>
  <div class="cift"><svg viewBox="0 0 250 100"><path class="ls" fill="none" stroke="#7d1809" stroke-linecap="round"/><path class="l" fill="none" stroke-linecap="round"/>${[0, 1].map((i) => `<g class="c${i}"><clipPath id="ct-w${i}"><path d="${SOCK}"/></clipPath><path d="${SOCK}" class="gv" stroke="#fff1dc" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#ct-w${i})"><rect y="0" width="70" height="13" fill="#fff1dc"/><path class="w" fill="#2f9fc4" opacity=".88" stroke="#d6f6ff" stroke-width="3.5"/></g><g class="yuz"></g><g class="gr" transform="translate(11 -20) scale(.8)">${PEG("#ffc233").replace(/<\/?svg[^>]*>/g, "")}</g></g>`).join("")}<text class="n0" x="38" y="98"></text><text class="n1" x="212" y="98"></text></svg></div><div class="prompt"></div>`);
    let q = (s) => $(s, S.hud);
    guide && S.hud.append(...S.hud.querySelectorAll(".hedef,.yon,.kart")), H = { ok: 1, yol: q(".yol"), mn: q(".mn"), sure: q(".sure"), or: q(".ortak"), par: q(".par"), dg: q(".yan .dg"), l: q(".l"), ls: q(".ls"), c: [q(".c0"), q(".c1")], w: [q(".c0 .w"), q(".c1 .w")], g: [q(".c0 .gr"), q(".c1 .gr")], gv: [q(".c0 .gv"), q(".c1 .gv")], n: [q(".n0"), q(".n1")], p: q(".prompt"), ph: 0, sc: [1, 1], f: [0, 1].map((i) => createFace(q(`.c${i} .yuz`), i)) };
  }
  let KEY = { tutun: ["E", "RT"], sapan: ["F", "LT"], topla: ["Q", "X"], kay: ["W", "L"], yayli: ["Space", "A"], atla: ["Space", "A"], bekle: ["E", "RT"], vazgec: ["Space", "A"], ortak: ["E", "RT"], birak: ["Space", "A"] }, guide = createGuide({ el: S.hud, t, toast: (x) => toast(x), play, store: ls, K: PEG, sock: SOCK, colors: () => selection.map(renkOf), device: () => device, visible: () => scr === "hud" }), sonIp = null;
  function hud(s = {}) {
    sonIp = s.prompt, H.ok || hudInit(), H.ph += 0.08;
    let p = clamp3(s.progress || 0, 0, 1), X = 4 + 332 * p, Y = 8 + 32 * p * (1 - p);
    H.yol.setAttribute("stroke-dasharray", `${p * 100} 200`), H.mn.setAttribute("transform", `translate(${X} ${Y})`);
    let tm = fmt(s.time);
    rep.time(s.time || 0), tm !== H.tm && (H.sure.textContent = H.tm = tm, yan(s.time || 0));
    let k = clamp3(s.tension || 0, 0, 1), j = k > 0.8 ? Math.sin(H.ph * 22) * (k - 0.8) * 14 : 0, d = `M52 44Q125 ${44 + 42 * (1 - Math.min(1, k * 1.4)) + j} 198 44`;
    H.l.setAttribute("d", d), H.ls.setAttribute("d", d), H.l.style.strokeWidth = 9 - k * 5, H.ls.style.strokeWidth = 12 - k * 5, H.l.style.stroke = k > 0.8 ? "#ffd23f" : "#f0452b", [0, 1].forEach((i) => {
      let pl = s.players?.[i] || {}, act = s.active == null || mode !== "solo" || s.active === i;
      H.sc[i] += ((act ? 1 : 0.8) - H.sc[i]) * 0.2;
      let w = H.sc[i] * 0.98;
      H.c[i].setAttribute("transform", i ? `translate(236 76) scale(${-w} ${w}) translate(0 -72)` : `translate(14 76) scale(${w}) translate(0 -72)`), H.c[i].style.opacity = act ? 1 : 0.75, H.f[i](k, { grip: !!pl.grip, act });
      let y = 74 - 74 * clamp3(pl.wet || 0, 0, 1);
      H.w[i].setAttribute("d", `M0 ${y}q9 ${-4 * Math.sin(H.ph)} 18 0t18 0 18 0 18 0V80H0z`), H.g[i].style.display = pl.grip ? "" : "none";
      let col = renkOf(selection[i]);
      col !== H["r" + i] && (H["r" + i] = col, H.gv[i].setAttribute("fill", col));
      let nm = pl.name || "";
      nm !== H["nm" + i] && (H.n[i].textContent = H["nm" + i] = nm);
    });
    let pr = s.prompt && !guide.teaching ? s.prompt + device + lang : "";
    pr !== H.pr && (H.pr = pr, H.p.classList.toggle("on", !!pr), H.p.classList.toggle("duz", !!pr && !KEY[s.prompt]), pr && (H.p.innerHTML = KEY[s.prompt] ? `<kbd>${KEY[s.prompt][device === "pad" ? 1 : 0]}</kbd>${t("prompt_" + s.prompt)}` : esc(s.prompt)));
  }
  let OR = { menu: !1, weak: !1 };
  function ortak(o) {
    OR = { ...OR, ...o }, H.ok || hudInit();
    let k = OR.weak ? "o_zayif" : OR.menu ? "o_menu" : "";
    H.or.classList.toggle("on", !!k), k && (H.or.textContent = t(k));
  }
  function yan(sn) {
    let D = rep.dugme(chap), p = pars[chap], gec = sn > p, k = [chap, lang, gec, D.var, D.top].join();
    k !== H.yk && (H.par.innerHTML = p ? `${PEG("#e23f28")} ${fmt(p)}` : "", H.par.classList.toggle("gec", gec), H.dg.innerHTML = D.top ? `${DUGME()} ${D.var} / ${D.top}` : "", H.yk && D.var > H.dv && H.yk.startsWith(chap) && (H.dg.classList.remove("hop"), H.dg.offsetWidth, H.dg.classList.add("hop")), H.yk = k, H.dv = D.var);
  }
  function toast(x, cls = "") {
    for (let e of $(".toasts").children) e.textContent === String(x) && e.remove();
    let n = document.createElement("div");
    for (n.className = "toast " + cls, n.textContent = x, $(".toasts").append(n), later(() => n.remove(), cls === "uzun" ? 5e3 : 2700); $(".toasts").children.length > 3; ) $(".toasts").firstChild.remove();
  }
  let lp = 0;
  function load(p) {
    lp = clamp3(p, 0, 1);
    let y = 88 - 76 * lp, su = $(".su", S.load);
    if (!su) return;
    let d = `M0 ${y}`;
    for (let x = 0; x < 100; x += 20) d += "q5 -4 10 0t10 0";
    su.setAttribute("d", d + "V100H0z"), $(".kp", S.load).setAttribute("d", d);
  }
  let bitisDugme = () => `<div class="acts">${role === "guest" ? `<p style="font-size:1.4em;width:100%;text-align:center">${t("waithost")}</p><button class="btn" data-n data-a="tomenu">${t("tomenu")}</button>` : `${BOLUMLER[BOLUMLER.indexOf(chap) + 1] ? `<button class="btn pr" data-n data-a="next">${t("next")}</button>` : ""}<button class="btn" data-n data-a="again">${t("again")}</button><button class="btn" data-n data-a="tochapters">${t("chapters")}</button><button class="btn" data-n data-a="tomenu">${t("tomenu")}</button>`}</div>`;
  function finish({ chapter, time, falls = 0 }) {
    chap = chapter || chap, inGame = !0, mus = "";
    let i = BOLUMLER.indexOf(chap), wasOpen = open(Math.min(i + 1, 3)), pg = [!0, time <= pars[chap], falls === 0], old = prog.best[chap], nb = !old || time < old;
    nb && (prog.best[chap] = time), prog.pegs[chap] = pg.map((v, k) => v || !!prog.pegs[chap]?.[k]), prog.done.includes(chap) || prog.done.push(chap), ls.set("ilerleme", prog);
    let D = rep.dugme(chap), yl = rep.lastikler().filter((l) => l.yeni);
    yl.forEach((l) => rep.gorundu(l.id));
    let sl = rep.lastikler().filter((l) => !l.acik).sort((a, b) => a.kalan - b.kalan)[0], kacan = D.liste?.find((d) => !d.var), alt = ["", pg[1] ? "" : t("pg2_kac", Math.ceil(time - pars[chap])), pg[2] ? "" : t("pg3_kac", falls | 0)];
    nb && rep.rekor(chap);
    let nx = BOLUMLER[i + 1];
    nx && !wasOpen && (freshDry = nx), sel = nx ? i + 1 : i;
    let guest = role === "guest";
    S.finish.innerHTML = `<div class="baslik"></div><div class="askı">${[t("pg1"), t("pg2", fmt(pars[chap])), t("pg3")].map((x, k) => `<div class="${pg[k] ? "tak" : ""}"><span class="${pg[k] ? "" : "peg0"}">${PEG(k === 1 ? "#e23f28" : "#ffc233")}</span>${x}${alt[k] ? `<small>${alt[k]}</small>` : ""}</div>`).join("")}</div>${D.top ? `<div class="dgs"><div>${(D.liste || []).map((d, k) => `<span class="${d.var ? "" : "yok"} ${d.yeni ? "yeni" : ""}">${DUGME(DRENK[k % 3])}</span>`).join("")}</div><p>${t("t_dugme", D.var + " / " + D.top)}${kacan ? `. ${t("d_ipucu", t("k_" + kacan.ad) === "k_" + kacan.ad ? kacan.ad : t("k_" + kacan.ad))}` : ""}</p></div>` : ""}${yl.length ? `<div class="odul"><i style="background-image:url(${ornek(yl[0].id)})"></i><b>${t("l_acildi", t("l_" + yl[0].id))}</b><button class="btn" data-n data-a="lastik" data-l="${yl[0].id}">${t("l_tak")}</button></div>` : sl ? `<div class="odul az"><i style="background-image:url(${ornek(sl.id)})"></i><span>${t(sl.dugme ? "l_kald" : "l_kalm", sl.kalan).replace("{y}", t("l_" + sl.id))}</span></div>` : ""}<div class="skor"><div><b>${fmt(time)}</b>${nb && old ? `<em>${t("newbest")} −${(old - time).toFixed(1).replace(".", t("ondalik"))} ${t("sn")}</em>` : old && !nb ? `${t("best")} ${fmt(old)}` : t("time")}</div><div><b>${falls | 0}</b>${t("falls")}</div></div>${bitisDugme()}`, $(".baslik", S.finish).append(knit([t(nx ? "finish" : "finish_all")], { s: 9 })), S.finish.querySelectorAll(".tak svg").forEach((s, k) => {
      s.style.animationDelay = 0.5 + k * 0.32 + "s", later(() => play("checkpoint"), 500 + k * 320);
    }), S.hud.classList.remove("on"), play(nx ? "chapter_win" : "final_win"), go("finish"), focus($(".acts [data-n]", S.finish), !0, !0);
  }
  function pause() {
    scr === "hud" && (play("ui_open"), game?.pause?.(), go("pause"));
  }
  let on = (o, e, f, c) => {
    o.addEventListener(e, f, c), off.push(() => o.removeEventListener(e, f, c));
  }, off = [];
  on(window, "keydown", (e) => {
    if (device = "key", scr === "hud") {
      e.code === "Escape" ? (e.preventDefault(), pause()) : e.code === "KeyH" && !e.repeat && guide.skip() && play("ui_back");
      return;
    }
    if (scr === "load" || !scr) return;
    let typing = e.target.matches?.(".ct input"), m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] }[e.code];
    if (m && !(typing && (e.code.startsWith("Key") || m[0])))
      e.preventDefault(), step(...m);
    else if (e.code === "Enter" || e.code === "NumpadEnter" || e.code === "Space" && !typing)
      e.preventDefault(), e.repeat || press(cur);
    else if (e.code === "Escape" || e.code === "Backspace" && !typing)
      e.preventDefault(), e.repeat || back();
    else if (e.code === "Tab") {
      e.preventDefault();
      let L = navs();
      focus(L[(L.indexOf(cur) + (e.shiftKey ? -1 : 1) + L.length) % L.length]);
    } else if (!typing) return;
    e.stopImmediatePropagation();
  }, !0), on(document, "pointerlockchange", () => {
    !document.pointerLockElement && scr === "hud" && pause();
  }), on(el, "pointermove", (e) => {
    let r = el.getBoundingClientRect();
    sc?.pointer((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1), device = "key";
    let n = e.target.closest?.("[data-n]");
    n && !n.disabled && n !== cur && !drag && focus(n), drag && slide(e);
  }), on(window, "resize", tamYaz), on(document, "fullscreenchange", tamYaz);
  let drag = null, slide = (e) => {
    let k = drag.dataset.adj, [a, b] = RG[k], r = $(".slider", drag).getBoundingClientRect();
    set[k] = +(a + (b - a) * clamp3((e.clientX - r.left) / r.width, 0, 1)).toFixed(3), drawSlider(k);
  };
  on(el, "pointerdown", (e) => {
    let o = e.target.closest?.(".slider")?.closest("[data-adj]");
    o && (drag = o, focus(o, !0), slide(e), el.setPointerCapture(e.pointerId));
  });
  for (let n of ["pointerup", "pointercancel"]) on(el, n, () => {
    drag && (drag = null, pushSettings(), play("ui_select"));
  });
  on(el, "click", (e) => {
    let n = e.target.closest?.("[data-n]");
    if (!(!n || n.disabled || n.matches("[role=slider]"))) {
      if (n.matches("label")) {
        $("input", n).focus();
        return;
      }
      if (focus(n, !0), n.dataset.adj) {
        let s = e.target.closest(".pick svg");
        return adjust(n, s && s === n.querySelector(".pick svg") ? -1 : 1);
      }
      press(n);
    }
  });
  let padT = 0, padP = [];
  function pads(dt) {
    let g = [...navigator.getGamepads?.() || []].find(Boolean);
    if (!g) return;
    let b = (i) => !!g.buttons[i]?.pressed, edge = (i) => b(i) && !padP[i];
    if ((g.buttons.some((x) => x.pressed) || Math.hypot(g.axes[0], g.axes[1]) > 0.5) && (device = "pad"), scr === "hud")
      edge(9) ? pause() : edge(1) && guide.skip() && play("ui_back");
    else if (scr !== "load") {
      let x = (b(15) || g.axes[0] > 0.5) - (b(14) || g.axes[0] < -0.5), y = (b(13) || g.axes[1] > 0.5) - (b(12) || g.axes[1] < -0.5);
      padT -= dt, !x && !y ? padT = 0 : padT <= 0 && (padT = padT === 0 ? 0.38 : 0.13, y ? step(0, y) : step(x, 0)), edge(0) && press(cur), (edge(1) || scr === "pause" && edge(9)) && back();
    }
    padP = g.buttons.map((x) => x.pressed);
  }
  let raf = 0, last = 0;
  function tick(now) {
    if (dead) return;
    raf = requestAnimationFrame(tick);
    let dt = Math.min(0.05, (now - last) / 1e3 || 0);
    last = now, overlay(dt), pads(dt);
  }
  function overlay(dt) {
    if (guide.tick(dt), OYUN(scr)) {
      (cur || band2.on) && (cur = null, band2.target(null));
      return;
    }
    scr === "chapters" ? layTowels() : cur && place(), band2.update(dt);
  }
  let logo = document.createElement("span"), W = 0, HH = 0, ready = (async () => {
    if (await Promise.all([document.fonts.load('800 20px "CT Dar"', "AŞİ"), document.fonts.load('500 20px "CT Duz"', "AŞİ"), document.fonts.load('700 20px "CT Duz"', "AŞİ")]).catch(() => {
    }), !dead) {
      if (logo = knit(["ÇORABIN", "TEKİ"], { s: 10 }), sc = createScene(THREE, { createSock }), sc.makeEnv(renderer), sc.setSocks(selection), sc.lastik(rep.secili()), pushSettings(), !scr || isMenu(scr)) {
        let s = scr || "menu";
        go(s), sc.view({ menu: "main" }[s] || s, null, !0);
      }
      later(() => $(".perde")?.remove(), 650), $(".perde").style.opacity = 0;
    }
  })();
  function render(dt) {
    if (!sc || !api.menuActive) return;
    let w = el.clientWidth, h = el.clientHeight;
    (w !== W || h !== HH) && (W = w, HH = h, sc.size(w, h)), sc.update(Math.min(dt || 0, 0.05), calm);
    let r = renderer, o = [r.toneMapping, r.toneMappingExposure, r.shadowMap.enabled, r.autoClear, r.getRenderTarget()];
    r.toneMapping = THREE.ACESFilmicToneMapping, r.toneMappingExposure = 1, r.shadowMap.enabled = !0, r.autoClear = !0, r.setRenderTarget(null), r.render(sc.scene, sc.cam), [r.toneMapping, r.toneMappingExposure, r.shadowMap.enabled, r.autoClear] = o, r.setRenderTarget(o[4]);
  }
  let api = {
    menuActive: !0,
    selection,
    ready,
    render,
    hud,
    guide(s) {
      s && (scr === "hud" || scr === "pause") && (guide.frame(s, sonIp), rep.frame(s));
    },
    runStart(o) {
      ortak({ menu: !1, weak: !1 }), chap = o?.chapter || chap, rep.start(o), H.yk = "";
    },
    pickup(id) {
      rep.pickup(id), H.tm = "";
    },
    toast,
    finish,
    pause,
    loading(p) {
      p < 1 ? (scr !== "load" && go("load"), load(p)) : (load(1), guide.reset(), inGame = !0, mus = "", H.pr = null, go("hud"), S.hud.classList.add("on"));
    },
    checkpoint() {
      rep.tur ? rep.checkpoint() : toast(t("cp")), play("checkpoint");
    },
    partner(s, { oyunda = !1, ayrildi = !1 } = {}) {
      partner = s === "joined", ortak({ menu: !1, weak: !1 }), play(partner ? "sock_happy" : "ui_back");
      let oyun = ["hud", "pause", "load", "finish"].includes(scr) || scr === "settings" && setFrom !== "menu";
      if (partner)
        toast(t("pin")), role === "host" && (oyunda || scr === "finish") && (mode = "online");
      else {
        let suren = oyun && mode === "online", ev = role === "host";
        if (toast(t(ayrildi ? ev ? "pout" : "pkapat" : "pkop").replace(/\.?$/, ".") + (suren && scr !== "finish" ? " " + t("psende") : ""), "uzun"), suren && (mode = "solo", !ev)) {
          let k = code;
          leave(), sonKod = ayrildi ? "" : k;
        }
      }
      scr === "pause" ? refresh() : scr === "finish" ? ($(".acts", S.finish).outerHTML = bitisDugme(), cur = null, focus($(".acts [data-n]", S.finish), !0, !0)) : scr === "lobby" ? (!partner && role === "guest" && (leave(), lob = "choose"), go("lobby")) : !partner && scr === "chapters" && mode === "online" && go("lobby");
    },
    partnerState(o) {
      ortak(o);
    },
    show(s) {
      inGame = !1, s === "lobby" ? (mode = "online", go(role ? "lobby" : "menu")) : go("menu");
    },
    get screen() {
      return scr;
    },
    dispose() {
      dead = !0, cancelAnimationFrame(raf), timers.forEach(clearTimeout), off.forEach((f) => f()), sc?.dispose(), el.remove(), style.remove();
    },
    _test: { overlay, go, press, step, rehber: guide, rep, prog, get sc() {
      return sc;
    }, get cur() {
      return cur;
    } }
  };
  return raf = requestAnimationFrame(tick), api;
}
export {
  BOLUMLER,
  createUI
};
