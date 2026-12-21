document.querySelectorAll('.im[data-src]').forEach(f=>{const i=new Image();i.onload=()=>{f.innerHTML='';f.removeAttribute('data-info');f.classList.add('ok');f.append(i)};
i.alt=f.dataset.alt;i.width=f.dataset.w;i.height=f.dataset.h;i.loading='lazy';i.src=f.dataset.src});
