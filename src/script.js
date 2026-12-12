(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var sky=document.getElementById('sky');
for(var i=0;i<90;i++){var e=document.createElement('i'),z=Math.random()*2.5+1;
e.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;width:'+z+'px;height:'+z+'px;animation-delay:'+Math.random()*4+'s;animation-duration:'+(3+Math.random()*4)+'s';sky.appendChild(e)}

function shoot(){
  if(reduce||document.hidden)return;
  var e=document.createElement('div');e.className='shoot';
  var x=Math.random()*window.innerWidth*0.8,y=Math.random()*window.innerHeight*0.45,ang=20+Math.random()*20,dist=380+Math.random()*320,r=ang*Math.PI/180;
  e.style.left=x+'px';e.style.top=y+'px';document.body.appendChild(e);
  var a=e.animate([{transform:'rotate('+ang+'deg) translateX(0)',opacity:0},{opacity:1,offset:.15},{transform:'rotate('+ang+'deg) translateX('+dist+'px)',opacity:0}],{duration:900+Math.random()*500,easing:'ease-out'});
  a.onfinish=function(){e.remove()};
}
function loop(){shoot();setTimeout(loop,2200+Math.random()*4200)}
if(!reduce){setTimeout(loop,1200)}

var nav=document.getElementById('nav'),neb=nav.querySelector('.nebula');
nav.addEventListener('mousemove',function(ev){var r=nav.getBoundingClientRect();neb.style.setProperty('--mx',((ev.clientX-r.left)/r.width*100)+'%')});

var moon=document.getElementById('moon');
function burst(){
  if(reduce)return;
  for(var i=0;i<14;i++){var s=document.createElement('span');s.className='spark';s.textContent='✦';moon.appendChild(s);
    var a=Math.random()*Math.PI*2,d=110+Math.random()*90;
    var an=s.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) scale(1.4) rotate(180deg)',opacity:0}],{duration:900+Math.random()*500,easing:'ease-out'});
    (function(el){an.onfinish=function(){el.remove()}})(s);}
  for(var k=0;k<3;k++)setTimeout(shoot,k*280);
}
moon.addEventListener('mouseenter',burst);
moon.addEventListener('click',function(){moon.classList.toggle('on');burst()});
moon.addEventListener('keydown',function(ev){if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();moon.classList.toggle('on');burst()}});
})();
