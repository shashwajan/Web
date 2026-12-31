(()=>{
const $$=s=>[...document.querySelectorAll(s)],o=document.querySelector('.orbit'),planets=$$('.orbit a');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let a=-1.57,v=0,down=false,lx=0,moved=0,hold=false,seen=true;
function place(){const w=o.clientWidth;planets.forEach((p,i)=>{const t=a+i*Math.PI/3,r=w*(i%2?.22:.37);p.style.transform=`translate(${Math.cos(t)*r}px,${Math.sin(t)*r}px)`})}
o.onpointerdown=e=>{down=true;lx=e.clientX;moved=0;v=0};
addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-lx;lx=e.clientX;moved+=Math.abs(d);v=d*.006;a+=v;place()});
addEventListener('pointerup',()=>down=false);addEventListener('pointercancel',()=>down=false);
o.addEventListener('click',e=>{if(moved>8){e.preventDefault();moved=0}},true);
o.onpointerover=e=>hold=!!e.target.closest('a');o.onpointerout=()=>hold=false;o.onfocusin=()=>hold=true;o.onfocusout=()=>hold=false;
place();addEventListener('resize',place);
if(!still)(function tick(){if(seen&&!down){v*=.95;a+=v+(hold?0:.0022);place()}requestAnimationFrame(tick)})();
if('IntersectionObserver'in window){
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(o);
document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.35});$$('.poster').forEach(p=>io.observe(p))}
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('li').forEach(l=>l.hidden=b.dataset.f!=='All'&&l.dataset.w!==b.dataset.f)});
$$('.id').forEach(b=>b.onclick=async()=>{const u=b.querySelector('u');try{await navigator.clipboard.writeText(b.dataset.id);u.textContent='Copied'}catch{u.textContent='Select to copy'}setTimeout(()=>u.textContent='Copy',1800)});
})();
