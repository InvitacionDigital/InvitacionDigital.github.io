// Exporta los creativos para redes (src/landing/Creativos.jsx) a PNG en creativos/:
// creativos/post/<id>.png (1080 x 1350) y creativos/historia/<id>.png (1080 x 1920).
// Usa el build (dist/), porque los creativos muestran las capturas de las demos que genera
// scripts/og.mjs: correr antes "npm run build". Uso: npm run creativos [id ...]

import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFile, execFileSync } from 'node:child_process'
import { promisify } from 'node:util'
import { preview } from 'vite'

const FORMATOS = { post: [1080, 1350], historia: [1080, 1920] }
// Los ids se leen del componente para no repetirlos acá.
const IDS = [...fs.readFileSync('src/landing/Creativos.jsx', 'utf8').matchAll(/^\s+\{\s*\n?\s*id: '([^']+)'/gm)].map((m) => m[1])

if (!fs.existsSync('dist/capturas')) {
  console.error('creativos: falta el build con capturas; correr antes "npm run build".')
  process.exit(1)
}

function buscarChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  for (const nombre of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser']) {
    try {
      return execFileSync('which', [nombre], { encoding: 'utf8' }).trim()
    } catch {
      // probar el siguiente
    }
  }
  throw new Error('creativos: no se encontró Chrome (se puede indicar con CHROME_PATH).')
}

const chrome = buscarChrome()
const pedidos = process.argv.slice(2)
const ids = pedidos.length ? IDS.filter((id) => pedidos.includes(id)) : IDS
const servidor = await preview({ preview: { port: 4322 }, logLevel: 'silent' })
const base = servidor.resolvedUrls.local[0]
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'creativos-'))

let n = 0
async function capturar(id, formato) {
  const [ancho, alto] = FORMATOS[formato]
  const destino = path.join('creativos', formato, `${id}.png`)
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  await promisify(execFile)(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-sandbox',
    `--user-data-dir=${path.join(tmp, `perfil-${n++}`)}`,
    `--window-size=${ancho},${alto}`, '--virtual-time-budget=8000',
    `--screenshot=${path.resolve(destino)}`, `${base}#creativo=${id}&formato=${formato}`,
  ], { timeout: 60000 })
  console.log(`  ✓ ${destino}`)
}

try {
  const tareas = ids.flatMap((id) => Object.keys(FORMATOS).map((f) => () => capturar(id, f)))
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (tareas.length) await tareas.shift()()
  }))
} finally {
  servidor.httpServer.close()
  fs.rmSync(tmp, { recursive: true, force: true })
}
