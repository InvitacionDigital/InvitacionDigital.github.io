// Capturas con Chrome headless, después de "vite build":
//  - dist/<slug>/og.jpg: la portada real (vista /<slug>/#og), así la vista previa de WhatsApp
//    muestra los nombres y la fecha con la tipografía de la invitación. Si no hay Chrome, quedan
//    las og.jpg que generó el plugin. Las que tienen "compartir.imagen" en el JSON no se capturan.
//  - dist/og-landing.jpg: la portada de la landing.
//  - dist/capturas/*.jpg: cada demo de cada categoría como se ve en un celular. La landing las
//    muestra como imágenes fijas y de fondo mientras cargan las demos navegables.

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile, execFileSync } from 'node:child_process'
import { promisify } from 'node:util'
import { preview } from 'vite'
import sharp from 'sharp'
import { listarSlugs } from '../plugin/invitaciones.js'
import { CATEGORIAS, MODELOS, urlDemo, capturaDemo } from '../src/landing/categorias.js'

function buscarChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  for (const nombre of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try {
      return execFileSync('which', [nombre], { encoding: 'utf8' }).trim()
    } catch {
      // probar el siguiente
    }
  }
  return null
}

const chrome = buscarChrome()
if (!chrome) {
  console.warn('og: no se encontró Chrome; se mantienen las imágenes generadas sin captura.')
  process.exit(0)
}

const servidor = await preview({ preview: { port: 4321 }, logLevel: 'silent' })
const base = servidor.resolvedUrls.local[0]
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'))

let corrida = 0

// ancho x alto es la ventana en px CSS; con escala 2 la captura sale al doble (pantalla retina).
async function capturar(url, destino, { ancho = 1200, alto = 630, escala = 1, salida = [1200, 630], calidad = 85 } = {}) {
  const n = corrida++
  const captura = path.join(tmp, `captura-${n}.png`)
  // Asíncrono: el servidor de preview corre en este mismo proceso y tiene que poder responder.
  await promisify(execFile)(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox',
    `--user-data-dir=${path.join(tmp, `perfil-${n}`)}`,
    `--window-size=${ancho},${alto}`, `--force-device-scale-factor=${escala}`, '--virtual-time-budget=8000',
    `--screenshot=${captura}`, url,
  ], { timeout: 60000 })
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  await sharp(captura).resize(...salida, { position: 'top' }).jpeg({ quality: calidad, mozjpeg: true }).toFile(destino)
}

// Corre las tareas de a "cuantas" a la vez.
async function enParalelo(tareas, cuantas = 4) {
  const pendientes = [...tareas]
  await Promise.all(Array.from({ length: cuantas }, async () => {
    while (pendientes.length) await pendientes.shift()()
  }))
}

async function intentar(nombre, fn) {
  try {
    await fn()
    console.log(`  ✓ ${nombre}`)
  } catch (e) {
    console.warn(`  ! ${nombre}: falló la captura (${e.message.split('\n')[0]})`)
  }
}

const tareas = []
for (const slug of listarSlugs()) {
  const cfg = JSON.parse(fs.readFileSync(path.join('invitaciones', slug, 'invitacion.json'), 'utf8'))
  if (cfg.compartir?.imagen) continue
  tareas.push(() => intentar(`og.jpg /${slug}/`, () => capturar(`${base}${slug}/#og`, path.join('dist', slug, 'og.jpg'))))
}
for (const categoria of CATEGORIAS) {
  for (const modelo of MODELOS) {
    const destino = path.join('dist', capturaDemo(categoria, modelo.id))
    const url = `${base}${urlDemo(categoria, modelo.id).slice(1)}`
    tareas.push(() => intentar(destino.slice(5), () => capturar(url, destino, { ancho: 375, alto: 812, escala: 2, salida: [600, 1300], calidad: 78 })))
  }
}

try {
  await enParalelo(tareas)
  // Al final, porque la portada de la landing usa las capturas de las demos.
  await intentar('og-landing.jpg', () => capturar(`${base}#og`, path.join('dist', 'og-landing.jpg')))
} finally {
  servidor.httpServer.close()
  fs.rmSync(tmp, { recursive: true, force: true })
}
