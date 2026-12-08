/* Home page slideshow behaviour (markup is rendered at build time) */
(function(){
  var sl=document.getElementById('slides');if(!sl)return;
  var P=window.PROJECTS.filter(function(p){return p.image});
  var s=sl.querySelectorAll('.s'),d=sl.querySelectorAll('.dots button'),i=0,t;
  function go(n){i=(n+P.length)%P.length;s.forEach(function(e,k){e.classList.toggle('on',k===i)});d.forEach(function(e,k){e.classList.toggle('on',k===i)});
    document.getElementById('cn').textContent=P[i].name;document.getElementById('cs').textContent=[P[i].suburb,STATUSES[P[i].status]].filter(Boolean).join(' · ')}
  function run(){clearInterval(t);if(P.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)t=setInterval(function(){go(i+1)},6000)}
  d.forEach(function(b){b.onclick=function(){go(+b.dataset.i);run()}});go(0);run();
})();
