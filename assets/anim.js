(function(){var d=document.documentElement;d.classList.add("av");
function go(){var els=document.querySelectorAll(".pcards a[data-a]");if(!els.length)return;
if(!("IntersectionObserver" in window)){[].forEach.call(els,function(e){e.classList.add("in")});return}
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.2});
[].forEach.call(els,function(e){io.observe(e)})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()})();
