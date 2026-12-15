/* ─── Datos del grid de trabajos (hito 2) ───
   ÚNICA fuente del contenido de las 13 tarjetas y de su vista de detalle. Para cambiar un texto,
   una imagen, una etiqueta o un enlace se edita SOLO este archivo (js/grid.js y js/detalle.js no
   cambian). El orden del arreglo es el del DOM y el de tabulación y alterna tipos para que el mosaico
   (js/mosaico.js) salga equilibrado sin huecos; los filtros Video / Web / Apps agrupan por tipo.

   Campos de cada ítem:
   - id: forma el hash compartible  #trabajo-<id>  (minúsculas, números y guiones).
   - tipo: 'video' | 'web' | 'app'.
   - forma: tamaño de la tarjeta en el mosaico (js/mosaico.js): 'alto' (video 9:16 completo), 'medio' (video recortado),
     'ancho' (website, captura larga con marco de navegador) o 'cuadrada' (app). destacada: true (solo webs) = ocupa 2
     columnas en el mosaico completo de 4 columnas (con filtro o menos columnas, 1).
   - etiqueta: 'real' | 'demo' | 'concepto'. El texto visible puede afinarse con
     texto.<idioma>.etiqueta (por ejemplo "Concepto, no publicado").
   - portada: imagen de la tarjeta { src, ancho, alto } (WebP; en web es la captura LARGA del sitio).
   - herramientas: { ia: [...], otras: [...] }  (las de IA se destacan).
   - enlace: sitio o perfil real (se abre en pestaña nueva) o null.
   - caso: ancla del caso de cliente relacionado (sección Casos de cliente) o null.
   - capas (solo app): lista de imágenes { src, ancho, alto } para el parallax de la tarjeta (hito 4).
   - demo (solo web/app): { url, listo }. Con listo:false el detalle NO crea el iframe y muestra
     "Demo en preparación"; con listo:true (hito 4) apunta a /trabajos/<carpeta>/.
   - video (solo video): { listo, poster, clip: { mp4, webm }, completo }. Con listo:true js/videos.js
     reproduce el clip mudo de 4-5 s en la tarjeta (máximo 2 a la vez, solo visible) y js/detalle.js
     crea el reproductor del video completo (con sonido, controles nativos, sin autoplay) al abrir el
     detalle. Con listo:false (o sin completo) el detalle muestra solo el póster y el aviso.
   - texto.es / texto.en: { titulo, resumen, que, hizo, etiqueta? }  (resumen = línea corta de la tarjeta).

   Contenido de ejemplo del hito 2: las listas de
   herramientas deben confirmarse con Daniel. Sin cifras no respaldadas (la de ~5M sí tiene respaldo). */
window.TRABAJOS = [
  {
    id: 'lotg-gata-persa',
    tipo: 'video',
    forma: 'medio',
    etiqueta: 'real',
    portada: { src: 'media/poster/lotg-gata-persa.webp', ancho: 360, alto: 640 },
    herramientas: { ia: ['Claude Code'], otras: ['ffmpeg', 'Instagram'] },
    enlace: 'https://www.instagram.com/thelordofthegroom/',
    caso: '#caso-lotg',
    video: {
      listo: true,
      poster: 'media/poster/lotg-gata-persa.webp',
      clip: { mp4: 'media/video/lotg-gata-persa-clip.mp4', webm: 'media/video/lotg-gata-persa-clip.webm' },
      completo: 'media/video/lotg-gata-persa-completo.mp4'
    },
    texto: {
      es: {
        titulo: 'The Lord of the Groom: la gata persa',
        resumen: 'Reel de cliente que llegó a cerca de 5 millones de vistas.',
        que: 'Reel para The Lord of the Groom, servicio de grooming a domicilio en Orlando, protagonizado por una gata persa. Llegó a cerca de 5 millones de vistas en Instagram.',
        hizo: 'Edición y publicación, como parte de la gestión de redes de la marca.'
      },
      en: {
        titulo: 'The Lord of the Groom: the Persian cat',
        resumen: 'Client reel that reached about 5 million views.',
        que: 'A reel for The Lord of the Groom, a mobile pet grooming service in Orlando, starring a Persian cat. It reached about 5 million views on Instagram.',
        hizo: 'Editing and publishing, as part of the brand’s social media management.'
      }
    }
  },
  {
    id: 'paisajismo',
    tipo: 'web',
    forma: 'ancho',
    etiqueta: 'demo',
    portada: { src: 'media/capturas/paisajismo-larga.webp', ancho: 720, alto: 3404 },
    herramientas: { ia: ['Claude Code', 'Gemini'], otras: ['HTML', 'CSS', 'JavaScript'] },
    enlace: null,
    caso: null,
    demo: { url: 'trabajos/paisajismo/', listo: true },
    texto: {
      es: {
        titulo: 'Fernline: paisajismo',
        resumen: 'Sitio web bilingüe para un negocio ficticio de jardines y árboles.',
        que: 'Sitio de demostración para una empresa ficticia de paisajismo y cuidado de árboles en el centro de Florida, con cotizador de precios y botón EN/ES. El negocio no existe: es una muestra de lo que puedo construir.',
        hizo: 'Diseño y desarrollo de un sitio estático, rápido, bilingüe y adaptado a celular.',
        etiqueta: 'Demo, negocio ficticio'
      },
      en: {
        titulo: 'Fernline: Landscaping',
        resumen: 'Bilingual website for a fictional lawn and tree business.',
        que: 'A demo website for a fictional landscaping and tree care company in Central Florida, with a price estimator and an EN/ES toggle. The business does not exist: it shows what I can build.',
        hizo: 'Design and development of a fast, bilingual, mobile-friendly static site.',
        etiqueta: 'Demo, fictional business'
      }
    }
  },
  {
    id: 'avengers-3',
    tipo: 'video',
    forma: 'alto',
    etiqueta: 'real',
    portada: { src: 'media/poster/avengers-3.webp', ancho: 360, alto: 640 },
    herramientas: { ia: ['Claude Code'], otras: ['ffmpeg'] },
    enlace: 'https://www.instagram.com/soydandandan/',
    caso: null,
    video: {
      listo: true,
      poster: 'media/poster/avengers-3.webp',
      clip: { mp4: 'media/video/avengers-3-clip.mp4', webm: 'media/video/avengers-3-clip.webm' },
      completo: 'media/video/avengers-3-completo.mp4'
    },
    texto: {
      es: {
        titulo: 'Serie Avengers: Doomsday #3',
        resumen: 'Tercer capítulo de mi serie de cuenta regresiva al estreno.',
        que: 'Tercer video de mi serie sobre Avengers: Doomsday. Es contenido de mi marca personal, no un trabajo hecho para Marvel.',
        hizo: 'Investigación, guion y edición con ritmo de tráiler.'
      },
      en: {
        titulo: 'Avengers: Doomsday series #3',
        resumen: 'Third episode of my countdown series to the premiere.',
        que: 'The third video of my Avengers: Doomsday series. It is personal-brand content, not work made for Marvel.',
        hizo: 'Research, script and trailer-style editing.'
      }
    }
  },
  {
    id: 'cg-casa',
    tipo: 'app',
    forma: 'cuadrada',
    etiqueta: 'demo',
    portada: { src: 'media/capas/cg-casa-3.webp', ancho: 300, alto: 600 },
    capas: [{ src: 'media/capas/cg-casa-1.webp', ancho: 480, alto: 360 }, { src: 'media/capas/cg-casa-2.webp', ancho: 480, alto: 360 }],
    herramientas: { ia: ['Claude Code'], otras: ['HTML', 'CSS', 'JavaScript'] },
    enlace: null,
    caso: null,
    demo: { url: 'trabajos/cg-casa/', listo: true },
    texto: {
      es: {
        titulo: 'C&G Casa',
        resumen: 'Panel del hogar: finanzas, mercado y eventos.',
        que: 'App para organizar el hogar en pareja: finanzas, lista de mercado y eventos. Esta demo usa solo datos inventados.',
        hizo: 'Diseño de la app y desarrollo de la versión demo.',
        etiqueta: 'Demo, datos ficticios'
      },
      en: {
        titulo: 'C&G Casa',
        resumen: 'Home dashboard: finances, groceries and events.',
        que: 'An app to run a shared household: finances, grocery list and events. This demo uses made-up data only.',
        hizo: 'App design and development of the demo version.',
        etiqueta: 'Demo, fictional data'
      }
    }
  },
  {
    id: 'gemini-comandos',
    tipo: 'video',
    forma: 'alto',
    etiqueta: 'real',
    portada: { src: 'media/poster/gemini-comandos.webp', ancho: 360, alto: 640 },
    herramientas: { ia: ['Gemini', 'Claude Code'], otras: ['ffmpeg'] },
    enlace: 'https://www.instagram.com/soydandandan/',
    caso: null,
    video: {
      listo: true,
      poster: 'media/poster/gemini-comandos.webp',
      clip: { mp4: 'media/video/gemini-comandos-clip.mp4', webm: 'media/video/gemini-comandos-clip.webm' },
      completo: 'media/video/gemini-comandos-completo.mp4'
    },
    texto: {
      es: {
        titulo: 'Comandos de Gemini',
        resumen: 'Comandos útiles de Gemini explicados en pocos segundos.',
        que: 'Video corto de mi marca personal que explica comandos de Gemini para el día a día.',
        hizo: 'Guion, grabación y edición.'
      },
      en: {
        titulo: 'Gemini commands',
        resumen: 'Useful Gemini commands explained in a few seconds.',
        que: 'A short personal-brand video that explains everyday Gemini commands.',
        hizo: 'Script, filming and editing.'
      }
    }
  },
  {
    id: 'piscinas',
    tipo: 'web',
    forma: 'ancho',
    etiqueta: 'demo',
    portada: { src: 'media/capturas/piscinas-larga.webp', ancho: 720, alto: 2813 },
    herramientas: { ia: ['Claude Code'], otras: ['HTML', 'CSS', 'JavaScript'] },
    enlace: null,
    caso: null,
    demo: { url: 'trabajos/piscinas/', listo: true },
    texto: {
      es: {
        titulo: 'Piscinas',
        resumen: 'Sitio web para un negocio ficticio de piscinas.',
        que: 'Sitio de demostración para una empresa ficticia de mantenimiento de piscinas. El negocio no existe: es una muestra de lo que puedo construir.',
        hizo: 'Diseño y desarrollo de un sitio estático, rápido y adaptado a celular.',
        etiqueta: 'Demo, negocio ficticio'
      },
      en: {
        titulo: 'Pools',
        resumen: 'Website for a fictional pool business.',
        que: 'A demo website for a fictional pool maintenance company. The business does not exist: it shows what I can build.',
        hizo: 'Design and development of a fast, mobile-friendly static site.',
        etiqueta: 'Demo, fictional business'
      }
    }
  },
  {
    id: 'crispetas',
    tipo: 'video',
    forma: 'medio',
    etiqueta: 'real',
    portada: { src: 'media/poster/crispetas.webp', ancho: 360, alto: 640 },
    herramientas: { ia: ['ChatGPT', 'Gemini', 'Claude', 'Claude Code'], otras: ['ffmpeg'] },
    enlace: 'https://www.instagram.com/soydandandan/',
    caso: null,
    video: {
      listo: true,
      poster: 'media/poster/crispetas.webp',
      clip: { mp4: 'media/video/crispetas-clip.mp4', webm: 'media/video/crispetas-clip.webm' },
      completo: 'media/video/crispetas-completo.mp4'
    },
    texto: {
      es: {
        titulo: 'Crispetas vs 5 IAs',
        resumen: 'La misma tarea, cinco inteligencias artificiales, una comparación honesta.',
        que: 'Video de mi marca personal @soydandandan: le pedí lo mismo a cinco IAs y mostré lado a lado lo que entregó cada una.',
        hizo: 'Idea, guion, grabación y edición del video.'
      },
      en: {
        titulo: 'Popcorn vs 5 AIs',
        resumen: 'Same task, five AI tools, one honest comparison.',
        que: 'A video for my personal brand @soydandandan: I gave five AI tools the same task and showed their results side by side.',
        hizo: 'Concept, script, filming and editing.'
      }
    }
  },
  {
    id: 'floride',
    tipo: 'app',
    forma: 'cuadrada',
    etiqueta: 'demo',
    portada: { src: 'media/capas/floride-3.webp', ancho: 300, alto: 600 },
    capas: [{ src: 'media/capas/floride-1.webp', ancho: 480, alto: 360 }, { src: 'media/capas/floride-2.webp', ancho: 480, alto: 360 }],
    herramientas: { ia: ['Claude Code'], otras: ['JavaScript'] },
    enlace: null,
    caso: null,
    demo: { url: 'trabajos/floride/', listo: true },
    texto: {
      es: {
        titulo: 'FloRide DSP',
        resumen: 'Plataforma para la operación diaria de una empresa de reparto.',
        que: 'Plataforma para gestionar la operación diaria de una empresa de reparto de última milla. La demo usa nombres y datos ficticios.',
        hizo: 'Diseño y desarrollo de la plataforma.',
        etiqueta: 'Demo, datos ficticios'
      },
      en: {
        titulo: 'FloRide DSP',
        resumen: 'Platform for the daily operation of a delivery company.',
        que: 'A platform to manage the daily operation of a last-mile delivery company. The demo uses fictional names and data.',
        hizo: 'Platform design and development.',
        etiqueta: 'Demo, fictional data'
      }
    }
  },
  {
    id: 'lotg-groomer-bebe',
    tipo: 'video',
    forma: 'medio',
    etiqueta: 'real',
    portada: { src: 'media/poster/lotg-groomer-bebe.webp', ancho: 360, alto: 640 },
    herramientas: { ia: ['Claude Code'], otras: ['ffmpeg', 'Instagram'] },
    enlace: 'https://www.instagram.com/thelordofthegroom/',
    caso: '#caso-lotg',
    video: {
      listo: true,
      poster: 'media/poster/lotg-groomer-bebe.webp',
      clip: { mp4: 'media/video/lotg-groomer-bebe-clip.mp4', webm: 'media/video/lotg-groomer-bebe-clip.webm' },
      completo: 'media/video/lotg-groomer-bebe-completo.mp4'
    },
    texto: {
      es: {
        titulo: 'The Lord of the Groom: groomer y bebé',
        resumen: 'Un día de trabajo real, con el bebé de la groomer al fondo.',
        que: 'Reel para The Lord of the Groom que muestra a la groomer atendiendo a un perro mientras su bebé la acompaña al fondo.',
        hizo: 'Edición y publicación del reel.'
      },
      en: {
        titulo: 'The Lord of the Groom: groomer and baby',
        resumen: 'A real workday, with the groomer’s baby in the background.',
        que: 'A reel for The Lord of the Groom showing the groomer caring for a dog while her baby keeps her company in the background.',
        hizo: 'Editing and publishing.'
      }
    }
  },
  {
    id: 'roofing',
    tipo: 'web',
    forma: 'ancho',
    etiqueta: 'demo',
    portada: { src: 'media/capturas/roofing-larga.webp', ancho: 720, alto: 2363 },
    herramientas: { ia: ['Claude Code'], otras: ['HTML', 'CSS', 'JavaScript'] },
    enlace: null,
    caso: null,
    demo: { url: 'trabajos/roofing/', listo: true },
    texto: {
      es: {
        titulo: 'Roofing',
        resumen: 'Sitio web para un negocio ficticio de techos.',
        que: 'Sitio de demostración para una empresa ficticia de techos (roofing). El negocio no existe: es una muestra de lo que puedo construir.',
        hizo: 'Diseño y desarrollo de un sitio estático, rápido y adaptado a celular.',
        etiqueta: 'Demo, negocio ficticio'
      },
      en: {
        titulo: 'Roofing',
        resumen: 'Website for a fictional roofing business.',
        que: 'A demo website for a fictional roofing company. The business does not exist: it shows what I can build.',
        hizo: 'Design and development of a fast, mobile-friendly static site.',
        etiqueta: 'Demo, fictional business'
      }
    }
  },
  {
    id: 'liviana-velas',
    tipo: 'video',
    forma: 'alto',
    etiqueta: 'concepto',
    portada: { src: 'media/poster/liviana-velas.webp', ancho: 360, alto: 640 },
    herramientas: { ia: ['Claude Code'], otras: ['ffmpeg'] },
    enlace: null,
    caso: null,
    video: {
      listo: true,
      poster: 'media/poster/liviana-velas.webp',
      clip: { mp4: 'media/video/liviana-velas-clip.mp4', webm: 'media/video/liviana-velas-clip.webm' },
      completo: 'media/video/liviana-velas-completo.mp4'
    },
    texto: {
      es: {
        titulo: 'Liviana Velas: desmolde ASMR',
        resumen: 'Concepto de video para una marca de velas.',
        que: 'Pieza de concepto para Liviana Velas: el desmolde de una vela con sonido ASMR. No se ha publicado.',
        hizo: 'Propuesta creativa y edición.',
        etiqueta: 'Concepto, no publicado'
      },
      en: {
        titulo: 'Liviana Velas: ASMR unmolding',
        resumen: 'Video concept for a candle brand.',
        que: 'A concept piece for Liviana Velas: unmolding a candle with ASMR sound. It has not been published.',
        hizo: 'Creative proposal and editing.',
        etiqueta: 'Concept, unpublished'
      }
    }
  },
  {
    id: 'soul-candle',
    tipo: 'web',
    forma: 'ancho',
    destacada: true,
    etiqueta: 'real',
    portada: { src: 'media/capturas/soul-candle-larga.webp', ancho: 720, alto: 2698 },
    herramientas: { ia: ['Claude Code', 'Gemini'], otras: ['Next.js', 'Stripe'] },
    enlace: null,
    caso: null,
    demo: { url: 'trabajos/soul-candle/', listo: true },
    texto: {
      es: {
        titulo: 'Soul Candle',
        resumen: 'Tienda en línea de velas, proyecto real aún no lanzado.',
        que: 'Tienda en línea de velas. Es un proyecto real que todavía no se ha lanzado; las fotos de producto son temporales.',
        hizo: 'Diseño y desarrollo de la tienda.',
        etiqueta: 'Real, aún no lanzado'
      },
      en: {
        titulo: 'Soul Candle',
        resumen: 'Online candle store, a real project not launched yet.',
        que: 'An online candle store. It is a real project that has not launched yet; the product photos are temporary.',
        hizo: 'Store design and development.',
        etiqueta: 'Real, not launched yet'
      }
    }
  },
  {
    id: 'cg-audit',
    tipo: 'app',
    forma: 'cuadrada',
    etiqueta: 'real',
    portada: { src: 'media/capas/cg-audit-3.webp', ancho: 300, alto: 600 },
    capas: [{ src: 'media/capas/cg-audit-1.webp', ancho: 480, alto: 360 }, { src: 'media/capas/cg-audit-2.webp', ancho: 480, alto: 360 }],
    herramientas: { ia: ['Claude API'], otras: ['React'] },
    enlace: 'https://cg-audit.onrender.com',
    caso: '#caso-cg-audit',
    demo: { url: 'trabajos/cg-audit/', listo: true },
    texto: {
      es: {
        titulo: 'CG Audit',
        resumen: 'Herramienta propia que audita sitios web y les da un puntaje.',
        que: 'Herramienta propia de auditoría web: revisa un sitio y le da un puntaje sobre 100 en pilares de marketing como SEO, velocidad, contenido y conversión.',
        hizo: 'Idea, diseño y desarrollo con React y la API de Claude.'
      },
      en: {
        titulo: 'CG Audit',
        resumen: 'My own tool that audits websites and scores them.',
        que: 'My own web audit tool: it reviews a website and scores it out of 100 across marketing pillars such as SEO, speed, content and conversion.',
        hizo: 'Concept, design and development with React and the Claude API.'
      }
    }
  }
];
