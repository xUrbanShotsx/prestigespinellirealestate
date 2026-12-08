/* Project page carousel arrows (page markup is rendered at build time) */
(function(){var tr=document.getElementById('pjtrack');if(!tr)return;
document.querySelectorAll('.pj-arrows button').forEach(function(b){b.onclick=function(){tr.scrollBy({left:+b.dataset.d*tr.clientWidth*.8,behavior:'smooth'})}})})();
