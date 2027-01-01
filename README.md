# Portfolio · Aitor Pozo

Portfolio personal maquetado con **HTML y CSS** (sin frameworks), a partir del diseño de la PEC 3.

> La web es gris a propósito: el color lo pone cada proyecto.

- **Web publicada:** https://portfolio-aitor.vercel.app (Vercel, se actualiza con cada cambio en `main`)
- **Repositorio:** https://github.com/aitorchipy135-cpu/Portfolio-Aitor
- **Diseño de referencia (PEC 3):** capturas en [`docs/diseno/`](docs/diseno/) y todas juntas en [`docs/diseno/diseno-portfolio.pdf`](docs/diseno/diseno-portfolio.pdf)

---

## Páginas maquetadas

| Página | Archivo | Qué contiene |
|---|---|---|
| Inicio | `index.html` | Cabecera, hero con el nombre, código de barras, lista de proyectos y sección «Sobre mí» (todo en una sola página) |
| Detalle de proyecto (×7) | `project-<nombre>.html` | Ficha del proyecto, capítulos con su peso, imágenes y enlace al siguiente proyecto |
| Contacto | `contact.html` | Formulario «hagamos el código 08» y la etiqueta del proyecto 08 |

Las 7 páginas de proyecto:

| Nº | Proyecto | Archivo | Disciplina |
|---|---|---|---|
| 01 | Jugadores no deseados | `project-jugadores-no-deseados.html` | Editorial · 2026 |
| 02 | App de delivery | `project-app-delivery.html` | UI · 2024 |
| 03 | Juegaterapia | `project-juegaterapia.html` | Campaña · 2023 |
| 04 | Sima | `project-sima.html` | Packaging · 2025 |
| 05 | Chocolate Consum | `project-chocolate.html` | Packaging · 2023 |
| 06 | Melones Bollo | `project-melones-bollo.html` | Branding · 2024 |
| 07 | No te despiertes | `project-no-te-despiertes.html` | Web 3D · 2026 |

## Navegación

```mermaid
flowchart TD
    index["index.html<br/>Hero · Código de barras"]
    lista["#projects<br/>Lista de proyectos"]
    about["#about<br/>Sobre mí"]
    contact["contact.html<br/>Código 08"]

    index --> lista
    index --> about

    subgraph detalle["Páginas de proyecto (Siguiente →)"]
        p1["01 · Jugadores no deseados"] --> p2["02 · App de delivery"]
        p2 --> p3["03 · Juegaterapia"]
        p3 --> p4["04 · Sima"]
        p4 --> p5["05 · Chocolate Consum"]
        p5 --> p6["06 · Melones Bollo"]
        p6 --> p7["07 · No te despiertes"]
        p7 --> p1
    end

    lista -->|clic en una fila| detalle
    detalle -->|← Índice| lista
    lista -->|¿El código 08? Hablemos| contact
    about -->|¿Hablamos? → código 08| contact
    index -->|grupo 08 del código| contact
    p7 -.->|Ver la web ↗| vercel(["no-te-despiertes.vercel.app"])
```

Además, en **todas las páginas**:

- La **cabecera** lleva a Proyectos (`index.html#projects`), Sobre mí (`index.html#about`) y Contacto (`contact.html`). En móvil, el menú se abre en una capa a pantalla completa (`#popup-menu`).
- El **footer** repite la navegación y enlaza a email, LinkedIn y GitHub. «Volver arriba ↑» sube a la cabecera (`#top`).

## Componentes creados

Todos siguen la metodología **BEM** (bloque, `__elemento`, `--modificador`).

| Componente | Clase | Dónde | Detalle |
|---|---|---|---|
| Botones | `.btn` | Todas | Variantes `--primary`, `--secondary`, `--link`, `--chip`, `--color`, `--selected`, `--current` y `--disabled`, con estados hover, active y disabled |
| Cabecera | `.header` | Todas | Logo con mini código de barras, navegación y botón «Hablemos» |
| Menú móvil | `.popup-menu` | Todas | Capa a pantalla completa; se abre y se cierra con JavaScript (`popup-menu--open`) |
| Intro | `.intro` | Inicio | Cabecera, hero y código de barras ocupan toda la pantalla (`min-height: 100svh`) |
| Hero | `.hero` | Inicio | Nombre en grande, frase y estado |
| Código de barras | `.code` | Inicio | Un grupo de barras por proyecto. Al pasar el ratón, el grupo se pinta y crece y los demás se apagan |
| Lista de proyectos | `.projects` / `.project` | Inicio | Filas con número, nombre, categoría y mini código. Al pasar el ratón aparece una vista previa con efecto «cortina» (la foto pasa de gris a color) |
| Sobre mí | `.about` / `.ticket` | Inicio | Polaroid con tres franjas que se colorean y se quedan marcadas al leerlas, y un ticket cuyas líneas (botones) despliegan su frase con un clic |
| Detalle de proyecto | `.detail` | Proyectos | Columna lateral fija (`position: sticky`) con el índice de capítulos y ficha en `<dl>` |
| Capítulo | `.chapter` / `.chapter-link` | Proyectos | Barra de peso que se rellena al pasar el ratón (`--chapter-weight`) e imágenes en 1, 2 o 3 columnas |
| Siguiente proyecto | `.next` | Proyectos | Tarjeta con el mismo efecto cortina que la lista |
| Formulario | `.form` | Contacto | Campos con línea inferior; chips (checkbox) y colores (radio) hechos con `:checked + label` |
| Etiqueta del proyecto 08 | `.code-tag` | Contacto | Se rellena mientras se escribe: datos, barras pintadas con el color elegido y estado |
| Footer | `.footer` | Todas | Llamada a contacto, cuatro columnas de información y código de cierre con los colores de los 7 proyectos |

### Organización del CSS (`css/index.css`)

1. **`:root`:** todos los colores, tamaños, radios y tipografías como custom properties. Cada proyecto tiene su color (`--color-01` … `--color-07`).
2. **Base:** reset y elementos generales.
3. **Textos:** clases reutilizables (`.display-xl`, `.title`, `.subtitle`, `.quote`, `.body`, `.label`…).
4. **Botones**, y después una sección por componente, en el mismo orden que la web.
5. **Responsive:** `@media (max-width: 1024px)` para tablet y `@media (max-width: 760px)` para móvil.

Las medidas están en `rem` (los `px` solo se usan en los `@media`). No hay ningún `!important` ni selectores con ID.

## JavaScript

Todo el JavaScript está en un solo archivo externo, `js/index.js`, enlazado en las 9 páginas con `defer`. No hay ningún `onclick` en el HTML: todos los eventos se añaden con `addEventListener`.

### Interacciones

| # | Interacción | Dónde aparece | Cómo funciona |
|---|---|---|---|
| 1 | **Hora en tiempo real** | Inicio (hero: «Valencia · 17:42:05 · Disponible…») | `new Date()` + `toLocaleTimeString` con la zona `Europe/Madrid`; se escribe con `textContent` y se repite cada segundo con `setInterval` |
| 2 | **Proyectos vistos** y botón **Reiniciar** | Se apunta en las 7 páginas de proyecto y se muestra en el inicio | Cada página de proyecto guarda su número en `localStorage` (como texto, con `JSON.stringify`). El inicio lee la lista (`JSON.parse`), escribe «Has visto X de 7» y el número grande, rellena la barra y pone en color las filas y barritas vistas con `classList.add`. «Reiniciar» (evento `click`) borra la lista y recarga la página |
| 3 | **Menú móvil** | Las 9 páginas, en pantallas de menos de 760 px | `click` en ☰ añade la clase `popup-menu--open`; la X o cualquier enlace del menú la quitan |
| 4 | **Filtros por año** | Inicio, lista de proyectos | `click` en un año: marca ese botón (`btn--selected`) y escribe el año en `data-year` de la lista (el contenedor); el CSS esconde las filas de otros años. «Todos» borra el `data-year` |
| 5 | **Acordeón del ticket** | Inicio, Sobre mí | Cada fila es un `<button>`; el `click` pone o quita `ticket__line--open` en su `<li>` con `classList.toggle` y se abre la explicación |
| 6 | **Franjas leídas** | Inicio, Sobre mí | Al pasar el ratón (`mouseenter`) o tocar (`click`) una franja de la foto o una sección del ticket, las dos partes con el mismo `data-section` se quedan marcadas en color y suben «Leído X / 3» y «X / 3 secciones» |
| 7 | **Etiqueta del código 08** | Contacto | Con cada cambio en el formulario (evento `input`) la etiqueta copia los datos, pinta tantas barras como campos rellenos (de 5), cambia el estado (Vacío, Rellenando, Listo) y usa el color elegido cambiando la variable `--tag-color` |

Capturas de cada interacción en [`docs/capturas/`](docs/capturas/): hora, proyectos vistos, filtro por año, menú móvil cerrado y abierto, acordeón del ticket, franjas leídas y etiqueta del código 08 (rellenándose y lista).

### Cómo se reparten el trabajo HTML, CSS y JS

- **HTML:** pone los «ganchos»: ids (`hero-time`, `seen-count`, `menu-open`, `contact-form`…) y atributos `data-` (`data-project`, `data-year`, `data-section`).
- **CSS:** decide cómo se ve cada estado con clases modificador (`project--seen`, `popup-menu--open`, `ticket__line--open`, `about__zone--read`, `code-tag__bar--on`) o con el `data-year` del contenedor.
- **JS:** solo escucha eventos, guarda datos y pone o quita esas clases. Todas las funciones que responden a eventos tienen nombre (`openMenu`, `filterYear`, `openLine`, `markRead`, `updateTag`…). No da estilos directamente, salvo el ancho de la barra del contador y la variable `--tag-color`.

### Flujo de las interacciones

```mermaid
flowchart TD
    carga([Se carga una página]) --> hora{¿Hay #hero-time?}
    hora -->|sí, inicio| reloj[Escribe la hora y la repite cada segundo]
    carga --> proyecto{¿Es una página de proyecto?}
    proyecto -->|sí| guardar[Añade su número a seenProjects en localStorage]
    carga --> inicio{¿Hay #seen-count?}
    inicio -->|sí, inicio| pintar[Lee la lista y pinta contador, barra, filas y barritas]
    pintar --> reiniciar[[clic en Reiniciar]] --> borrar[Borra la lista y recarga]

    menu[[clic en ☰]] --> abierto[Añade popup-menu--open]
    cerrar[[clic en X o en un enlace]] --> cerrado[Quita popup-menu--open]

    filtro[[clic en un año]] --> marcar[Marca ese botón]
    marcar --> filas[Escribe el año en data-year de la lista y el CSS oculta el resto]

    linea[[clic en una fila del ticket]] --> abrir[classList.toggle de ticket__line--open]

    franja[[ratón o toque en una franja o sección]] --> leida{¿Ya estaba leída?}
    leida -->|no| pintarfranja[Marca la franja y su sección y suma Leído X / 3]

    form[[se escribe en el formulario]] --> etiqueta[Copia los datos, cuenta campos y pinta barras]
```

### Bloques pendientes de la PEC 4 que ya funcionan

- **Contador de proyectos vistos** («00 /07», la barra, «Has visto X de 7», las barritas y «Reiniciar»): antes era solo maqueta.
- **Filtros por año** de la lista de proyectos: antes los botones no hacían nada.
- **Menú móvil:** antes se abría con un truco de CSS (`:target`); ahora es JavaScript.

### Añadido en la entrega final

- **Acordeón del ticket:** cada línea se abre con un clic o un toque (antes solo con el ratón encima, y en móvil no funcionaba).
- **Etiqueta del código 08** en contacto, rellenada mientras se escribe en el formulario.
- **Franjas leídas:** las franjas de la foto y las secciones del ticket se quedan marcadas al leerlas.
- Los datos viejos de `localStorage` (números de antes del cambio de clases) se descartan para que el script no se pare.

## Memoria

La memoria explicativa de la entrega final está en [`docs/memoria/memoria-portfolio-aitor.pdf`](docs/memoria/memoria-portfolio-aitor.pdf): finalidad, estructura, capturas, para qué sirve cada elemento, colores, tipografías, JavaScript, recursos, enlaces, problemas y soluciones, calidad y uso de IA.

## Entrega final: repaso con la rúbrica

Cambios hechos para la entrega final (rama `entrega-final`). La IA hizo el repaso de la rúbrica y estos cambios de HTML, CSS y JavaScript.

- **Clases sin números:** `project--01` → `project--sima`, `chapter--25` → `chapter--m` (peso del capítulo), `form__swatch--01` → `form__swatch--rosa`… El JS usa ahora `data-project="sima"`.
- **Sin `<br>`:** los saltos de línea son `<span class="line">` con `display: block`.
- **Enlaces y botones:** todos llevan `title`; los que abren pestaña nueva llevan `rel="noreferrer"`; los botones llevan `type`.
- **Formulario:** `action="mailto:…"` y `method="post"` (abre el correo con los datos, sin servidor).
- **Imágenes:** `alt` en todas, `loading="lazy"` en las que no se ven al entrar y `<source media="(max-width: 760px)">` con una versión más pequeña (1080 px) de las fotos grandes. La foto vertical del libro abierto ya no se estira a todo el ancho, para que no se pixele.
- **Optimización:** `preconnect` a Google Fonts y jsDelivr; las fuentes pasan del `@import` del CSS a un `<link>` en el HTML; márgenes y paddings en *shorthand*.
- **Accesibilidad:** `:active` en todo lo que se pulsa, contorno con `:focus-visible` para el teclado, contraste del botón «Entrar» del siguiente proyecto y filas del ticket de 24 px de alto mínimo.
- **Acordeón del ticket:** cada fila es ahora un `<button>` (lo que ejecuta JavaScript tiene que ser un botón).
- **Filtro por año en el contenedor:** el CSS esconde las filas según `data-year` de `.projects__list`, así el JS solo cambia el contenedor.
- **Sobre mí:** foto real en la polaroid (AVIF, WebP y JPG a 720 × 840) y el botón «CV» descarga mi CV en PDF (`media/cv/cv-aitor-pozo.pdf`).
- **Otros:** se quita el texto «[ Tu foto aquí ]» que quedaba encima de la foto; el contador «00 /07» ya no se parte en dos líneas en tablet.

**Lighthouse** (en local, móvil y escritorio): Rendimiento 98–100, Accesibilidad 100, SEO 100. Prácticas recomendadas 96 en local solo porque el entorno de pruebas bloquea la CDN de los iconos; en Vercel no pasa.

## Cambios respecto al diseño

| En el diseño | En la web | Por qué |
|---|---|---|
| Proyectos y Sobre mí eran páginas separadas | Son secciones de `index.html` y el menú baja hasta ellas | Navegación más rápida: casi todo en una página |
| La home terminaba con tres enlaces (Proyectos →, Sobre mí →, Contacto →) | Se quitan; las secciones vienen justo debajo | Ya no hacen falta al estar todo en una página |
| 12 proyectos de ejemplo y «código 13» | 7 proyectos reales y «código 08» | Se quitaron los proyectos vacíos; el siguiente proyecto, el que haríamos juntos, es el 08 |
| «Nombre Apellido» y datos de ejemplo | Nombre, datos, textos e imágenes reales | Contenido definitivo |
| La línea del escáner seguía al ratón (JavaScript) | Efecto «cortina» con CSS al pasar el ratón | Maquetación solo con HTML y CSS |
| Contadores, filtros por año y «Has visto X de 12» | Funcionan con JavaScript, con 7 proyectos | Ver la sección JavaScript |
| Las franjas de la foto y las secciones del ticket se quedaban marcadas al leerlas | Igual que en el diseño, con JavaScript; las líneas del ticket además se abren con un clic | Ver la sección JavaScript |
| El formulario generaba el código de barras mientras escribías | Igual que en el diseño: la etiqueta se rellena con JavaScript | El formulario se envía por correo (`mailto:`), sin servidor |
| Detalle: el índice seguía el scroll y había un selector de proyectos de ejemplo | Índice con enlaces a cada capítulo; sin selector | Cada proyecto tiene ya su propia página |
| Detalle: capítulos fijos (Reto, Proceso, Solución, Resultado) | Capítulos según el tipo de proyecto | Cada disciplina se cuenta mejor con sus propios pasos |
| Sin footer | Footer en todas las páginas | Datos de contacto y navegación al final de cada página |
| Solo escritorio y móvil | Se añade un punto de corte de tablet (1024 px) | Entre 760 y 1024 px no cabían dos columnas |

## Uso de IA

He hecho este portfolio con ayuda de **Claude**, la IA de Anthropic. Así es como la he usado:

**Lo que hizo la IA**
- Escribió la mayor parte del código HTML y CSS a partir de mis indicaciones. Por eso muchos commits llevan «Co-Authored-By: Claude» y algunos suben páginas enteras de golpe: la IA trabajaba en una copia del proyecto y subía el resultado al repositorio.
- Propuso las técnicas más complejas del CSS. Están marcadas con un comentario `[IA]` en `css/index.css`, con una explicación de cada una (efecto cortina, `position: sticky`, `:checked + label`, `:target`…).
- Hizo casi todo el responsive: los puntos de corte de tablet y móvil y qué cambia en cada uno.
- En la entrega final escribió el JavaScript del acordeón del ticket, las franjas leídas y la etiqueta del código 08 (marcados con `[IA]` en `js/index.js`), y revisó mis bloques de la PEC 05: funciones con nombre, filtro en el contenedor y el arreglo de los datos viejos de `localStorage`.
- Redactó los textos de los proyectos a partir de lo que yo le conté de cada uno.
- El diseño de referencia (PEC 3) lo hicimos con Claude en un lienzo de diseño, como permitía esa entrega.

**Lo que decidí e hice yo**
- Las variables de `:root` (nombres y valores) y las normas del código: escrito como mi proyecto Neuron, metodología BEM, clases en inglés y comentarios en español, y `<picture>` con AVIF y WebP.
- Las decisiones de estructura y contenido: casi todo en una sola página, una página por proyecto, quitar los proyectos vacíos y pasar del «código 13» al «código 08», el footer, mis datos y las fotos de mis proyectos.
- Revisar el resultado y señalar fallos para corregirlos (flechas de texto en lugar de iconos, el botón «Hablemos» del menú móvil, tamaños que no encajaban con el diseño…).
- Cambios a mano en el código: la caja `.intro`, mis datos en el ticket de Sobre mí y el enlace «Hablemos» del menú.
- El JavaScript de la PEC 05 (`js/index.js`: hora, proyectos vistos, menú móvil y filtro por año): la IA me preparó los ganchos de HTML y CSS. Para cada interacción me dio pautas paso a paso con la documentación de MDN y después su solución, que comparé con lo mío.

**Cómo la he usado para aprender**
En cada parte le pedí que me explicara cómo funcionaba y por qué. Cuando algo me parecía demasiado avanzado, le pedí una forma más sencilla de hacerlo, que pudiera entender y explicar.

## Estructura de carpetas

```
├── index.html
├── contact.html
├── project-*.html          (7 páginas de proyecto)
├── css/
│   └── index.css
├── js/
│   └── index.js            (todo el JavaScript)
├── media/
│   ├── favicon.svg, favicon.png, apple-touch-icon.png
│   ├── og-image.jpg        (imagen para compartir)
│   ├── logo-code.svg
│   ├── about/              (foto de Sobre mí)
│   ├── cv/                 (CV en PDF)
│   └── projects/           (portada de cada proyecto y una carpeta con su galería)
└── docs/
    ├── diseno/             (capturas del diseño de referencia)
    ├── capturas/           (capturas de las interacciones de JavaScript)
    └── memoria/            (memoria de la entrega final en PDF)
```

Las imágenes de foto usan `<picture>` con versiones **AVIF**, **WebP** y **JPG** de respaldo. Los SVG van con `<img>`.

Los iconos (menú, cerrar, flechas, infinito…) son de **[Remix Icon](https://remixicon.com/)** 4.9.1, cargado desde jsDelivr: `<i class="ri-arrow-right-line" aria-hidden="true"></i>`. Los que solo decoran llevan `aria-hidden="true"`.

## SEO

Cada página tiene un `title` y una `description` propios, favicon y etiquetas **Open Graph** y Twitter para que el enlace se vea bien al compartirlo. Hay un solo `h1` por página.
