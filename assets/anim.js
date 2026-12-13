(function(){var d=document.documentElement;d.classList.add("av");
function go(){var els=document.querySelectorAll(".pcards a[data-a]");if(!els.length)return;
if(!("IntersectionObserver" in window)){[].forEach.call(els,function(e){e.classList.add("in")});return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.2});
[].forEach.call(els,function(e){io.observe(e)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();

/* keep the reading position when the language link opens the sibling page */
(function(){document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a.lang');if(!a)return;try{var h=document.documentElement;sessionStorage.setItem('avscr',JSON.stringify({p:scrollY/Math.max(1,h.scrollHeight-innerHeight),t:Date.now()}))}catch(_){}});
window.addEventListener('load',function(){try{var o=JSON.parse(sessionStorage.getItem('avscr')||'null');sessionStorage.removeItem('avscr');if(o&&Date.now()-o.t<8000&&o.p>0){var h=document.documentElement;scrollTo(0,o.p*(h.scrollHeight-innerHeight))}}catch(_){}})})();
