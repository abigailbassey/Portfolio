
document.querySelector('.menu-btn')?.addEventListener('click',e=>{const u=document.querySelector('.nav ul');u.classList.toggle('open');e.target.textContent=u.classList.contains('open')?'Close':'Menu'});
document.querySelectorAll('.nav ul a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav ul').classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.yt').forEach(el=>el.addEventListener('click',()=>{if(el.classList.contains('on'))return;el.classList.add('on');el.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+el.dataset.id+'?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="YouTube video"></iframe>'}));
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard?.writeText(b.dataset.copy).then(()=>{const t=b.textContent;b.textContent='Copied ✓';setTimeout(()=>b.textContent=t,1800)})}));
const y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
