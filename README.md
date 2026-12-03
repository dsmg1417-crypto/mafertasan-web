# MAFER SALUD

Sitio web estático de **MAFER SALUD — Gestión y acompañamiento en salud**. No requiere instalación de dependencias ni proceso de compilación.

## Estructura

- `index.html`: página principal (una sola página con desplazamiento).
- `privacidad.html`, `terminos.html`: aviso de privacidad y condiciones del servicio.
- `assets/mafer-salud.css`: estilos.
- `assets/mafer-salud.js`: menú móvil, enlaces de WhatsApp con mensaje por servicio y formulario que prepara el mensaje en WhatsApp (no guarda ni envía datos por sí mismo).
- `assets/mafer-salud-pieza.jpg`: pieza gráfica oficial (también se usa como imagen para redes sociales).
- `assets/mayerli-acompanamiento.jpg`, `assets/mayerli-guzman.jpg`: recortes de la pieza oficial con la fotografía de Mayerli Guzmán.
- `assets/favicon.svg`: icono del sitio.

## Contacto

El número de WhatsApp (`573227678234`) está en `assets/mafer-salud.js` (`WA_NUMBER`) y en los enlaces `https://wa.me/573227678234` de las páginas HTML.

## Vista previa local

Sirve la carpeta con cualquier servidor estático, por ejemplo `npx serve .` o `python -m http.server`, y abre `http://localhost:<puerto>/`. También puedes abrir `index.html` directamente en el navegador.

## Despliegue

Importa esta carpeta como proyecto en Vercel. Usa la raíz del proyecto como directorio de salida; no hace falta comando de construcción.
