# Invitaciones Digitales

Todas las invitaciones en un solo sitio: cada carpeta de `invitaciones/` se publica en
`https://invitaciondigital.github.io/<carpeta>/`. La raíz (`index.html`) es la landing.

## Cómo hacer una invitación nueva

1. Crear `invitaciones/<nombre>/` (minúsculas, números y guiones; es lo que va en el link, p. ej. `sofiymartin`).
2. Poner ahí las fotos, la música y el `invitacion.json` (copiar uno de `demo-boda` o `demo-xv` y editarlo).
3. Probar: `npm run dev` y abrir `http://localhost:5173/<nombre>/`. Si falta algo, la página dice qué.
4. Hacer push a `main`: la Action arma el sitio y lo publica en un par de minutos.

Las fotos se comprimen solas en el build (máx. 1600 px de ancho), se pueden subir tal cual vienen.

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
| `modelo` | no | `"clasico"` (por ahora el único; es el diseño de NeriYFran) |
| `tipo` | sí | `"boda"`, `"xv"` o `"cumple"`. Cambia los textos de la portada y las secciones |
| `nombres` | sí | `["Sofi", "Martín"]` para boda; `["Cata"]` para xv/cumple |
| `fecha` | sí | `"2027-03-20T19:00:00-03:00"`. Se usa en la portada y la cuenta regresiva |
| `colores.primario` | sí | Color principal (textos, botones, franjas) |
| `colores.oscuro` / `claro` / `detalle` / `pie` | no | Si faltan se derivan del primario. `detalle` = esquinas de las tarjetas y nombres en boda |
| `iconos` | no | `"dorado"` (por defecto) o `"base"`: set de GIFs de `public/comun/iconos/` |
| `portada.tipo` | sí | `"diseno"` (imagen vertical tipo Pinterest) o `"foto"` (foto del cliente) |
| `portada.fondo` / `portada.foto` | sí | El archivo según el tipo. Ideal 9:16 (p. ej. 1080x1920) |
| `portada.encabezado` | no | Boda: texto en arco, por defecto `"¡Nos casamos!"` |
| `portada.subtitulo` / `portada.numero` | no | XV/cumple: `"Mis 15 años"` y `"XV"` por defecto; para un cumple, p. ej. `"Mis 30"` y `"30"` |
| `portada.marco` | no | `true` dibuja el rectángulo dorado de NeriYFran |
| `portada.colorTexto` / `colorFecha` | no | Para ajustar contraste sobre el fondo |
| `musica` | no | `"cancion.mp3"`. Si está, aparece el cartel "¿Ingresar con música?" |
| `frase` | no | `{ "texto": "...", "aclaracion": "texto chico opcional" }` |
| `marcoContador` | no | Imagen alrededor de la cuenta regresiva (por defecto, el hexágono con hojas) |
| `ceremonia` | no | `{ "lugar", "direccion", "hora": "19:00", "mapa": "link de Google Maps" }` |
| `fiesta` | sí | `{ "lugar", "direccion", "desde", "hasta", "mapa" }` (`desde`/`hasta` o `hora`) |
| `fotos` | no | `["foto1.jpg", "foto2.jpg", ...]`: la 1.ª después de la fiesta, la 2.ª después del dress code, el resto antes del regalo |
| `galeria` | no | Fotos del carrusel "¡Que sea inolvidable!" |
| `dressCode` | no | `{ "estilo": "Elegante", "nota": "Evitar el color verde" }` |
| `canciones` | no | Link al formulario de canciones |
| `confirmacion` | no | `{ "link": "...", "hasta": "1 de marzo", "texto": "opcional" }` |
| `regalo` | no | `{ "datos": [["Alias", "..."], ["CBU", "..."]], "nota": "...", "texto": "opcional" }` |
| `compartir` | no | `{ "titulo", "descripcion", "imagen" }` para la vista previa de WhatsApp. Sin `imagen` se usa una captura de la portada |
| `icono` | no | Ícono de la pestaña (por defecto anillos para boda, otro para xv/cumple) |

## Cómo está armado

- `src/modelos/<modelo>/`: cada modelo es un layout que recibe el JSON. `main.jsx` los registra.
- `src/comun/`: piezas compartidas (música, cuenta regresiva, carrusel, tarjeta para compartir).
- `plugin/invitaciones.js`: valida cada JSON y arma `/<slug>/index.html` con sus meta tags (en `dev` y en el build).
- `scripts/og.mjs`: después del build, saca con Chrome una captura de la portada (`/<slug>/#og`) para `og.jpg`.
- `public/comun/`: íconos, marcos e imágenes compartidas por todas las invitaciones (se publican una sola vez).
