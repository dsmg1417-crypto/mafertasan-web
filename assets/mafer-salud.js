// MAFER SALUD — interacciones del sitio
(() => {
  const WA_NUMBER = '573227678234';
  const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  // Enlaces de WhatsApp con mensaje preparado según la necesidad o el servicio
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); });

  // Aparición suave al desplazar (se desactiva con "reducir movimiento")
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groups = new Map();
  document.querySelectorAll('.reveal').forEach(el => {
    const parent = el.parentElement;
    const i = groups.get(parent) || 0;
    el.style.setProperty('--d', Math.min(i * 0.07, 0.35).toFixed(2) + 's');
    groups.set(parent, i + 1);
  });
  const targets = document.querySelectorAll('.reveal, .steps');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        // Visible, o ya superado al desplazar rápido: se muestra y no se vuelve a ocultar
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    targets.forEach(el => io.observe(el));
    // Respaldo liviano: si un desplazamiento muy rápido salta una sección, se muestra igual
    let timer = null;
    window.addEventListener('scroll', () => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = null;
        document.querySelectorAll('.reveal:not(.in), .steps:not(.in)').forEach(el => {
          if (el.getBoundingClientRect().top < window.innerHeight) { el.classList.add('in'); io.unobserve(el); }
        });
      }, 150);
    }, { passive: true });
  }

  // Franja de servicios: botón de pausa y pausa automática fuera de pantalla
  const ribbon = document.querySelector('.ribbon');
  if (ribbon) {
    const btn = ribbon.querySelector('.ribbon-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const paused = ribbon.classList.toggle('is-paused');
        btn.setAttribute('aria-pressed', String(paused));
        btn.setAttribute('aria-label', paused ? 'Reanudar el movimiento de la franja' : 'Pausar el movimiento de la franja');
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => ribbon.classList.toggle('is-offscreen', !e.isIntersecting)).observe(ribbon);
    }
  }

  // Sombra de la cabecera al desplazar
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 10), { passive: true });
  }

  // Desplegables: abiertos en computador, cerrados en celular para acortar la página
  const mobile = window.matchMedia('(max-width: 640px)');
  if (!mobile.matches) document.querySelectorAll('details[data-collapse-mobile]').forEach(d => { d.open = true; });
  // Al llegar a un grupo de servicios o al formulario desde un enlace, se abre
  const openTarget = hash => {
    const el = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
    const d = el && (el.tagName === 'DETAILS' ? el : el.querySelector('details[data-collapse-mobile]'));
    if (d) d.open = true;
  };
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', () => openTarget(a.getAttribute('href'))));
  openTarget(location.hash);

  // Menú del celular
  const navToggle = document.querySelector('.nav-toggle');
  if (header && navToggle) {
    const setNav = open => {
      header.classList.toggle('nav-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    navToggle.addEventListener('click', () => setNav(!header.classList.contains('nav-open')));
    header.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('nav-open')) { setNav(false); navToggle.focus(); } });
    document.addEventListener('click', e => { if (!header.contains(e.target)) setNav(false); });
  }

  // Botón flotante de WhatsApp: se oculta donde ya hay un botón visible (portada y contacto)
  const float = document.querySelector('.wa-float');
  const zones = ['.hero', '.contact'].map(s => document.querySelector(s)).filter(Boolean);
  if (float && zones.length && 'IntersectionObserver' in window) {
    const seen = new Set();
    const floatObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      float.classList.toggle('is-hidden', seen.size > 0);
    }, { threshold: 0.25 });
    zones.forEach(z => floatObserver.observe(z));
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
  form.querySelectorAll('[required]').forEach(el => {
    el.addEventListener('input', () => el.removeAttribute('aria-invalid'));
    el.addEventListener('change', () => el.removeAttribute('aria-invalid'));
  });
})();
