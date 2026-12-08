/* Reach map: draw-in on scroll + hover/focus/tap highlighting */
(function(){
  var r=document.getElementById('reach');if(!r)return;
  var all=r.querySelectorAll('[data-m]'),svg=r.querySelector('.reach-map');
  function on(m){r.classList.add('has-active');all.forEach(function(e){e.classList.toggle('active',e.dataset.m===m)})}
  function off(){r.classList.remove('has-active');all.forEach(function(e){e.classList.remove('active')})}
  r.querySelectorAll('.node').forEach(function(e){
    e.addEventListener('mouseenter',function(){on(e.dataset.m)});e.addEventListener('mouseleave',off);
    e.addEventListener('focus',function(){on(e.dataset.m)});e.addEventListener('blur',off);
    e.addEventListener('click',function(){r.classList.contains('has-active')&&e.classList.contains('active')?off():on(e.dataset.m)});
    e.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();e.click()}});
  });
  if(!('IntersectionObserver' in window)){return}
  r.classList.add('armed');
  new IntersectionObserver(function(en,o){if(en[0].isIntersecting){r.classList.add('in');o.disconnect()}},{threshold:.25}).observe(svg);
})();
