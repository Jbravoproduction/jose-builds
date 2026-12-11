<script>
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const nav=document.getElementById('nav');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('.rv').forEach((el,i)=>{if(el.closest('.hero'))el.style.transitionDelay=(i*0.12)+'s';io.observe(el)});
 const hero=document.getElementById('heroImg');
 const img=document.getElementById('stormImg');
 const steps=[...document.querySelectorAll('.step')];
 const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;steps.forEach(s=>s.classList.toggle('on',s===e.target));const src=e.target.dataset.img;if(img.src!==src){img.style.opacity=0;setTimeout(()=>{img.src=src;img.alt=e.target.dataset.alt;img.style.opacity=1},250)}}),{rootMargin:'-45% 0px -45% 0px'});
 steps.forEach(s=>so.observe(s));steps[0].classList.add('on');
 let t=false;
 addEventListener('scroll',()=>{if(t)return;t=true;requestAnimationFrame(()=>{const y=scrollY;nav.classList.toggle('solid',y>40);if(!reduce&&y<innerHeight*1.2)hero.style.transform=`scale(1.06) translateY(${y*0.18}px)`;t=false})},{passive:true});
})();
</script>
