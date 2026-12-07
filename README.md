# Invitaciones Digitales

Todas las invitaciones en un solo sitio: cada carpeta de `invitaciones/` se publica en
`https://invitaciondigital.github.io/<carpeta>/`. La raíz es la landing de venta (`src/landing/Landing.jsx`).

## Modelos y demos

| Modelo | `"modelo"` | Boda | XV | Otro evento |
|---|---|---|---|---|
| Clásico: tarjetas con detalles dorados y GIFs (diseño de NeriYFran) | `clasico` | [/boda-clasica/](https://invitaciondigital.github.io/boda-clasica/) | [/xv-clasico/](https://invitaciondigital.github.io/xv-clasico/) | [/evento-clasico/](https://invitaciondigital.github.io/evento-clasico/) |
| Moderno: foto a pantalla completa, itinerario y collage | `moderno` | [/boda-moderna/](https://invitaciondigital.github.io/boda-moderna/) | [/xv-moderno/](https://invitaciondigital.github.io/xv-moderno/) | [/evento-moderno/](https://invitaciondigital.github.io/evento-moderno/) |
| Sobre: se abre con sello de cera, estilo papelería | `sobre` | [/boda-sobre/](https://invitaciondigital.github.io/boda-sobre/) | [/xv-sobre/](https://invitaciondigital.github.io/xv-sobre/) | [/evento-sobre/](https://invitaciondigital.github.io/evento-sobre/) |

Las demos tienen datos inventados y fotos genéricas sin caras (anillos, flores, salones,
decoración), libres de [Unsplash](https://unsplash.com/license).
En el modelo Sobre, `/<slug>/#abierto` muestra la invitación sin el sobre.

La landing muestra las demos dentro de celulares, por categoría. Casamientos y 15 tienen demos
propias; el resto de las categorías (cumpleaños, bautismos, etc., en `CATEGORIAS` de
`Landing.jsx`) usa las demos de evento con otro título: en las invitaciones con `"demo": true`,
`?titulo=...&sub=...` en el link cambia el título y el subtítulo. Los precios se cargan en `PRECIOS`, al
principio de `src/landing/Landing.jsx` (vacío = la sección no aparece). El número de WhatsApp
por defecto está en `src/comun/contacto.js` (cada invitación puede traer el suyo en `vendedor`).

## Cómo hacer una invitación nueva

Los datos se le piden al cliente con los mensajes de [herramientas/mensajes-clientes.md](herramientas/mensajes-clientes.md).

1. Crear `invitaciones/<nombre>/` (minúsculas, números y guiones; es lo que va en el link, p. ej. `sofiymartin`).
2. Poner ahí las fotos, la música y el `invitacion.json` (copiar el de la demo del modelo elegido y editarlo).
3. Probar: `npm run dev` y abrir `http://localhost:5173/<nombre>/`. Si falta algo, la página dice qué.
4. Hacer push a `main`: la Action arma el sitio y lo publica en un par de minutos.

Los formularios de confirmación y canciones (Google Forms + planilla) se crean con
`npm run formularios -- <nombre> [mail-del-cliente]`, que completa los links en el JSON.
Ver [herramientas/formularios/LEEME.md](herramientas/formularios/LEEME.md) para instalarlo.

Las fotos se comprimen solas en el build (máx. 1600 px de ancho), se pueden subir tal cual vienen.

## Vendedores

Cada vendedor tiene su link: `https://invitaciondigital.github.io/v/<número>/` (p. ej. `/v/1130954373/`).
Es la misma landing, pero todos los botones de WhatsApp van a su número. El navegador lo recuerda:
si la visita abre una demo o vuelve más tarde a la landing, el contacto sigue siendo ese vendedor.
Las invitaciones de clientes no cambian: usan el `vendedor` de su propio JSON.

Para dar de alta un vendedor, sumar su número (solo dígitos, con código de área y sin 0 ni 15)
y su nombre a `vendedores.json` (`"1130954373": "Alen"`) y hacer push. El nombre es solo para
llevar registro: no aparece en el sitio. Un `/v/<número>/` que no está en la lista redirige al link
principal (`/v/1130954373/`, el número por defecto de `src/comun/contacto.js`).

## Comandos

```bash
npm install
npm run dev      # servidor local con recarga
npm run build    # arma dist/ y genera las imágenes para WhatsApp (og.jpg)
npm run preview  # sirve dist/ para revisarlo
```

## invitacion.json

Los nombres de archivo son relativos a la carpeta de la invitación. Las secciones marcadas
como opcionales no aparecen si no están en el JSON.

| Campo | Obligatorio | Ejemplo / descripción |
|---|---|---|
| `modelo` | no | `"clasico"` (por defecto), `"moderno"` o `"sobre"` |
| `tipo` | sí | `"boda"`, `"xv"`, `"cumple"` o `"evento"` (cualquier otra celebración). Cambia los textos de la portada y las secciones |
| `nombres` | sí | `["Sofi", "Martín"]` para boda; `["Cata"]` para xv/cumple; para evento, el título: `["Fiesta de Egresados"]` |
| `vendedor` | no | WhatsApp de quien vendió la invitación, para el pie "¿Querés la tuya?". Se escribe como sea (`"11 3095 4373"`). Si falta, va el número por defecto de `src/comun/contacto.js` |
| `fecha` | sí | `"2027-03-20T19:00:00-03:00"`. Se usa en la portada y la cuenta regresiva |
| `colores.primario` | sí | Color principal (textos, botones, franjas) |
| `colores.oscuro` / `claro` / `detalle` / `pie` | no | Si faltan se derivan del primario. `detalle` = esquinas de las tarjetas y nombres en boda |
| `iconos` | no | Solo Clásico: `"dorado"` (por defecto) o `"base"`, set de GIFs de `public/comun/iconos/` |
| `portada.tipo` | sí | `"diseno"` (imagen vertical tipo Pinterest) o `"foto"` (foto del cliente) |
| `portada.fondo` / `portada.foto` | sí | El archivo según el tipo. Ideal vertical 9:16 (p. ej. 1080x1920). Moderno y Sobre lucen mejor con `"foto"` |
| `portada.encabezado` | no | Boda: texto en arco, por defecto `"¡Nos casamos!"` |
| `portada.subtitulo` / `portada.numero` | no | XV/cumple/evento: `"Mis 15 años"` y `"XV"` por defecto en XV; para un cumple, p. ej. `"Mis 30"` y `"30"`; en evento, `"Te invitamos a"` |
| `portada.marco` | no | `true` dibuja el rectángulo dorado de NeriYFran |
| `portada.colorTexto` / `colorFecha` | no | Para ajustar contraste sobre el fondo |
| `musica` | no | `"cancion.mp3"`. Clásico pregunta "¿Ingresar con música?"; Moderno muestra un botón flotante; Sobre la arranca al abrir el sobre |
| `frase` | no | `{ "texto": "...", "aclaracion": "texto chico opcional" }` |
| `marcoContador` | no | Clásico: imagen alrededor de la cuenta regresiva (por defecto, el hexágono con hojas) |
| `ceremonia` | no | `{ "lugar", "direccion", "hora": "19:00", "mapa": "link de Google Maps" }` |
| `fiesta` | sí | `{ "lugar", "direccion", "desde", "hasta", "mapa" }` (`desde`/`hasta` o `hora`) |
| `fotos` | no | `["foto1.jpg", ...]`. Clásico: la 1.ª después de la fiesta, la 2.ª después del dress code, el resto antes del regalo. Moderno: collage. Sobre: polaroids |
| `galeria` | no | Clásico: carrusel "¡Que sea inolvidable!". En los otros modelos se suman a `fotos` |
| `dressCode` | no | `{ "estilo": "Elegante", "nota": "Evitar el color verde" }` |
| `canciones` | no | Link al formulario de canciones |
| `confirmacion` | no | `{ "link": "...", "hasta": "1 de marzo", "texto": "opcional" }` |
| `regalo` | no | `{ "datos": [["Alias", "..."], ["CBU", "..."]], "nota": "...", "texto": "opcional" }` |
| `compartir` | no | `{ "titulo", "descripcion", "imagen" }` para la vista previa de WhatsApp. Sin `imagen` se usa una captura de la portada |
| `icono` | no | Ícono de la pestaña (por defecto anillos para boda, otro para xv/cumple) |

## Cómo está armado

- `src/modelos/<modelo>/`: cada modelo es un layout que recibe el JSON. `main.jsx` los registra
  (y `plugin/invitaciones.js` valida el nombre).
- `src/comun/`: piezas compartidas (música, cuenta regresiva, textos por defecto, íconos, tarjeta para compartir).
- `src/landing/`: la landing de venta.
- `plugin/invitaciones.js`: valida cada JSON y arma `/<slug>/index.html` con sus meta tags (en `dev` y en el build).
- `scripts/og.mjs`: después del build, saca con Chrome las imágenes para compartir: `/<slug>/#og` → `og.jpg`
  y la portada de la landing → `og-landing.jpg`.
- `public/comun/`: íconos, marcos e imágenes compartidas por todas las invitaciones (se publican una sola vez).
