# Prompts de imágenes — Real Estate Digital Agency

Todas las imágenes del proyecto se generan con IA (**Nano Banana 3** o **GPT**), nunca con stock.
Guarda cada resultado en `assets/img/` con el nombre indicado (formato `.webp`, calidad 80–85).

## Lenguaje visual común

Pega este bloque al final de cada prompt para mantener la coherencia:

> Premium, bright real estate photography with a subtle tech layer. Clean architecture, soft daylight or gentle sunset, airy off-white and warm light-gray tones, soft blacks, and a single luminous T23 red accent (#E01E2B). Minimalist and elegant, generous negative space, high-end SaaS brand aesthetic, sharp focus, realistic materials, 8k.

**Negative prompt base** (úsalo en todas):

> text, letters, numbers, typography, logos, watermarks, signage, UI text, blue or purple dominant colors, neon cyberpunk, heavy sci-fi, cluttered holograms, lens flare overload, generic stock photo look, posed corporate portraits, smiling people looking at camera, dark gloomy mood, distorted buildings, oversaturated colors

---

## 1. Visual principal del hero — `hero-visual.webp` · 16:9

> **Ya no se usa:** el hero ahora lleva `hero-fondo.webp` (ejecutivo junto al ventanal de noche), que ya está en `assets/img/`. Se conserva el prompt por si hace falta una versión alternativa.

> **Nota para todas las imágenes:** la landing ahora es oscura. Genera las imágenes de sección con ambiente nocturno o de atardecer, fondos casi negros y el acento rojo luminoso, en línea con `hero-fondo.webp`.

**Con elementos tech (recomendado):**
> A premium residential real estate development rendered as a luminous architectural wireframe, standing on a bright off-white minimal floor, encircled by a large glowing ring of light in a red gradient (deep red #8F0F18 to vivid red #F0212E), soft red bloom reflecting on the floor. Thin red light lines connect the rooftops like a data network, a few tiny floating data points. Airy light-gray background with lots of negative space around the composition, centered, symmetrical, calm, futuristic yet minimalist. 16:9.

**Variante sin personas / más fotográfica:**
> A real modern glass residential tower complex at soft golden hour, photographed from a low centered angle, framed by a large luminous red gradient ring of light floating around it, faint red light lines linking building tops as a network, pale off-white sky, clean and minimal, no people. 16:9.

**Negative:** base + `busy background, multiple rings, dark background, people`.


---

## 2. Para quién es — miniaturas 16:10

> **Ya resuelto:** las tres imágenes de esta sección ya están en `assets/img/para-quien-1.jpg`, `-2.jpg` y `-3.jpg`. Los prompts se conservan como referencia.

### 2a. `para-quien-1.webp` — Agencias de prospección digital e IA
> A premium residential tower photographed from below against a pale sky, with fine glowing red network lines tracing between its balconies and neighboring buildings like a lead-generation map, small red data nodes, bright, airy, minimal. 16:10.

**Sin personas:** ya es sin personas.
**Negative:** base.

### 2b. `para-quien-2.webp` — Agencias generalistas
> A bright modern digital agency office with floor-to-ceiling windows overlooking a city skyline of residential developments, a few executives seen from behind working at a long white table with laptops, one monitor showing an abstract funnel in red tones, calm and airy. 16:10.

**Variante sin personas:**
> The same bright agency office, empty, white desks and laptops facing floor-to-ceiling windows with a residential skyline view, a single monitor glowing with an abstract red funnel shape. 16:10.

**Negative:** base + `faces, people looking at camera`.

### 2c. `para-quien-3.webp` — Dueños de agencia
> An executive penthouse office at soft sunset, minimal furniture, a subtle translucent holographic panel floating above the desk showing abstract red line charts (no text), skyline of premium towers outside, one executive seen from behind in wide shot. 16:10.

**Variante sin personas:**
> The same penthouse office without people, the minimal holographic red chart panel hovering over an empty walnut desk, warm light, skyline in the background. 16:10.

**Negative:** base + `faces, readable numbers on hologram`.

---

## 3. Beneficio destacado — `beneficio-destacado.webp` · 4:3
> Aerial view of a skyline of modern residential developments at gentle dusk, buildings connected by thin luminous red light lines forming an elegant data network across rooftops, soft haze, pale warm sky, mostly neutral tones with one red accent, lots of breathing room. 4:3.

**Sin personas:** ya es sin personas.
**Negative:** base + `night city full of lights, traffic trails`.

---

## 4. Método — `metodo.webp` · 4:3

> **Ya resuelto:** la sección usa `metodo-fondo.webp` (ejecutiva junto al ventanal) como fondo. El prompt se conserva como referencia.
> A small digital agency team working in a bright, modern, minimal office, seen from behind and in wide shot, large screens showing abstract marketing funnels and automation flow diagrams in soft red tones (no readable text), plants, light wood and white surfaces, window light, calm and focused. 4:3.

**Variante sin personas:**
> The same bright office without people: a clean desk with two large monitors displaying abstract automation flow diagrams and a funnel in subtle red lines, soft daylight from large windows, minimal and calm. 4:3.

**Negative:** base + `faces, cluttered desk, readable UI`.

---

## 5. Fondo CTA final (opcional) — `cta-fondo.webp` · 16:9 o 21:9
> An abstract, almost empty off-white background with a very soft, diffused red glow in the center (#F0212E at low intensity), faint architectural wireframe lines barely visible at the bottom, extremely minimal, lots of negative space, designed to sit behind large typography. 16:9.

**Negative:** base + `strong shapes, high contrast, objects in center`.
