// menu na telefonie
(function(){
 var b=document.querySelector('.burger'),m=document.getElementById('menu');
 b.addEventListener('click',function(){var o=m.classList.toggle('otw');b.setAttribute('aria-expanded',o);b.textContent=o?'Zamknij':'Menu';});
 m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('otw');b.setAttribute('aria-expanded',false);b.textContent='Menu';}});
 // strzałki karuzel
 document.querySelectorAll('.strzalki button').forEach(function(x){x.addEventListener('click',function(){var t=document.getElementById(x.dataset.tor);t.scrollBy({left:x.dataset.k*t.clientWidth*.75,behavior:'smooth'});});});
 // przeciąganie myszą
 document.querySelectorAll('.tor').forEach(function(t){
  var d=false,sx=0,sl=0,ruch=0;
  t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;d=true;ruch=0;sx=e.clientX;sl=t.scrollLeft;});
  window.addEventListener('pointermove',function(e){if(!d)return;var dx=e.clientX-sx;ruch=Math.abs(dx);if(ruch>4){t.classList.add('ciag');t.scrollLeft=sl-dx;}});
  window.addEventListener('pointerup',function(){if(!d)return;d=false;t.classList.remove('ciag');});
  t.addEventListener('click',function(e){if(ruch>4){e.preventDefault();e.stopPropagation();ruch=0;}},true);
 });
 // koszyk pokazowy
 var ile=0,el=document.getElementById('ile');
 document.querySelectorAll('.dodaj').forEach(function(x){x.addEventListener('click',function(){ile++;el.textContent=ile;x.classList.add('ok');x.textContent='W koszyku';});});
})();
