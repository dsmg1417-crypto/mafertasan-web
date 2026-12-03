// MAFER SALUD — interacciones del sitio
(() => {
  const WA_NUMBER = '573227678234';
  const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // Enlaces de WhatsApp con mensaje preparado
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); });
  document.querySelectorAll('[data-wa-service]').forEach(a => {
    a.href = waLink(`Hola, quiero consultar por el servicio: ${a.dataset.waService}.`);
  });

  // Menú en celular
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (toggle && menu) {
    const setOpen = open => {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }

  // Formulario: no guarda datos, solo prepara un mensaje en WhatsApp
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    let firstInvalid = null;
    form.querySelectorAll('[required]').forEach(el => {
      const ok = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      status.className = 'status error';
      status.textContent = firstInvalid.type === 'checkbox'
        ? 'Para continuar, acepta el aviso de privacidad.'
        : 'Completa los campos marcados con * para continuar.';
      firstInvalid.focus();
      return;
    }
    const data = new FormData(form);
    const lines = [
      'Hola, quiero consultar por un servicio de salud en MAFER SALUD.',
      '',
      'Nombre: ' + data.get('name'),
      'Teléfono: ' + data.get('phone'),
      'Ciudad: ' + data.get('city'),
      'Servicio: ' + data.get('service'),
      'Consulta general: ' + (data.get('details') || 'Sin detalles adicionales'),
      '',
      'Entiendo que debo revisar el mensaje y enviarlo desde WhatsApp.'
    ];
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    status.className = 'status';
    status.textContent = 'WhatsApp se abrió con el mensaje preparado. Revísalo y pulsa Enviar para compartirlo.';
  });
  form.querySelectorAll('[required]').forEach(el => el.addEventListener('input', () => el.removeAttribute('aria-invalid')));
  form.querySelectorAll('[required]').forEach(el => el.addEventListener('change', () => el.removeAttribute('aria-invalid')));
})();
