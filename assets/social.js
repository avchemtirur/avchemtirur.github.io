(function(){try{
var s=document.currentScript;if(!s)return;
var u=new URL('../social.json',s.src).href;
fetch(u,{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(d){
  if(!d)return;var a=[];
  Object.keys(d).forEach(function(k){var o=d[k];if(o&&o.on===true&&/^https:\/\//.test(o.url||''))a.push(o)});
  if(!a.length)return;
  var f=document.querySelector('footer');if(!f)return;
  var w=f.querySelectorAll('.wrap');w=w[w.length-1]||f;
  var st=document.createElement('style');st.textContent='.soc{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 6px}.soc a{display:inline-block;margin:0!important;padding:8px 16px!important;border:1px solid rgba(255,255,255,.28);border-radius:30px;color:#fff;text-decoration:none;font-size:13px;letter-spacing:.4px;transition:.25s}.soc a:hover{background:#fbba00;border-color:#fbba00;color:#1a0b2e}';
  document.head.appendChild(st);
  var c=document.createElement('div');c.className='soc';
  a.forEach(function(o){var l=document.createElement('a');l.href=o.url;l.target='_blank';l.rel='noopener';l.textContent=o.label||'Link';c.appendChild(l)});
  w.appendChild(c);
}).catch(function(){});
}catch(e){}})();
