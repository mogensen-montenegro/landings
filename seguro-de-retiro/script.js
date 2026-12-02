(() => {
  'use strict';
  window.dataLayer = window.dataLayer || [];
  const form = document.querySelector('.quote-form');
  if (!form) return;
  const service = form.dataset.service;
  const rol = form.querySelector('[name="rol"]');
  function syncFields() {
    form.querySelectorAll('[data-fields]').forEach(section => {
      const active = rol && rol.value === section.dataset.fields;
      section.hidden = !active;
      section.querySelectorAll('input,select,textarea').forEach(field => {
        field.disabled = !active;
      });
    });
  }
  if (rol) rol.addEventListener('change', syncFields);
  syncFields();
  document.querySelectorAll('[data-role]').forEach(link => {
    link.addEventListener('click', () => {
      if (rol) {
        rol.value = link.dataset.role;
        syncFields();
      }
      window.dataLayer.push({event:'quote_role_selected',lead_source:service,role:link.dataset.role});
    });
  });
  document.querySelectorAll('[data-event]').forEach(link => {
    link.addEventListener('click', () => {
      window.dataLayer.push({event:link.dataset.event,lead_source:service});
    });
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const labels = {nombre:'Nombre',telefono:'Teléfono',email:'Email',rol:'Soy',alquiler:'Alquiler mensual',duracion:'Duración del contrato',inmobiliaria:'Nombre de la inmobiliaria',localidad:'Localidad',vivienda:'Tipo de vivienda',edad:'Edad',objetivo:'Objetivo de ahorro'};
    const lines = [form.dataset.message];
    for (const [key,value] of values.entries()) {
      if (typeof value === 'string' && value.trim()) lines.push((labels[key] || key) + ': ' + value.trim());
    }
    const url = 'https://wa.me/' + form.dataset.phone + '?text=' + encodeURIComponent(lines.join('\n'));
    window.dataLayer.push({event:'whatsapp_quote_click',lead_source:service});
    window.location.assign(url);
  });
})();
