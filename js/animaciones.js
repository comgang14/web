const els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){const o=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.15});els.forEach(e=>o.observe(e))}else els.forEach(e=>e.classList.add('in'));
