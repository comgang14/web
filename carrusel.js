document.querySelectorAll('.car-wrap').forEach(w=>{const c=w.querySelector('.car');
w.querySelector('.p').onclick=()=>c.scrollBy({left:-c.clientWidth*.8,behavior:'smooth'});
w.querySelector('.n').onclick=()=>c.scrollBy({left:c.clientWidth*.8,behavior:'smooth'})});
