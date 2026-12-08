
(function(){
 var b=document.getElementById('burger'),d=document.getElementById('drawer');
 if(b&&d){b.addEventListener('click',function(){var o=d.getAttribute('data-open')==='true';
  d.setAttribute('data-open',o?'false':'true');b.setAttribute('aria-expanded',o?'false':'true');
  document.body.style.overflow=o?'':'hidden';});
  d.addEventListener('click',function(e){if(e.target===d){d.setAttribute('data-open','false');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.getAttribute('data-open')==='true'){
   d.setAttribute('data-open','false');b.setAttribute('aria-expanded','false');document.body.style.overflow='';}});}
 var t=document.getElementById('cTrack');
 if(t){var p=document.getElementById('cPrev'),n=document.getElementById('cNext'),ds=document.getElementById('cDots');
  var figs=[].slice.call(t.children);
  figs.forEach(function(_,i){var q=document.createElement('button');q.setAttribute('aria-label','Слайд '+(i+1));
   q.addEventListener('click',function(){t.scrollTo({left:figs[i].offsetLeft-t.offsetLeft,behavior:'smooth'});});
   ds.appendChild(q);});
  function step(){var w=figs[0]?figs[0].getBoundingClientRect().width+16:320;return w;}
  function sync(){var max=t.scrollWidth-t.clientWidth;p.disabled=t.scrollLeft<8;n.disabled=t.scrollLeft>max-8;
   var idx=Math.round(t.scrollLeft/step());[].forEach.call(ds.children,function(q,i){i===idx?q.setAttribute('aria-current','true'):q.removeAttribute('aria-current');});}
  p.addEventListener('click',function(){t.scrollBy({left:-step(),behavior:'smooth'});});
  n.addEventListener('click',function(){t.scrollBy({left:step(),behavior:'smooth'});});
  t.addEventListener('scroll',function(){window.requestAnimationFrame(sync);});
  t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();t.scrollBy({left:step(),behavior:'smooth'});}
   if(e.key==='ArrowLeft'){e.preventDefault();t.scrollBy({left:-step(),behavior:'smooth'});}});
  var dn=false,sx=0,sl=0;
  t.addEventListener('pointerdown',function(e){dn=true;sx=e.clientX;sl=t.scrollLeft;t.classList.add('drag');});
  t.addEventListener('pointermove',function(e){if(!dn)return;t.scrollLeft=sl-(e.clientX-sx);});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){t.addEventListener(ev,function(){dn=false;t.classList.remove('drag');sync();});});
  sync();window.addEventListener('resize',sync);}
 document.querySelectorAll('[data-phone]').forEach(function(el){el.textContent=el.getAttribute('data-phone');});
})();
