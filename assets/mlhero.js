/* Malayalam home hero: continuous 3D product coverflow + chemical-reaction background */
(function(){
var box=document.getElementById('mlcf');if(!box)return;
var hero=box.closest('.hero');if(!hero)return;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var P=[["tile-adhesive-640.webp","H4 ടൈൽ അഡ്ഹസീവ്"],["waterproofing-640.webp","H4 വാട്ടർപ്രൂഫിംഗ്"],["shieldx-epoxy-640.webp","H4 ShieldX എപ്പോക്സി"]];
var css='.hero{position:relative;overflow:hidden}.hero>.wrap{position:relative;z-index:3}'+
'#mlbg{position:absolute;inset:-25%;z-index:0;pointer-events:none;background:radial-gradient(circle at 28% 38%,rgba(37,99,235,.62),transparent 44%),radial-gradient(circle at 74% 34%,rgba(168,36,130,.6),transparent 44%),radial-gradient(circle at 56% 86%,rgba(101,163,13,.5),transparent 44%),radial-gradient(circle at 14% 92%,rgba(251,186,0,.45),transparent 40%),linear-gradient(135deg,#1a0b2e,#2a1247);animation:mlMove 16s ease-in-out infinite alternate,mlHue 9s linear infinite}'+
'@keyframes mlMove{0%{transform:translate(-5%,-4%) scale(1) rotate(0)}50%{transform:translate(6%,5%) scale(1.18) rotate(9deg)}100%{transform:translate(-4%,6%) scale(1.06) rotate(-7deg)}}@keyframes mlHue{to{filter:hue-rotate(360deg)}}'+
'#mlchem{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;mix-blend-mode:screen}'+
'#mlcf{position:relative;height:300px;perspective:1000px;--dx:36vw;margin-top:10px;overflow:visible}'+
'@media(min-width:760px){#mlcf{height:420px;--dx:15vw}}'+
'.mci{position:absolute;left:50%;top:0;height:100%;transform-style:preserve-3d}.mci .pz{position:relative;height:100%}'+
'.mci img{height:100%;width:auto;display:block;filter:drop-shadow(0 26px 30px rgba(0,0,0,.5));max-height:none}'+
'.mci .sh{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:8px}'+
'.mci .sh::after{content:"";position:absolute;top:-10%;bottom:-10%;width:34%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-18deg);opacity:0}'+
'.mci .rp{position:absolute;left:50%;bottom:4%;width:60%;aspect-ratio:2/1;border:2px solid rgba(120,190,255,.7);border-radius:50%;transform:translateX(-50%) scale(.2);opacity:0;pointer-events:none}'+
'.mci.c[data-k="0"] .pz{animation:aTile 1.1s cubic-bezier(.2,.9,.3,1.2) both}'+
'.mci.c[data-k="1"] .pz{animation:aWater 1.2s cubic-bezier(.2,.8,.3,1) both}'+
'.mci.c[data-k="1"] .rp{animation:aRip 1.4s ease-out .25s both}'+
'.mci.c[data-k="2"] .pz{animation:aEpoxy 1.2s cubic-bezier(.2,.8,.2,1) both}'+
'.mci.c .sh::after{animation:mlShine 1.4s ease-in-out .5s both}@keyframes mlShine{0%{left:-50%;opacity:1}100%{left:130%;opacity:1}}'+
'.mci.c img{animation:mlFloat 6s ease-in-out 1.4s infinite}@keyframes mlFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}'+
'@media(prefers-reduced-motion:reduce){#mlbg,.mci .pz,.mci img,.mci .sh::after,.mci .rp{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
hero.insertBefore(Object.assign(document.createElement('div'),{id:'mlbg'}),hero.firstChild);
var cv=document.createElement('canvas');cv.id='mlchem';hero.insertBefore(cv,hero.children[1]);
var base=(document.querySelector('link[href*="assets/site.css"]')||{href:'../assets/site.css'}).getAttribute('href').replace('site.css','');
box.innerHTML='';var cis=[];
P.forEach(function(p,i){var c=document.createElement('div');c.className='mci';c.dataset.k=i;
  c.innerHTML='<div class="pz"><img src="'+base+p[0]+'" alt="'+p[1]+'" width="640" height="640"><i class="sh"></i><i class="rp"></i></div>';
  box.appendChild(c);cis.push(c)});
var pos=0,tgt=null,last=0,vis=true,MS=2300;
function layout(){var n=cis.length,half=n/2;cis.forEach(function(c,i){var d=(((pos-i+half)%n)+n)%n-half,ad=Math.abs(d);
  var op=ad<=1?1-ad*.5:Math.max(0,(half-ad)/Math.max(.01,half-1)*.5);
  c.style.transform='translateX(-50%) translateX(calc('+d.toFixed(4)+' * var(--dx))) rotateY('+(-d*36).toFixed(2)+'deg) scale('+(1-Math.min(ad,1)*.36).toFixed(4)+')';
  c.style.opacity=op.toFixed(3);c.style.zIndex=String(Math.round(10-ad*4));
  var on=ad<.5;if(on!==c.classList.contains('c'))c.classList.toggle('c',on)})}
function frame(t){requestAnimationFrame(frame);if(!vis||document.hidden){last=0;return}
  if(!last){last=t;return}var dt=Math.min(60,t-last);last=t;pos+=dt/MS;if(pos>1e6)pos=pos%cis.length;layout()}
layout();
if(reduce){setInterval(function(){pos=Math.round(pos)+1;layout()},2500)}else requestAnimationFrame(frame);
new IntersectionObserver(function(en){vis=en[0].isIntersecting},{threshold:0}).observe(hero);
if(reduce)return;
var g=cv.getContext('2d');if(!g)return;var W=0,H=0,B=[],K=[],t0=performance.now(),l2=0,small=window.innerWidth<700;
function size(){W=cv.width=hero.clientWidth;H=cv.height=hero.clientHeight}size();window.addEventListener('resize',size);
function nb(init){return{x:Math.random()*W,y:init?Math.random()*H:H+30,r:3+Math.random()*(small?9:14),s:28+Math.random()*60,ph:Math.random()*6.28,w:10+Math.random()*22,h:Math.random()*80}}
for(var i=0;i<(small?28:44);i++)B.push(nb(true));
for(var j=0;j<5;j++)K.push({fx:.00035+Math.random()*.0004,fy:.0003+Math.random()*.0004,px:Math.random()*6.28,py:Math.random()*6.28,r:.42+Math.random()*.2,h:j*72});
function loop(t){requestAnimationFrame(loop);if(!vis||document.hidden){l2=0;return}
  var dt=l2?Math.min(60,t-l2):16;l2=t;if(!W||!H)size();
  g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);var hue=(t-t0)*.04;
  g.globalCompositeOperation='lighter';
  K.forEach(function(k){var x=W*(.5+.4*Math.sin(t*k.fx+k.px)),y=H*(.5+.4*Math.cos(t*k.fy+k.py)),r=Math.min(W,H)*k.r*(1+.18*Math.sin(t*.0011+k.px));
    var gr=g.createRadialGradient(x,y,0,x,y,r),h=(hue+k.h)%360;gr.addColorStop(0,'hsla('+h+',95%,55%,.34)');gr.addColorStop(1,'hsla('+h+',95%,55%,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)});
  g.globalCompositeOperation='source-over';
  B.forEach(function(b,i){b.y-=b.s*dt/1000;b.ph+=dt/700;var x=b.x+Math.sin(b.ph)*b.w;if(b.y<-30){B[i]=nb(false);return}
    var h=(hue+b.h)%360,fade=Math.min(1,b.y/(H*.25)+.15);
    g.beginPath();g.arc(x,b.y,b.r,0,6.283);g.fillStyle='hsla('+h+',90%,70%,'+(.10*fade)+')';g.fill();
    g.lineWidth=1.2;g.strokeStyle='hsla('+h+',100%,85%,'+(.55*fade)+')';g.stroke();
    g.beginPath();g.arc(x-b.r*.35,b.y-b.r*.35,b.r*.25,0,6.283);g.fillStyle='rgba(255,255,255,'+(.7*fade)+')';g.fill()})}
requestAnimationFrame(loop)})();
