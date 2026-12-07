export default {
  lang: 'es', dir: 'ltr', locale: 'es_ES', path: '/es/', native: 'Español',
  title: 'Comprobador de enlaces rotos gratis – Sin registro y de código abierto',
  description: 'Comprueba los enlaces rotos de tu sitio web con nuestra herramienta gratuita y de código abierto. Sin registro, sin instalación.',
  h1: 'Comprobador de enlaces rotos gratis',
  lead: 'Comprueba los enlaces rotos de tu sitio web con nuestra herramienta online gratuita y de código abierto. Encuentra enlaces muertos y errores 404. Sin registro, sin instalación.',
  ogAlt: 'Comprobador de enlaces rotos gratis: encuentra enlaces muertos y errores 404 en tu web',
  banner: 'Ver este sitio en español',
  ui: {
    skip: 'Ir al comprobador', cardTitle: 'Comprueba los enlaces rotos de tu web', inputLabel: 'URL del sitio o de la página que quieres comprobar',
    options: 'Opciones de comprobación', scopeSite: 'Todo el sitio (hasta 200 páginas)', scopePage: 'Solo esta página',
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
  nav: {home: 'Inicio', howItWorks: 'Cómo funciona', faq: 'Preguntas frecuentes', blog: 'Blog', about: 'Acerca de', privacy: 'Política de privacidad', help: 'Ayuda y enlaces útiles', feedback: 'Enviar comentarios', github: 'GitHub', sourceCode: 'Código fuente en GitHub', license: 'Licencia MIT', contribute: 'Contribuir', bugs: 'Informar de un error', menu: 'Menú', language: 'Idioma', en: ' (en inglés)', close: 'Cerrar'},
  features: ['Analiza un sitio completo (hasta 200 páginas) o una sola página', 'Comprueba enlaces internos y externos', 'Comprobación opcional de imágenes', 'Muestra la página y el texto de cada enlace roto', 'Sigue las redirecciones (hasta 5)', 'Ignora las respuestas antibots (401, 403, 429, 999) en enlaces externos', 'Copia el informe o expórtalo en CSV']
};
