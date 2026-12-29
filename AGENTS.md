# AGENTS.md — CFP · Psicología Infanto-Juvenil

Guía breve para quien mantenga esta landing. Resume la identidad de marca, cómo trabajar el código y qué datos faltan confirmar antes de publicar.

## Identidad de marca

- **Marca:** CFP · Psicología Infanto-Juvenil. Monograma tipográfico **CFP** en Fraunces (weight 700, SOFT 60, WONK 1) en `#7E3552` sobre `#E3D0D8`, con un detalle de flor/pétalo de 4 hojas. El mismo monograma se usa en header, footer, favicon y `assets/og-image.jpg`.
- **Posicionamiento:** acompañamiento psicológico cercano para niños, niñas y jóvenes (N.N.J.) y sus familias en Viña del Mar, Chile. 5 años de experiencia clínica. La única acción principal es **agendar por WhatsApp**; no hay formularios.
- **Tono:** español de Chile, cálido y adulto, sin infantilizar ni tecnicismos. Se habla a padres, madres y cuidadores ("te entrego", "escríbeme", "conversamos"). Evitar clichés, promesas de resultados y etiquetas diagnósticas.
- **Paleta (uso estricto):**

  | Rol | Hex | Variable CSS | Proporción aproximada |
  | --- | --- | --- | --- |
  | Fondo | `#FCF9FA` | `--color-bg` | 60 % |
  | Superficie malva (tarjetas, panel de cierre) | `#E3D0D8` | `--color-surface` | 25 % |
  | Verde calma (familia, acentos) | `#DDE7E1` | `--color-calm` | 5 % |
  | Tinta | `#231921` | `--color-ink` | — |
  | Texto secundario | `#594855` | `--color-muted` | — |
  | CTA | `#7E3552` | `--color-cta` | ~10 % |
  | CTA hover | `#642840` | `--color-cta-hover` | — |

  Sin blanco puro ni degradados neón. Los contrastes AA están verificados (tinta/fondo 16.28, muted/fondo 8.08, CTA/fondo 7.97, texto del botón 7.97, CTA sobre malva `#E3D0D8` 5.67, muted sobre malva 5.75, tinta sobre malva 11.59). `#E3D0D8` y `#DDE7E1` son colores de **superficie**, nunca de texto sobre el fondo claro (1.41:1 y 1.21:1). Si se cambia un color, recalcular contrastes.
- **Tipografía:** `Fraunces` (títulos, monograma, números de pasos; pesos 500–700) + `Plus Jakarta Sans` (cuerpo, UI y botones; 400–600/700). Escala fluida con `clamp()`. Prohibido Inter, Roboto o Arial. Cargadas desde Google Fonts con `preconnect` + `display=swap`; fallbacks del sistema definidos en `styles.css`.
- **Recursos visuales:** formas orgánicas (círculos y pétalos SVG inline), radios de 20–28 px en tarjetas y `999px` en píldoras/botones, sin etiquetas flotantes repetitivas ni tres tarjetas idénticas. Iconos en un sprite SVG inline (sin librerías externas).

## Estructura de archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura semántica, SEO/OG/Twitter, JSON-LD (`MedicalBusiness` + `LocalBusiness` + `FAQPage`), sprite de iconos, cabecera, hero, bento, proceso, FAQ, cierre, footer y botón flotante de WhatsApp. |
| `styles.css` | Sistema de diseño completo, mobile-first. Breakpoints: `30rem`, `40rem`, `52rem`, `60rem`, `64rem`; navegación móvil y FAB se activan bajo `61.99rem`. En móviles de poca altura (`max-height: 45rem`, p. ej. iPhone SE) el hero se compacta para que el CTA de WhatsApp quede sobre el pliegue. |
| `script.js` | Mejora progresiva sin dependencias: menú móvil accesible, sombra del header, enlace activo (`aria-current`), acordeón exclusivo y FAB que aparece solo después de pasar el CTA del hero y desaparece en el panel de cierre y el footer. No usa `innerHTML` ni inserción dinámica de HTML. |
| `favicon.svg` | Favicon con contornos reales de Fraunces (CFP) y `<title>`. |
| `assets/hero-consulta-1000.webp`, `assets/hero-consulta-700.webp` | Foto temporal del hero (4:5, 1000×1250 y 700×875). |
| `assets/og-image.jpg` | Imagen Open Graph 1200×630. |
| `_headers` | Cabeceras de seguridad y caché recomendadas (Netlify/Cloudflare Pages). Mantener alineada con la CSP del `<meta>` en `index.html`. |
| `robots.txt` | Rastreo completo permitido (`User-agent: *` / `Allow: /`). Descomentar la línea `Sitemap:` cuando exista el dominio `.cl` definitivo. |

Vista local: `python -m http.server 4173` dentro de `psicología/` y abrir `http://127.0.0.1:4173/`.

## Reglas al editar

- Una sola acción principal: WhatsApp. Todo enlace a WhatsApp usa `target="_blank"` y `rel="noopener noreferrer"`, con un `<span class="sr-only">` que avisa que se abre en pestaña nueva.
- La CSP (`default-src 'self'`) bloquea scripts, estilos y conexiones externas (`connect-src 'self'` solo permite mismo origen): no agregar `style="..."`, manejadores `on*`, scripts inline ni librerías externas. Si se suma un recurso externo, actualizar la CSP en `index.html` **y** en `_headers`.
- En móvil, el orden del hero es intencional: badge → título → lead → dos puntos → CTA de WhatsApp → enlace secundario → imagen. El CTA debe quedar sobre el pliegue en 360×640 y 375×667 (lo controla la regla `@media (max-width: 61.99rem) and (max-height: 45rem)` de `styles.css`); el FAB solo aparece después de pasar ese CTA, nunca al cargar sobre el texto del hero.
- No usar `innerHTML`; el DOM se actualiza con `textContent`, `classList` y atributos.
- Mantener un único `<h1>`, jerarquía de encabezados sin saltos, `alt` descriptivo en imágenes, `width`/`height` y la imagen del hero sin `loading="lazy"`.
- Todo cambio de copy visible en la FAQ debe replicarse en el JSON-LD `FAQPage`; los acordeones usan `<details name="faq">` y el primero va `open`.
- El sitio no tiene backend, formularios, analítica ni secretos. No agregar credenciales al repositorio.

## Pendientes antes de publicar

Los textos y datos de ejemplo están marcados en el código con `PLACEHOLDER` o "por confirmar". Buscar `56900000000`, `cfp-psicologia.cl`, `PLACEHOLDER` y `por confirmar` para encontrarlos todos.

- [ ] **WhatsApp oficial:** reemplazar `56900000000` por el número real (formato internacional sin `+` ni espacios) en los 7 enlaces `https://wa.me/56900000000?...` (header, hero, proceso, FAQ, cierre, footer y FAB) y en `telephone` del JSON-LD (`+56900000000`). El texto precargado del mensaje puede mantenerse.
- [ ] **Dirección exacta en Viña del Mar:** actualizar `streetAddress` en el JSON-LD (hoy `"Dirección por confirmar"`), el bloque "Ubicación" del footer y, si corresponde, agregar coordenadas. Hoy el sitio dice que la dirección se comparte al agendar: si se decide publicarla, ajustar también la respuesta de la FAQ 4 (visible y en JSON-LD) y la nota del CTA.
- [ ] **Horarios de atención:** reemplazar `Horarios: por confirmar` en el footer y agregar `openingHoursSpecification` al JSON-LD si se publican.
- [ ] **Dominio `.cl` definitivo:** reemplazar `https://www.cfp-psicologia.cl/` en canonical, `og:url`, `og:image`, `twitter:image` y en `@id`/`url`/`image`/`logo` del JSON-LD. Regenerar `assets/og-image.jpg` si cambia el texto de dominio del pie de la imagen (`cfp-psicologia.cl`).
- [ ] **Correo corporativo:** reemplazar `Correo: por confirmar` en el footer (y añadir `email` al JSON-LD si se publica).
- [ ] **Fotografías reales:** sustituir `assets/hero-consulta-1000.webp` y `assets/hero-consulta-700.webp` manteniendo formato WebP, proporción 4:5 y esos nombres (o actualizar `src`, `srcset`, `sizes`, `preload` y dimensiones en `index.html`). Actualizar el `alt` según la foto real y regenerar `assets/og-image.jpg`.
- [ ] **Cabeceras y despliegue:** publicar `_headers` (o configurar las mismas cabeceras en el hosting), forzar HTTPS y confirmar que la CSP no bloquee nada en producción (consola sin errores).
- [ ] **Datos legales:** si la profesión lo requiere, agregar nombre profesional, registro/licencia y aviso legal en el footer (no inventar datos en el JSON-LD).

## Nota sobre la imagen temporal

La foto del hero y su miniatura en `og-image.jpg` son un recurso provisional de Pexels (foto 4474044, autor Ketut Subiyanto, https://www.pexels.com/photo/4474044/), usada como referencia de ambiente cálido y hogareño. Debe reemplazarse por material propio antes de la publicación definitiva; el `alt` actual describe esa imagen y no aplica a otra foto.
