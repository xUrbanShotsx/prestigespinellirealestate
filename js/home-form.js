/* Home page enquiry form: custom dropdown + submit to /api/contact */
(function(){
  var f=document.getElementById('homeform');if(!f)return;
  var dd=f.querySelector('.dd'),btn=dd.querySelector('.dd-btn'),list=dd.querySelector('.dd-list'),val=dd.querySelector('.dd-val'),inp=dd.querySelector('input'),opts=[].slice.call(list.children),idx=0;
  function open(o){dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);if(o){mark(idx);setTimeout(function(){list.focus()},30)}}
  function mark(i){idx=(i+opts.length)%opts.length;opts.forEach(function(o,k){o.classList.toggle('hl',k===idx)})}
  function pick(i){idx=i;inp.value=opts[i].dataset.v;val.textContent=opts[i].textContent;val.classList.remove('ph');opts.forEach(function(o,k){o.setAttribute('aria-selected',k===i)});dd.classList.remove('open');btn.setAttribute('aria-expanded',false);btn.focus()}
  btn.onclick=function(){open(!dd.classList.contains('open'))};
  opts.forEach(function(o,i){o.onclick=function(){pick(i)};o.onmousemove=function(){mark(i)}});
  list.onkeydown=function(e){if(e.key==='ArrowDown'){e.preventDefault();mark(idx+1)}else if(e.key==='ArrowUp'){e.preventDefault();mark(idx-1)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(idx)}else if(e.key==='Escape'||e.key==='Tab'){dd.classList.remove('open');btn.setAttribute('aria-expanded',false);btn.focus()}};
  btn.onkeydown=function(e){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open(true)}};
  document.addEventListener('click',function(e){if(!dd.contains(e.target)){dd.classList.remove('open');btn.setAttribute('aria-expanded',false)}});
  f.addEventListener('reset',function(){inp.value='';val.textContent='How can we help?';val.classList.add('ph');opts.forEach(function(o){o.setAttribute('aria-selected',false)})});
  var SENT='<svg class="tick" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/><path d="M16 29l8 8 16-17"/></svg><h3>Thank you</h3><p>Your enquiry has been received. We’ll be in touch shortly.</p><button type="button" class="btn">Send another enquiry</button>';
  f.onsubmit=function(e){e.preventDefault();
    var ok=f.querySelector('.ok'),go=f.querySelector('.hc-go'),d={};new FormData(f).forEach(function(v,k){d[k]=v});
    if(!d.first||!d.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)){ok.classList.add('err');ok.textContent='Please enter your first name and a valid email address.';ok.style.display='block';return}
    d.name=(d.first+' '+(d.last||'')).trim();go.disabled=true;go.textContent='Sending…';ok.classList.remove('err');ok.style.display='';
    fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||'')})})
    .then(function(){ok.innerHTML=SENT;ok.style.display='';f.reset();f.classList.add('sent');ok.querySelector('button').onclick=function(){f.classList.remove('sent');ok.innerHTML=''};ok.focus()})
    .catch(function(err){ok.classList.add('err');ok.textContent=(err.message||'Something went wrong.')+' You can also email '+window.SITE.email+'.';ok.style.display='block'})
    .then(function(){go.disabled=false;go.textContent='Submit'})};
})();
