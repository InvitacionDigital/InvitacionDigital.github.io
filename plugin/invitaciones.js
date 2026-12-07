// Plugin de Vite que convierte cada carpeta de invitaciones/<slug>/ en una página
// publicada en /<slug>/.
//
// - En desarrollo (npm run dev) sirve /<slug>/ armando el HTML al vuelo.
// - En el build (npm run build) escribe dist/<slug>/index.html, copia las fotos
//   (comprimidas) y genera og.jpg, la imagen que muestra WhatsApp al compartir el link.
//
// Todas las invitaciones comparten el mismo JavaScript (dist/assets/) y los mismos
// íconos (dist/comun/); cada carpeta solo suma sus propias fotos y su música.

import fs from 'node:fs'
import path from 'node:path'

const RAIZ = process.cwd()
const DIR = path.join(RAIZ, 'invitaciones')
const SITIO = (process.env.SITE_URL || 'https://invitaciondigital.github.io').replace(/\/$/, '')
const SLUG_VALIDO = /^[a-z0-9-]+$/
const ANCHO_MAX_FOTO = 1600

const TIPOS = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.gif': 'image/gif', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4',
}

// vendedores.json: { "<número>": "<nombre>" }. El nombre es solo para llevar registro: no se
// publica en ningún lado (a la página llegan solo los números, vía __VENDEDORES__).
function leerVendedores() {
  const vendedores = Object.keys(JSON.parse(fs.readFileSync(path.join(RAIZ, 'vendedores.json'), 'utf8')))
  for (const numero of vendedores) {
    if (!/^\d{8,15}$/.test(numero)) throw new Error(`vendedores.json: "${numero}" no es un número válido (solo dígitos, p. ej. "1130954373")`)
  }
  return vendedores
}

export function listarSlugs() {
  if (!fs.existsSync(DIR)) return []
  return fs.readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(DIR, d.name, 'invitacion.json')))
    .map((d) => d.name)
}

function leer(slug) {
  const archivo = path.join(DIR, slug, 'invitacion.json')
  try {
    return JSON.parse(fs.readFileSync(archivo, 'utf8'))
  } catch (e) {
    throw new Error(`[${slug}] invitacion.json no es un JSON válido: ${e.message}`)
  }
}

// Archivos de la carpeta de la invitación que el JSON referencia.
function archivosReferenciados(cfg) {
  return [
    cfg.portada?.fondo, cfg.portada?.foto, cfg.musica, cfg.marcoContador,
    cfg.compartir?.imagen, cfg.icono,
    ...(cfg.fotos || []), ...(cfg.galeria || []),
  ].filter(Boolean)
}

// Devuelve la lista de errores; vacía si la invitación está bien.
export function validar(slug, cfg) {
  const errores = []
  const falta = (campo) => errores.push(`falta "${campo}"`)
  if (!SLUG_VALIDO.test(slug)) errores.push('el nombre de la carpeta solo puede tener minúsculas, números y guiones')
  if (cfg.modelo && !['clasico', 'moderno', 'sobre'].includes(cfg.modelo)) errores.push('"modelo" debe ser "clasico", "moderno" o "sobre"')
  if (!['boda', 'xv', 'cumple', 'evento'].includes(cfg.tipo)) errores.push('"tipo" debe ser "boda", "xv", "cumple" o "evento"')
  if (!Array.isArray(cfg.nombres) || cfg.nombres.length === 0) falta('nombres')
  if (cfg.tipo === 'boda' && cfg.nombres?.length !== 2) errores.push('una boda lleva dos "nombres"')
  if (!cfg.fecha || Number.isNaN(Date.parse(cfg.fecha))) errores.push('"fecha" debe tener el formato 2026-02-21T20:00:00-03:00')
  if (!cfg.colores?.primario) falta('colores.primario')
  if (!['diseno', 'foto'].includes(cfg.portada?.tipo)) errores.push('"portada.tipo" debe ser "diseno" o "foto"')
  if (cfg.portada?.tipo === 'diseno' && !cfg.portada.fondo) falta('portada.fondo')
  if (cfg.portada?.tipo === 'foto' && !cfg.portada.foto) falta('portada.foto')
  if (!cfg.fiesta) falta('fiesta')
  for (const archivo of archivosReferenciados(cfg)) {
    if (!fs.existsSync(path.join(DIR, slug, archivo))) errores.push(`no existe el archivo "${archivo}"`)
  }
  return errores
}

function leerValidada(slug) {
  const cfg = leer(slug)
  const errores = validar(slug, cfg)
  if (errores.length) throw new Error(`Invitación "${slug}" con errores:\n  - ${errores.join('\n  - ')}`)
  return cfg
}

function escapar(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function tituloPorDefecto(cfg) {
  const [a, b] = cfg.nombres
  if (cfg.tipo === 'boda') return `Estás invitado/a a la boda de ${a} y ${b} 🥳🎉`
  if (cfg.tipo === 'xv') return `Estás invitado/a a los 15 de ${a} 🥳🎉`
  if (cfg.tipo === 'evento') return `Estás invitado/a: ${a} 🥳🎉`
  return `Estás invitado/a al cumple de ${a} 🥳🎉`
}

function pestaniaPorDefecto(cfg) {
  const [a, b] = cfg.nombres
  if (cfg.tipo === 'boda') return `Boda de ${a} y ${b}`
  if (cfg.tipo === 'xv') return `Mis 15 - ${a}`
  if (cfg.tipo === 'evento') return a
  return `Cumple de ${a}`
}

function armarHtml(plantilla, slug, cfg) {
  const c = cfg.compartir || {}
  const url = `${SITIO}/${slug}/`
  const titulo = c.titulo || tituloPorDefecto(cfg)
  const descripcion = c.descripcion || 'Entrá para ver la invitación y confirmar asistencia'
  const icono = cfg.icono || `/comun/utils/favicon-${cfg.tipo === 'boda' ? 'boda' : 'xv'}.png`
  const meta = `<title>${escapar(pestaniaPorDefecto(cfg))}</title>
    <link rel="icon" type="image/png" href="${escapar(icono)}" />
    <meta name="description" content="${escapar(descripcion)}">
    <meta name="theme-color" content="${escapar(cfg.colores.primario)}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Invitaciones Digitales">
    <meta property="og:title" content="${escapar(titulo)}">
    <meta property="og:description" content="${escapar(descripcion)}">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${url}og.jpg">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">`
  // \u003c evita que un "</script>" dentro de algún texto cierre la etiqueta.
  const datos = `<script type="application/json" id="config">${JSON.stringify(cfg).replace(/</g, '\\u003c')}</script>`
  return plantilla.replace('<!--META-->', meta).replace('<!--CONFIG-->', datos)
}

// Imagen para la vista previa de WhatsApp/redes, 1200x630.
// - Si hay compartir.imagen o la portada es una foto: se recorta esa imagen.
// - Si la portada es un diseño vertical: el diseño entero centrado sobre una versión
//   desenfocada de sí mismo, para que no quede cortado.
async function generarOg(slug, cfg, destino) {
  const sharp = (await import('sharp')).default
  const origen = cfg.compartir?.imagen || cfg.portada.foto || cfg.portada.fondo
  const ruta = path.join(DIR, slug, origen)
  const recortar = cfg.compartir?.imagen || cfg.portada.tipo === 'foto'
  if (recortar) {
    await sharp(ruta).resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention })
      .jpeg({ quality: 85 }).toFile(destino)
    return
  }
  const fondo = await sharp(ruta).resize(1200, 630, { fit: 'cover' }).blur(25).modulate({ brightness: 0.9 }).toBuffer()
  const centro = await sharp(ruta).resize({ height: 630 }).toBuffer()
  await sharp(fondo).composite([{ input: centro, gravity: 'center' }]).jpeg({ quality: 85 }).toFile(destino)
}

// Copia los archivos de la invitación a dist/<slug>/, achicando las fotos grandes.
async function copiarArchivos(slug, destinoDir) {
  const sharp = (await import('sharp')).default
  const origenDir = path.join(DIR, slug)
  for (const nombre of fs.readdirSync(origenDir)) {
    if (nombre === 'invitacion.json' || nombre.startsWith('.')) continue
    const origen = path.join(origenDir, nombre)
    const destino = path.join(destinoDir, nombre)
    if (!fs.statSync(origen).isFile()) continue
    const ext = path.extname(nombre).toLowerCase()
    if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
      const img = sharp(origen).rotate().resize({ width: ANCHO_MAX_FOTO, withoutEnlargement: true })
      if (ext === '.png') await img.png({ compressionLevel: 9 }).toFile(destino)
      else if (ext === '.webp') await img.webp({ quality: 82 }).toFile(destino)
      else await img.jpeg({ quality: 82, mozjpeg: true }).toFile(destino)
    } else {
      fs.copyFileSync(origen, destino)
    }
  }
}

export default function invitaciones() {
  let salida = 'dist'
  return {
    name: 'invitaciones',
    config() {
      return { define: { __VENDEDORES__: JSON.stringify(leerVendedores()) } }
    },

    configResolved(config) {
      salida = path.resolve(config.root, config.build.outDir)
    },

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const ruta = decodeURIComponent((req.url || '').split('?')[0])
        const m = ruta.match(/^\/([a-z0-9-]+)(\/.*)?$/)
        if (!m || !listarSlugs().includes(m[1])) return next()
        const [, slug, resto = ''] = m
        if (resto === '') {
          res.statusCode = 301
          res.setHeader('Location', `/${slug}/`)
          return res.end()
        }
        try {
          if (resto === '/' || resto === '/index.html') {
            const plantilla = fs.readFileSync(path.join(RAIZ, 'invitacion.html'), 'utf8')
            const html = await server.transformIndexHtml('/invitacion.html', armarHtml(plantilla, slug, leerValidada(slug)))
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            return res.end(html)
          }
          const base = path.join(DIR, slug)
          const archivo = path.join(base, resto)
          if (archivo.startsWith(base + path.sep) && fs.existsSync(archivo) && fs.statSync(archivo).isFile()) {
            res.setHeader('Content-Type', TIPOS[path.extname(archivo).toLowerCase()] || 'application/octet-stream')
            return fs.createReadStream(archivo).pipe(res)
          }
        } catch (e) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          return res.end(e.message)
        }
        next()
      })
    },

    async writeBundle() {
      const plantillaPath = path.join(salida, 'invitacion.html')
      const plantilla = fs.readFileSync(plantillaPath, 'utf8')
      const slugs = listarSlugs()
      // Primero validar todas, así un error no deja el sitio a medio armar.
      const configs = Object.fromEntries(slugs.map((s) => [s, leerValidada(s)]))
      for (const slug of slugs) {
        const destinoDir = path.join(salida, slug)
        fs.mkdirSync(destinoDir, { recursive: true })
        await copiarArchivos(slug, destinoDir)
        await generarOg(slug, configs[slug], path.join(destinoDir, 'og.jpg'))
        fs.writeFileSync(path.join(destinoDir, 'index.html'), armarHtml(plantilla, slug, configs[slug]))
        console.log(`  ✓ /${slug}/`)
      }
      fs.rmSync(plantillaPath)

      // Landing de cada vendedor (/v/<número>/) y 404.html con la landing: un /v/<número>/ que no
      // está en vendedores.json cae en el 404 y la landing lo redirige al link principal.
      const landing = fs.readFileSync(path.join(salida, 'index.html'), 'utf8')
      fs.writeFileSync(path.join(salida, '404.html'), landing)
      for (const numero of leerVendedores()) {
        const dir = path.join(salida, 'v', numero)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), landing.replace(/(property="og:url" content=")[^"]*/, `$1${SITIO}/v/${numero}/`))
        console.log(`  ✓ /v/${numero}/`)
      }
    },
  }
}
