
(function(){
  var d=document.querySelector('[data-drawer]'),b=document.querySelector('[data-burger]');
  function lock(on){document.documentElement.style.overflow=on?'hidden':'';}
  function close(){if(!d)return;d.classList.remove('is-open');if(b)b.setAttribute('aria-expanded','false');lock(false);}
  if(b&&d){b.addEventListener('click',function(){var open=d.classList.toggle('is-open');b.setAttribute('aria-expanded',open?'true':'false');lock(open);});
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('a'))close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}

  var box=document.getElementById('load');
  if(box){
    var ITEMS=[], st={};
    box.querySelectorAll('[data-item]').forEach(function(el){
      var k=el.getAttribute('data-item');
      ITEMS.push({k:k,n:el.getAttribute('data-name'),v:parseFloat(el.getAttribute('data-v')),w:parseFloat(el.getAttribute('data-w'))});
      st[k]=0;
    });
    var CAPV=16, CAPW=2500;
    var fmt=function(x){return (Math.round(x*100)/100).toString().replace('.',',');};
    function render(){
      var vol=0,w=0,segs=[],inner=270,colors=['#0E8C7F','#16A697','#2FBFAC','#FF6B57','#FF8C74','#E2B33C','#7A9A94','#0B6F65','#F2A48F','#5E8C86'];
      ITEMS.forEach(function(it,i){
        var c=st[it.k]; if(!c)return;
        vol+=it.v*c; w+=it.w*c;
        segs.push({v:it.v*c,c:colors[i%colors.length],n:it.n,cnt:c});
      });
      var pv=Math.min(100,Math.round(vol/CAPV*100)), pw=Math.min(100,Math.round(w/CAPW*100));
      var trips=Math.max(1,Math.ceil(vol/CAPV),Math.ceil(w/CAPW));
      var crew = vol>9?4:(vol>5?3:(vol>2?2:1));
      box.querySelector('#ld-v').textContent=fmt(vol)+' м³';
      box.querySelector('#ld-w').textContent=Math.round(w)+' кг';
      box.querySelector('#ld-vp').style.width=pv+'%';
      box.querySelector('#ld-wp').style.width=pw+'%';
      box.querySelector('#ld-vn').textContent=pv+'% кузова';
      box.querySelector('#ld-wn').textContent=pw+'% веса';
      var t=box.querySelector('#ld-trips'), cn=box.querySelector('#ld-crew');
      if(trips>1){t.textContent='Не влезает в один рейс: нужно '+trips+' рейса';t.classList.add('is-bad');}
      else if(vol===0){t.textContent='Выберите вещи — покажу загрузку';t.classList.remove('is-bad');}
      else {t.textContent='Влезает в один рейс';t.classList.remove('is-bad');}
      cn.textContent = vol===0?'':('Грузчиков: '+crew+' '+ (crew===1?'человек':'человека'));
      var x=70, out='';
      segs.forEach(function(s){
        var wpx=Math.min(inner-(x-70), s.v/CAPV*inner);
        if(wpx>0.4){out+='<rect x="'+x.toFixed(1)+'" y="46" width="'+wpx.toFixed(1)+'" height="86" fill="'+s.c+'" opacity=".92"/>';x+=wpx;}
      });
      box.querySelector('#ld-fill').innerHTML=out;
      box.querySelector('#ld-tag').textContent = vol===0?'пусто':(Math.round(vol/CAPV*100)>100?'перегруз':fmt(vol)+' из 16 м³');
    }
    box.addEventListener('click',function(e){
      var t=e.target.closest('[data-step]'); if(!t)return;
      var card=t.closest('[data-item]'), k=card.getAttribute('data-item');
      var delta=parseInt(t.getAttribute('data-step'),10);
      st[k]=Math.max(0,Math.min(30,st[k]+delta));
      card.querySelector('[data-count]').textContent=st[k];
      card.classList.toggle('is-on',st[k]>0);
      render();
    });
    render();
  }
})();
