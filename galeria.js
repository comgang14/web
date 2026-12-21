document.querySelectorAll('.ph[data-video]').forEach(f=>f.addEventListener('click',()=>{
if(!f.dataset.video||f.querySelector('video'))return;f.innerHTML='<video src="'+f.dataset.video+'" controls autoplay playsinline></video>'}));
