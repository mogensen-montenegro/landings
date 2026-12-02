window.dataLayer=window.dataLayer||[];
document.querySelectorAll('[data-event]').forEach(el=>el.addEventListener('click',()=>window.dataLayer.push({event:el.dataset.event,lead_source:'seguros_consorcios'})));
document.getElementById('quote-form').addEventListener('submit',function(e){
e.preventDefault();
if(!this.reportValidity())return;
const f=new FormData(this);
const msg=['Hola, quisiera solicitar una cotización de seguro integral para consorcio.','Nombre: '+f.get('nombre').trim(),'Teléfono: '+f.get('telefono').trim(),'Perfil: '+f.get('rol'),'Localidad del edificio: '+f.get('ubicacion').trim(),'Seguro actual: '+f.get('poliza')].join('\n');
window.dataLayer.push({event:'whatsapp_quote_click',lead_source:'seguros_consorcios'});
window.location.href='https://wa.me/5491164778878?text='+encodeURIComponent(msg);
});
