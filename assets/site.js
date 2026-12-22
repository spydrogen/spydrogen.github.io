(function(){
var root=document.documentElement,btns=document.querySelectorAll('[data-set]');
function mark(){btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===root.dataset.theme)})}
mark();
btns.forEach(function(b){b.addEventListener('click',function(){root.dataset.theme=b.dataset.set;try{localStorage.setItem('theme',b.dataset.set)}catch(e){}mark()})});

/* The drawings are computed, not illustrated. t runs 0..1 with the pointer.
   All share a 600 x 400 view. */
var n=function(v){return v.toFixed(1)};
var draw={
/* Secant through (x, f(x)) and (x+dx, f(x+dx)) for f(x) = 0.35 + 0.16 x^2; the tangent is its limit. */
secant:function(t){
 var f=function(x){return .35+.16*x*x},X=function(x){return 60+x*110},Y=function(y){return 360-y*78},x0=1.4,dx=.02+2.5*(1-t),p='';
 for(var x=0;x<=4.6;x+=.05)p+=(p?'L':'M')+n(X(x))+' '+n(Y(f(x)));
 var m=(f(x0+dx)-f(x0))/dx,L=function(x){return n(X(x))+' '+n(Y(f(x0)+m*(x-x0)))};
 var a=X(x0),b=X(x0+dx),ya=Y(f(x0)),yb=Y(f(x0+dx));
 return['<path class="thin" d="M'+n(a)+' '+n(ya)+'H'+n(b)+'V'+n(yb)+'"/><path class="l" d="'+p+'"/><path class="b" d="M'+L(-.2)+'L'+L(4.9)+'"/><circle class="f" cx="'+n(b)+'" cy="'+n(yb)+'" r="8"/><circle class="f" cx="'+n(a)+'" cy="'+n(ya)+'" r="8"/>','Δx '+dx.toFixed(2)+'   slope '+m.toFixed(2)];
},
/* Slider-crank: crank radius r, rod length l, piston pin at r cos θ + sqrt(l² − r² sin² θ) from the crank axis. */
crank:function(t){
 var th=t*2*Math.PI,r=54,l=168,cx=300,cy=302,px=cx+r*Math.sin(th),py=cy-r*Math.cos(th),y=cy-(r*Math.cos(th)+Math.sqrt(l*l-r*r*Math.sin(th)*Math.sin(th)));
 return['<path class="l" d="M232 212V46a14 14 0 0 1 14-14H354a14 14 0 0 1 14 14V212"/><circle class="thin" cx="300" cy="302" r="54"/><rect class="solid" x="240" y="'+n(y-26)+'" width="120" height="58" rx="12"/><path class="b" d="M300 '+n(y)+'L'+n(px)+' '+n(py)+'"/><path class="l" d="M300 302L'+n(px)+' '+n(py)+'"/><circle class="fb" cx="300" cy="'+n(y)+'" r="10"/><circle class="fb" cx="'+n(px)+'" cy="'+n(py)+'" r="10"/><circle class="f" cx="300" cy="302" r="9"/>','crank angle '+Math.round(t*360)+'°'];
},
/* Attached oblique shock on a 10° wedge, γ = 1.4: weak root of tan θ = 2 cot β (M² sin² β − 1)/(M²(γ + cos 2β) + 2). */
shock:function(t){
 var M=2+8*t,g=1.4,th=Math.PI/18,T=function(b){var s=Math.sin(b);return Math.atan(2/Math.tan(b)*(M*M*s*s-1)/(M*M*(g+Math.cos(2*b))+2))};
 var lo=Math.asin(1/M),hi=lo+.45,i;for(i=0;i<40;i++){var m=(lo+hi)/2;if(T(m)<th)lo=m;else hi=m}
 var b=lo,ax=170,ay=200,e=600,s='',tb=Math.tan(b),tt=Math.tan(th);
 for(i=-4;i<=4;i++){if(!i)continue;var k=i<0?-1:1,d=Math.abs(i)*36-8,xs=ax+d/tb;
  s+='<path class="thin" d="M0 '+n(ay+k*d)+(xs<e?'H'+n(xs)+'L'+e+' '+n(ay+k*(d+(e-xs)*tt)):'H'+e)+'"/>'}
 var w=(e-ax)*tt,q=(e-ax)*tb;
 return[s+'<path class="solid" d="M'+ax+' '+ay+'L'+e+' '+n(ay-w)+'V'+n(ay+w)+'Z"/><path class="b" d="M'+e+' '+n(ay-q)+'L'+ax+' '+ay+'L'+e+' '+n(ay+q)+'"/>','Mach '+M.toFixed(1)+'   shock angle '+(b*180/Math.PI).toFixed(1)+'°'];
}};
var start={secant:.3,crank:.12,shock:.1},rest={secant:.62,crank:.2,shock:.625};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.art').forEach(function(el){
 var k=el.dataset.art,svg=el.querySelector('svg'),out=el.querySelector('.read'),t=still?rest[k]:start[k],goal=t,raf=0;
 function paint(){var r=draw[k](t);svg.innerHTML=r[0];out.textContent=r[1]}
 function step(){t+=(goal-t)*.09;if(Math.abs(goal-t)<.0008){t=goal;raf=0}else raf=requestAnimationFrame(step);paint()}
 function go(v){goal=Math.max(0,Math.min(1,v));if(still){t=goal;paint()}else if(!raf)raf=requestAnimationFrame(step)}
 paint();
 var area=el.closest('.card')||el;
 area.addEventListener('pointermove',function(e){var r=area.getBoundingClientRect();go((e.clientX-r.left)/r.width)});
 area.addEventListener('pointerleave',function(){go(rest[k])});
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();go(rest[k])}},{threshold:.4}).observe(el);
});
})();
