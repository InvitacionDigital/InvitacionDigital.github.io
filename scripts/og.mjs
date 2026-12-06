// Reemplaza dist/<slug>/og.jpg por una captura de la portada real (vista /<slug>/#og),
// así la vista previa de WhatsApp muestra los nombres y la fecha con la tipografía de la invitación.
// Se corre después de "vite build". Si no hay Chrome, quedan las og.jpg que generó el plugin.
// Las invitaciones con "compartir.imagen" en el JSON usan esa imagen y no se capturan.

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile, execFileSync } from 'node:child_process'
import { promisify } from 'node:util'
import { preview } from 'vite'
import sharp from 'sharp'
import { listarSlugs } from '../plugin/invitaciones.js'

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

async function capturar(url, destino) {
  const captura = path.join(tmp, 'captura.png')
  // Asíncrono: el servidor de preview corre en este mismo proceso y tiene que poder responder.
  await promisify(execFile)(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox',
    `--user-data-dir=${path.join(tmp, 'perfil')}`,
    '--window-size=1200,630', '--virtual-time-budget=8000',
    `--screenshot=${captura}`, url,
  ], { timeout: 60000 })
  await sharp(captura).resize(1200, 630).jpeg({ quality: 85 }).toFile(destino)
}

try {
  for (const slug of listarSlugs()) {
    const cfg = JSON.parse(fs.readFileSync(path.join('invitaciones', slug, 'invitacion.json'), 'utf8'))
    if (cfg.compartir?.imagen) continue
    try {
      await capturar(`${base}${slug}/#og`, path.join('dist', slug, 'og.jpg'))
    } catch (e) {
      console.warn(`  ! og.jpg /${slug}/: falló la captura (${e.message.split('\n')[0]}); queda la imagen sin captura`)
      continue
    }
    console.log(`  ✓ og.jpg /${slug}/`)
  }
  // Imagen para compartir la landing: su portada tal cual.
  try {
    await capturar(base, path.join('dist', 'og-landing.jpg'))
    console.log('  ✓ og-landing.jpg')
  } catch (e) {
    console.warn(`  ! og-landing.jpg: falló la captura (${e.message.split('\n')[0]})`)
  }
} finally {
  servidor.httpServer.close()
  fs.rmSync(tmp, { recursive: true, force: true })
}
