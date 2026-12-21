# Real Estate Digital Agency.

Landing page de lista de espera de **Real Estate Digital Agency**, un programa de T23 para especializar agencias digitales en el mercado inmobiliario.

HTML, CSS y JavaScript vanilla, sin frameworks ni dependencias. Solo Google Fonts: Hanken Grotesk (titulares) e Inter (texto).

```
index.html            estructura y contenido (12 secciones)
styles.css            tokens T23, layout mobile first, animaciones
script.js             aparición al scroll, conteo de cifras, formulario
prompts-imagenes.md   prompts para generar las imágenes con IA
assets/img/           imágenes (fondo del hero, Para quién es y las que se generen)
```

Para verla, abre `index.html` en el navegador. No necesita servidor.

---

## 1. Imágenes y placeholders

**Imágenes incluidas:**

- `assets/img/hero-fondo.webp` (2000×1125): fondo del hero, ejecutivo al teléfono junto a un ventanal con la ciudad de noche.
- `assets/img/para-quien-1.jpg`: equipo con un motor de prospección con IA (Agencias de prospección digital e IA).
- `assets/img/para-quien-2.jpg`: consultor explicando un sistema de captación inmobiliaria (Agencias generalistas).
- `assets/img/para-quien-3.jpg`: portátil con panel de analítica (Dueños de agencia).

- `assets/img/hero-fondo-movil.webp` (1390×2000) y `assets/img/metodo-fondo-movil.webp` (1209×2000): versiones verticales de esos fondos, que se usan por debajo de 960 px (móvil y tablet) para que las personas se vean enteras.
- `assets/img/metodo-fondo.webp` (2000×1125): fondo de “El método”, ejecutiva al teléfono junto al ventanal. Ella ocupa la columna izquierda, que queda vacía; en móvil la foto va arriba del texto.

Las tres de “Para quién es” están reducidas a 1200×675 para que carguen rápido.

El resto de secciones todavía usa placeholders. Cada hueco de imagen es un placeholder (`<div class="ph">`) que muestra el nombre de archivo esperado y su proporción. Encima de cada uno hay un comentario HTML con el recurso y el número de prompt.

| Archivo esperado | Sección | Proporción | Prompt |
|---|---|---|---|
| `assets/img/beneficio-destacado.webp` | Beneficios | 4:3 | 3 |
| `assets/img/cta-fondo.webp` (opcional) | CTA final | 16:9 | 5 |

**Cómo reemplazar un placeholder:** deja el `div.ph` (mantiene la proporción y las esquinas redondeadas) y sustituye su contenido por la imagen:

```html
<div class="ph" style="--ar: 4 / 3">
  <img src="assets/img/beneficio-destacado.webp" alt="Skyline de desarrollos conectados por líneas de luz roja" loading="lazy" width="1600" height="1200">
</div>
```

Quita el `role="img"` y el `aria-label` del `div`: a partir de ahí el texto alternativo va en el `alt`.

**Hero:** dos columnas. A la izquierda, el texto alineado a la izquierda; a la derecha, un espacio libre para que se vea el ejecutivo de la foto de fondo. El fondo se define en `.hero__bg` (styles.css), con degradados encima para que el texto se lea y el borde inferior se funda con la página. En móvil y tablet se usa la foto vertical `hero-fondo-movil.webp`: todo el texto va sobre el espacio libre de arriba (cielo y techo) y el ejecutivo queda entero debajo. Lo mismo en “El método” con `metodo-fondo-movil.webp`: el título va sobre el techo claro, la ejecutiva debajo y los tres pilares después.

Como la altura del texto cambia con el ancho de cada teléfono, `script.js` mide el texto y ajusta la altura de la foto (variables `--hero-media`, `--hero-bgx`, `--method-h` y `--method-space`). Si se cambia de foto, hay que revisar en `script.js` los valores `free` (dónde empieza la persona, como fracción del alto) y `center` (su centro horizontal). Para cambiarlo, sustituye `assets/img/hero-fondo.webp` (o edita la ruta en `.hero__bg`, que aparece dos veces: escritorio y móvil).

**Fondo del CTA final (opcional):** en `.final::before` (styles.css) puedes cambiar el `radial-gradient` por `url("assets/img/cta-fondo.webp") center / cover`.

## 2. Formulario → backend / CRM

El formulario valida en el navegador (correo obligatorio, WhatsApp opcional con formato) y muestra la confirmación sin recargar la página. **Todavía no envía datos a ningún sitio.**

Para conectarlo, edita la función `sendLead(data)` en `script.js`. Ahí hay un ejemplo de `fetch` comentado. Recibe:

```js
{ nombre, email, whatsapp, origen: 'landing-reda', fecha }
```

Debe devolver una Promise: si se resuelve, se muestra la confirmación; si falla, aparece un mensaje de error y el botón se reactiva. Sirve para un webhook de GoHighLevel, HubSpot, Make o Zapier, o para un endpoint propio.

## 3. Contenido [SIMULADO]

**No hay contenido [SIMULADO] en esta versión.** Todo el copy sale del antecedente real ([agenciat23.com/reda](https://www.agenciat23.com/reda)), reescrito en corto:

- Cifras: $1,000–$2,500 USD por cliente, proyectos de 1 a 5 años, 3 pilares del método y 5 beneficios.
- No hay testimonios, fechas, precios del programa ni número de alumnos.
- En la FAQ, lo que no se sabe (requisitos, fecha de apertura) se responde con “se anunciará primero a la lista de espera”.

Si en el futuro se añade algún dato sin confirmar, márcalo como `[SIMULADO]` tanto en el código (comentario) como en esta lista.

## 4. Ajustar la marca

Todos los tokens están al inicio de `styles.css`, en `:root`:

| Token | Uso |
|---|---|
| `--bg`, `--bg-tint` | Fondos casi negros (base y banda alterna) |
| `--surface`, `--surface-2` | Tarjetas (degradado sutil de arriba a abajo) |
| `--ink`, `--muted`, `--line` | Texto principal (blanco roto), texto secundario y bordes |
| `--dark` | Banda de cifras (negro puro) |
| `--red` | Rojo T23 de botones, raya del eyebrow y detalles |
| `--red-dark`, `--red-bright` | Extremos del degradado de texto: `#F8001D → #FF273B` |
| `--red-ink` | Rojo más claro para textos pequeños sobre negro (contraste AA) |
| `--grad-red` | Degradado rojo para palabras clave y cifras destacadas |
| `--grad-btn` | Degradado del botón primario (algo más oscuro para mantener contraste AA con texto blanco) |
| `--font-display` | Fuente de titulares y cifras: Hanken Grotesk |
| `--w-light`, `--w-bold` | Pesos de titulares: 100 (Thin) y 700 (Bold) |
| `--display-lh`, `--display-ls` | Interlineado (0.9, rozando el renglón) e interletraje (0) de titulares |

**Mezcla Thin/Bold en titulares:** cada titular usa `<span class="l">` (Thin) y `<span class="b">` (Bold) dentro de un `.display`. Para cambiar qué palabra va en Bold, mueve el texto entre esos spans.

**Rojo con moderación:** el texto en rojo se reserva para palabras o frases cortas: “INMOBILIARIO” en el hero, “TUYO.” en el CTA final y las cifras destacadas de Beneficios. Para marcar otra palabra, envuélvela en `<span class="grad-text">…</span>`, que le aplica el degradado `#F8001D → #FF273B`. La numeración de tarjetas y los sufijos de las cifras van en gris.

**Tamaños:** `.display--hero`, `--xl`, `--lg`, `--md` y `--sm` usan `clamp()`, así que escalan solos entre móvil y escritorio.

**Versión oscura:** la página es mayoritariamente oscura (fondos casi negros). Valores de la versión clara, por si se quiere volver a ella: `--bg #F8F8F6`, `--bg-tint #F2F2EF`, `--surface #FFFFFF`, `--ink #141414`, `--muted #6B6B6B`, `--line #E8E8E6` y degradado `#8F0F18 → #F0212E` (además hay que revisar los colores fijos del formulario y los degradados del hero).

**Secciones claras:** para crear contraste, “El problema” y “El método” van en fondo claro. Basta con añadir la clase `theme-light` a cualquier `<section>`: redefine los tokens de color solo dentro de ella (fondo `#F4F4F2`, tarjetas blancas, texto negro suave y degradado rojo original). Para cambiar qué secciones son claras, mueve esa clase.

**Logotipo REDA:** los SVG están en `assets/brand/`, convertidos del PDF oficial:

- `reda-logo-nav.svg`: horizontal sin “powered by”, para la navegación.
- `reda-logo-horizontal.svg`: horizontal completo con “powered by at23”.
- `reda-logo-vertical.svg`: vertical completo (de reserva; no se usa en la página).
- `reda-powered-by-at23.svg`: solo “powered by at23”.

**Cierre:** en una fila, el logo horizontal a la izquierda y, a la derecha, un divisor rojo de 1 px con “powered by at23”; debajo, la línea legal. En móvil se apilan centrados.
- `reda-isotipo.svg`: solo el símbolo; es también el favicon.

El degradado del isotipo en el PDF es una malla de Illustrator, que SVG no admite; en los SVG se reproduce con tres degradados superpuestos que imitan sus colores. Para piezas impresas, usar el archivo original.

**Usos de la forma del isotipo:** el badge del hero lleva el isotipo en miniatura; los iconos de “El problema” van dentro de hexágonos con su misma proporción (`.icon-tile`, que se rellena con el degradado al pasar el ratón); y el CTA final va dentro de un panel con el degradado rojo del isotipo (`.final__panel`), En escritorio el panel es compacto y va a la izquierda; a la derecha, en el fondo de la sección, el isotipo muy grande y de pie en línea roja de 1 px, recortado por arriba, abajo y a la derecha (`.final__iso`). En tablet y móvil el panel ocupa todo el ancho y el isotipo asoma alrededor.

## 5. Accesibilidad y movimiento

- HTML semántico, enlace “Saltar al contenido”, foco visible en rojo y FAQ con `<details>` nativo (funciona con teclado).
- Errores del formulario anunciados con `aria-live` y `aria-invalid`. Al confirmar, el foco pasa al mensaje de éxito.
- Con `prefers-reduced-motion` se desactivan la aparición al scroll y el conteo de cifras.
- Sin JavaScript, todo el contenido se ve igual y las cifras muestran su valor final.

## 6. Recursos faltantes

- 1 imagen de sección por generar con IA (`beneficio-destacado`), más el fondo opcional del CTA: ver la tabla de arriba y `prompts-imagenes.md`.
- El endpoint real del formulario (backend o CRM).
- Imagen para compartir en redes (Open Graph): falta crearla a partir del logotipo.
