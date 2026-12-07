export default {
  lang: 'es', dir: 'ltr', locale: 'es_ES', path: '/es/', native: 'Español',
  title: 'Comprobador de enlaces rotos gratis – Revisa los enlaces de tu web',
  description: 'Comprueba los enlaces rotos de tu sitio web con nuestra herramienta gratuita y de código abierto. Sin registro, sin instalación.',
  h1: 'Comprobador de enlaces rotos gratis',
  lead: 'Comprueba los enlaces rotos de tu sitio web con nuestra herramienta online gratuita y de código abierto. Encuentra enlaces muertos y errores 404. Sin registro, sin instalación.',
  trust: ['100 % gratis', 'Código abierto', 'Sin registro', 'Sin instalación'],
  ogAlt: 'Comprobador de enlaces rotos gratis: encuentra enlaces muertos y errores 404 en tu web',
  ui: {
    skip: 'Ir al comprobador', cardTitle: 'Comprueba los enlaces rotos de tu web', inputLabel: 'URL del sitio o de la página que quieres comprobar',
    options: 'Opciones de comprobación', scopeSite: 'Todo el sitio (hasta 100 páginas)', scopePage: 'Solo esta página',
    ext: 'Incluir enlaces externos', img: 'Comprobar también las imágenes', stop: 'Detener', results: 'Resultados',
    statBroken: 'Enlaces rotos', statPages: 'Páginas analizadas', statLinks: 'Enlaces comprobados',
    intro: 'Estos enlaces no responden o devuelven un error. Ve a las páginas donde aparecen para corregirlos.',
    copy: 'Copiar', csv: 'Exportar CSV', thLink: 'Enlace roto', thPage: 'Encontrado en', thError: 'Error', clean: 'Ningún enlace roto',
    noscript: 'El comprobador necesita JavaScript. Actívalo en tu navegador para comprobar tus enlaces.'
  },
  js: {
    check: 'Comprobar enlaces', checking: 'Comprobando…', reading: 'Leyendo la página…',
    checkingN: 'Comprobando · {done} / {all}', crawling: 'Rastreando · {pages} · {links} encontrados',
    pages: {one: '{n} página', other: '{n} páginas'}, links: {one: '{n} enlace', other: '{n} enlaces'},
    invalidUrl: 'Introduce una URL válida, por ejemplo ejemplo.com', copied: 'Copiado al portapapeles',
    pageError: 'La página devuelve {code} ({reason}), así que no se pueden leer sus enlaces.', unreachable: 'No se puede acceder a la página: {error}.',
    serviceDown: 'El servicio de comprobación no responde. Inténtalo de nuevo en un momento.',
    noLinks: 'No hay enlaces que comprobar.', noLinksExt: 'Activa «Incluir enlaces externos» en las opciones para encontrar más.',
    stopped: 'Análisis detenido antes de terminar: los resultados son parciales.', allGood: 'Todos los enlaces de las {pages} analizadas funcionan.',
    looking: 'Buscando enlaces rotos…', linkText: 'Texto del enlace: «{t}»', imgNoAlt: 'Imagen sin texto alternativo', linkNoText: 'Enlace sin texto',
    times: ' · {n} veces', homepage: 'Página de inicio', foundOn: 'Encontrado en', error: 'Error',
    reasons: {400: 'Solicitud incorrecta', 404: 'Página no encontrada', 405: 'Método no permitido', 408: 'Tiempo de solicitud agotado', 410: 'Página eliminada', 451: 'No disponible por motivos legales', 500: 'Error del servidor', 502: 'Puerta de enlace incorrecta', 503: 'Sitio no disponible', 504: 'Tiempo de la puerta de enlace agotado'},
    errors: {'Domain not found': 'Dominio no encontrado', 'Connection refused': 'Conexión rechazada', 'Timed out': 'Tiempo agotado', 'Invalid SSL certificate': 'Certificado SSL no válido', 'Too many redirects': 'Demasiadas redirecciones', 'Unreachable': 'No accesible', 'Internal address refused': 'No se pueden comprobar direcciones privadas o internas', 'Invalid URL': 'URL no válida', 'Unsupported protocol': 'Solo se pueden comprobar enlaces http y https', 'Port not allowed': 'Solo se pueden comprobar los puertos 80, 443, 8080 y 8443', 'Too many checks, please wait a minute.': 'Demasiadas comprobaciones, espera un minuto.', 'URL missing or too long.': 'Falta la URL o es demasiado larga.', 'Origin not allowed.': 'Origen no permitido.', 'Checker service unavailable': 'Servicio de comprobación no disponible', 'no response': 'sin respuesta'},
    csv: ['Página de origen', 'Título de la página', 'Texto del enlace', 'Contexto', 'Enlace roto', 'Código', 'Motivo', 'Apariciones en la página']
  },
  nav: {home: 'Inicio', howItWorks: 'Cómo funciona', faq: 'Preguntas frecuentes', blog: 'Blog', about: 'Acerca de', privacy: 'Política de privacidad', help: 'Ayuda y enlaces útiles', feedback: 'Enviar comentarios', github: 'GitHub', sourceCode: 'Código fuente en GitHub', license: 'Licencia MIT', contribute: 'Contribuir', bugs: 'Informar de un error', menu: 'Menú', language: 'Idioma', en: ' (en inglés)', tagline: 'Un comprobador de enlaces rotos gratuito y de código abierto. Sin registro, sin instalación.'},
  features: ['Analiza un sitio completo (hasta 100 páginas) o una sola página', 'Comprueba enlaces internos y externos', 'Comprobación opcional de imágenes', 'Muestra la página y el texto de cada enlace roto', 'Sigue las redirecciones (hasta 5)', 'Ignora las respuestas antibots (401, 403, 429, 999) en enlaces externos', 'Copia el informe o expórtalo en CSV'],
  sections: [
    {id: 'how-to', h2: 'Cómo comprobar los enlaces rotos de un sitio web', html: `
<ol>
<li><b>Introduce la URL de tu sitio</b> en el campo de arriba, por ejemplo <code>ejemplo.com</code>.</li>
<li><b>Elige el alcance</b> en «Opciones de comprobación»: todo el sitio (la herramienta sigue tus enlaces internos, hasta 100 páginas) o solo esta página. También puedes incluir enlaces externos e imágenes.</li>
<li><b>Haz clic en «Comprobar enlaces».</b> Se prueba cada enlace encontrado, seis a la vez, y la barra de progreso muestra cuántos quedan.</li>
<li><b>Corrige lo que indica el informe.</b> Cada fila muestra la URL rota, el texto del enlace, la página donde aparece y el error. Copia la lista o expórtala en CSV para trabajar con ella.</li>
</ol>`},
    {id: 'why', h2: '¿Por qué usar nuestro comprobador de enlaces gratuito?', html: `
<ul class="feat">
<li><b>Gratis y sin registro</b>Abre la página y comprueba tu sitio. Sin cuenta, sin prueba y sin plan de pago.</li>
<li><b>Nada que instalar</b>Funciona en cualquier navegador moderno, en ordenador y en móvil. Nuestro servidor descarga las páginas por ti.</li>
<li><b>Todo el sitio o una página</b>Rastrea hasta 100 páginas de tu sitio o prueba solo la página que introdujiste.</li>
<li><b>Dónde corregir</b>Cada enlace roto incluye su texto y la página exacta donde aparece.</li>
<li><b>Menos falsas alarmas</b>Se siguen las redirecciones, y los sitios externos que bloquean bots (401, 403, 429, 999) no se marcan como rotos.</li>
<li><b>Exporta tu informe</b>Copia los resultados o descárgalos en CSV para tu hoja de cálculo.</li>
</ul>`},
    {id: 'what', h2: '¿Qué son los enlaces rotos?', html: `
<p>Un enlace roto es un enlace que no lleva adonde debería. Al hacer clic aparece un error en lugar de la página esperada: casi siempre <b>404 Not Found</b>, a veces <b>410 Gone</b>, un error del servidor (5xx) o un mensaje de «no se puede acceder al sitio» cuando el dominio ya no existe.</p>
<p>Los enlaces se rompen cuando una página se elimina o se mueve sin redirección, cuando una URL está mal escrita, cuando un sitio cambia su estructura o cuando un sitio externo cierra. Incluso los sitios bien cuidados acumulan enlaces muertos con el tiempo, por eso conviene revisarlos con regularidad.</p>`},
    {id: 'seo', h2: 'Cómo afectan los enlaces rotos al SEO', html: `
<p>Los buscadores descubren páginas siguiendo enlaces. Según la <a href="{google}" hreflang="en">documentación de Google sobre códigos HTTP</a> (en inglés), Google no indexa las URL que devuelven un error 4xx y las elimina de su índice si ya estaban indexadas. Un enlace a una de esas URL lleva a los rastreadores a un callejón sin salida.</p>
<p>Un enlace interno roto también impide que los visitantes lleguen al contenido enlazado, y deja de ayudar a los buscadores a descubrir esa página. Corregirlos, o redirigir las páginas eliminadas a su mejor sustituta con una <b>redirección 301</b>, mantiene tu sitio fácil de rastrear y agradable de usar.</p>`},
    {id: 'open-source', h2: 'Un comprobador de enlaces rotos de código abierto', html: `
<p>El código fuente completo de esta herramienta, la página web y el pequeño servicio PHP que descarga los enlaces, está publicado en <a href="{repo}">GitHub</a> con <a href="{license}">licencia MIT</a>. Puedes leer exactamente cómo se comprueban los enlaces, alojarla en tu propio servidor (PHP 7.4+ con la extensión cURL) y proponer mejoras.</p>
<p>¿Has encontrado un problema? <a href="{issues}">Informa de un error</a>. ¿Quieres ayudar? Lee la <a href="{contrib}">guía de contribución</a> (en inglés).</p>`}
  ],
  faqTitle: 'Preguntas frecuentes',
  faqMore: 'Más preguntas y respuestas (en inglés)',
  faq: [
    {q: '¿Cómo compruebo los enlaces rotos de mi sitio web?', a: 'Introduce la dirección de tu sitio en el campo de la parte superior de esta página y haz clic en «Comprobar enlaces». La herramienta lee tus páginas, sigue tus enlaces internos (hasta 100 páginas), prueba cada enlace que encuentra y muestra cada enlace roto junto con la página donde aparece.'},
    {q: '¿Qué es un comprobador de enlaces rotos?', a: 'Es una herramienta que solicita cada enlace de una página o de un sitio y señala los que fallan, por ejemplo los que devuelven un error 404 o apuntan a un dominio que ya no existe.'},
    {q: '¿Este comprobador de enlaces es totalmente gratis?', a: 'Sí. No hay plan de pago, ni prueba, ni tarjeta de crédito. La herramienta es gratuita y su código fuente se puede reutilizar con licencia MIT.'},
    {q: '¿Necesito crear una cuenta?', a: 'No. No hay registro ni inicio de sesión: abre la página, introduce una URL y empieza la comprobación.'},
    {q: '¿Necesito instalar algún programa?', a: 'No. El comprobador funciona en tu navegador y nuestro servidor descarga las páginas por ti. Si lo prefieres, también puedes alojar tu propia copia con el código de GitHub.'},
    {q: '¿Este comprobador de enlaces es de código abierto?', a: 'Sí. El código fuente completo está disponible en <a href="{repo}">GitHub</a> con licencia MIT.'},
    {q: '¿Los enlaces rotos afectan al SEO?', a: 'Pueden afectar. Google no indexa las páginas que devuelven un error 4xx, así que los enlaces hacia ellas llevan a los rastreadores a un callejón sin salida, y los visitantes que hacen clic se marchan decepcionados. Corregir los enlaces rotos, o redirigir las páginas eliminadas con una redirección 301, mantiene tu sitio fácil de rastrear y de usar.'},
    {q: '¿Qué diferencia hay entre un enlace muerto y un enlace roto?', a: 'Los dos términos se usan casi siempre como sinónimos. «Enlace muerto» suele indicar que el destino ha desaparecido para siempre (error 404 o 410, o un dominio caducado), mientras que «enlace roto» abarca cualquier enlace que no funciona, incluidos los errores del servidor y las URL mal escritas. En los enlaces externos, esta herramienta solo señala los enlaces muertos para evitar falsas alarmas de sitios que bloquean las solicitudes automáticas.'},
    {q: '¿Cómo corrijo los enlaces rotos de mi sitio web?', a: 'Abre la página indicada en la columna «Encontrado en», localiza el enlace por su texto y corrige la URL, apúntala a una página que funcione o elimina el enlace. Si una página de tu sitio se movió o se eliminó, añade una redirección 301 desde la URL antigua hacia la mejor sustituta. Después, vuelve a ejecutar la comprobación para confirmarlo.'}
  ]
};
