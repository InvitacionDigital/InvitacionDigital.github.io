// Crea los Google Forms (confirmación y canciones) y la planilla de una invitación,
// y escribe los links en su invitacion.json.
//
//   npm run formularios -- <carpeta-de-la-invitación> [mail-del-cliente]
//
// Necesita el .env con FORMULARIOS_URL y FORMULARIOS_CLAVE (ver herramientas/formularios/LEEME.md).
// La planilla NO se guarda en el JSON (es público): se muestra acá para mandársela al cliente.

import fs from 'node:fs'
import path from 'node:path'
import { fechaCorta } from '../src/comun/fecha.js'

function leerEnv() {
  const env = { ...process.env }
  if (fs.existsSync('.env')) {
    for (const linea of fs.readFileSync('.env', 'utf8').split('\n')) {
      const m = linea.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/)
      if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
    }
  }
  return env
}

function salir(mensaje) {
  console.error(`\n✗ ${mensaje}\n`)
  process.exit(1)
}

const [slug, emailCliente] = process.argv.slice(2)
if (!slug) salir('Uso: npm run formularios -- <carpeta-de-la-invitación> [mail-del-cliente]')

const archivo = path.join('invitaciones', slug, 'invitacion.json')
if (!fs.existsSync(archivo)) salir(`No existe ${archivo}`)
const cfg = JSON.parse(fs.readFileSync(archivo, 'utf8'))

const env = leerEnv()
if (!env.FORMULARIOS_URL || !env.FORMULARIOS_CLAVE) {
  salir('Faltan FORMULARIOS_URL y FORMULARIOS_CLAVE en el .env (ver herramientas/formularios/LEEME.md)')
}
if (cfg.confirmacion?.link && !process.argv.includes('--forzar')) {
  salir(`${slug} ya tiene formulario de confirmación (${cfg.confirmacion.link}). Para crear otro, agregá --forzar`)
}

const [a, b] = cfg.nombres
const titulo = { boda: `Boda de ${a} y ${b}`, xv: `XV de ${a}`, cumple: `Cumple de ${a}` }[cfg.tipo] || a

console.log(`Creando formularios para "${titulo}"…`)
const respuesta = await fetch(env.FORMULARIOS_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain' }, // Apps Script no acepta application/json sin CORS
  body: JSON.stringify({ clave: env.FORMULARIOS_CLAVE, titulo, tipo: cfg.tipo, fecha: fechaCorta(cfg.fecha), emailCliente, conCanciones: true }),
  redirect: 'follow',
})
const texto = await respuesta.text()
let datos
try {
  datos = JSON.parse(texto)
} catch {
  salir(`Respuesta inesperada de Google (¿la aplicación web está publicada con acceso "Cualquiera"?):\n${texto.slice(0, 300)}`)
}
if (datos.error) salir(`Google respondió: ${datos.error}`)

cfg.confirmacion = { ...(cfg.confirmacion || {}), link: datos.confirmacion }
if (datos.canciones) cfg.canciones = datos.canciones
fs.writeFileSync(archivo, `${JSON.stringify(cfg, null, 2)}\n`)

console.log(`
✓ Listo. Se actualizó ${archivo}

  Confirmación:  ${datos.confirmacion}
  Canciones:     ${datos.canciones}

  Planilla (mandásela al cliente${emailCliente ? `; ya se compartió con ${emailCliente}` : ''}):
  ${datos.planilla}

  Editar formularios:
  ${datos.editarConfirmacion}
  ${datos.editarCanciones}
`)
