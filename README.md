# Real Estate Digital Agency.

Landing page de lista de espera de **Real Estate Digital Agency**, un programa de T23 para especializar agencias digitales en el mercado inmobiliario.

HTML, CSS y JavaScript vanilla, sin frameworks ni dependencias. Solo Google Fonts: Hanken Grotesk (titulares), Raleway (wordmark) e Inter (texto).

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

**Hero:** dos columnas. A la izquierda, el texto alineado a la izquierda; a la derecha, un espacio libre para que se vea el ejecutivo de la foto de fondo. El fondo se define en `.hero__bg` (styles.css), con degradados encima para que el texto se lea y el borde inferior se funda con la página. En móvil la foto se muestra debajo del texto. Para cambiarlo, sustituye `assets/img/hero-fondo.webp` (o edita la ruta en `.hero__bg`, que aparece dos veces: escritorio y móvil).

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
| `--font-wordmark`, `--wm-light`, `--wm-bold` | Wordmark en Raleway Light / ExtraBold |

**Mezcla Thin/Bold en titulares:** cada titular usa `<span class="l">` (Thin) y `<span class="b">` (Bold) dentro de un `.display`. Para cambiar qué palabra va en Bold, mueve el texto entre esos spans.

**Rojo con moderación:** el texto en rojo se reserva para palabras o frases cortas: “INMOBILIARIO” en el hero, “TUYO.” en el CTA final y las cifras destacadas de Beneficios. Para marcar otra palabra, envuélvela en `<span class="grad-text">…</span>`, que le aplica el degradado `#F8001D → #FF273B`. La numeración de tarjetas y los sufijos de las cifras van en gris.

**Tamaños:** `.display--hero`, `--xl`, `--lg`, `--md` y `--sm` usan `clamp()`, así que escalan solos entre móvil y escritorio.

**Versión oscura:** la página es mayoritariamente oscura (fondos casi negros). Valores de la versión clara, por si se quiere volver a ella: `--bg #F8F8F6`, `--bg-tint #F2F2EF`, `--surface #FFFFFF`, `--ink #141414`, `--muted #6B6B6B`, `--line #E8E8E6` y degradado `#8F0F18 → #F0212E` (además hay que revisar los colores fijos del formulario y los degradados del hero).

**Secciones claras:** para crear contraste, “El problema” y “El método” van en fondo claro. Basta con añadir la clase `theme-light` a cualquier `<section>`: redefine los tokens de color solo dentro de ella (fondo `#F4F4F2`, tarjetas blancas, texto negro suave y degradado rojo original). Para cambiar qué secciones son claras, mueve esa clase.

**Wordmark:** se mantiene en Raleway Light/ExtraBold. Es solo tipografía (`.wordmark`, con `.wm-light`, `.wm-bold` y `.wm-dot`). No hay logotipo y no se ha inventado ninguno.

## 5. Accesibilidad y movimiento

- HTML semántico, enlace “Saltar al contenido”, foco visible en rojo y FAQ con `<details>` nativo (funciona con teclado).
- Errores del formulario anunciados con `aria-live` y `aria-invalid`. Al confirmar, el foco pasa al mensaje de éxito.
- Con `prefers-reduced-motion` se desactivan la aparición al scroll y el conteo de cifras.
- Sin JavaScript, todo el contenido se ve igual y las cifras muestran su valor final.

## 6. Recursos faltantes

- 1 imagen de sección por generar con IA (`beneficio-destacado`), más el fondo opcional del CTA: ver la tabla de arriba y `prompts-imagenes.md`.
- El endpoint real del formulario (backend o CRM).
- Favicon e imagen para compartir en redes (Open Graph): no se incluyen porque no hay logotipo oficial.
