
document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.querySelector('.nav'),toggle=document.querySelector('.menu-toggle'),links=document.querySelector('.nav-links');
 const onScroll=()=>nav?.classList.toggle('scrolled',window.scrollY>24);onScroll();window.addEventListener('scroll',onScroll,{passive:true});
 toggle?.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 const current=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
 document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
});

document.addEventListener('DOMContentLoaded',()=>{
 const slides=[...document.querySelectorAll('.hero-slide')];if(slides.length<2)return;
 const dots=[...document.querySelectorAll('.slider-dots .dot')];let i=0,timer;
 const show=n=>{const prev=slides[i];i=(n+slides.length)%slides.length;slides.forEach((s,k)=>{const on=k===i;s.classList.toggle('active',on);s.classList.toggle('leaving',!on&&s===prev);s.setAttribute('aria-hidden',String(!on))});dots.forEach((d,k)=>d.classList.toggle('active',k===i))};
 const start=()=>{clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(()=>show(i+1),6000)};
 dots.forEach((d,k)=>d.addEventListener('click',()=>{show(k);start()}));
 start();
});
