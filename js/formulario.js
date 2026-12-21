const EMAIL='';// PENDIENTE: correo del negocio (se usa FormSubmit, servicio gratuito)
const f=document.getElementById('reclamo');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(f)),n='HR-'+Date.now().toString().slice(-8);
const c=document.getElementById('constancia');let m='';
if(EMAIL){try{const r=await fetch('https://formsubmit.co/ajax/'+EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,Numero:n,_subject:'Hoja de Reclamación '+n})});m=r.ok?'Tu reclamo fue enviado al proveedor.':'No se pudo enviar. Guarda esta constancia y escríbenos por WhatsApp.'}catch(x){m='No se pudo enviar. Guarda esta constancia y escríbenos por WhatsApp.'}}
else m='[PENDIENTE] El envío por correo aún no está configurado.';
c.innerHTML='<h2>Constancia N° '+n+'</h2><p>Fecha: '+new Date().toLocaleDateString('es-PE')+'</p><ul>'+Object.entries(d).map(([k,v])=>'<li><b>'+esc(k)+':</b> '+esc(v)+'</li>').join('')+'</ul><p>Plazo de respuesta: 15 días hábiles.</p><p>'+m+'</p><button class="btn" id="imp">Imprimir constancia</button>';
f.hidden=true;c.hidden=false;document.getElementById('imp').onclick=()=>print()});
