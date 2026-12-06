import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import Clasico from './modelos/clasico/Clasico.jsx'
import Moderno from './modelos/moderno/Moderno.jsx'
import Sobre from './modelos/sobre/Sobre.jsx'
import TarjetaCompartir from './comun/TarjetaCompartir.jsx'
import { vendedorDeLaVisita } from './comun/contacto'

// Cada modelo es un layout distinto que recibe el mismo invitacion.json.
const MODELOS = { clasico: { Pagina: Clasico }, moderno: { Pagina: Moderno }, sobre: { Pagina: Sobre } }

const cfg = JSON.parse(document.getElementById('config').textContent)

// Solo en demos ("demo": true): la landing puede cambiar el título desde el link,
// p. ej. /evento-clasico/?titulo=Bautismo%20de%20Benja&sub=Te%20invitamos%20al
// Las demos también llevan al WhatsApp del vendedor por el que llegó la visita.
if (cfg.demo) {
  cfg.vendedor = vendedorDeLaVisita() || cfg.vendedor
  const params = new URLSearchParams(window.location.search)
  if (params.get('titulo')) cfg.nombres = [params.get('titulo')]
  if (params.get('sub')) cfg.portada = { ...cfg.portada, subtitulo: params.get('sub') }
}

// Colores del JSON → variables CSS que usa Tailwind (ver tailwind.config.js).
const c = cfg.colores
const variables = {
  '--c-primario': c.primario,
  '--c-oscuro': c.oscuro || `color-mix(in srgb, ${c.primario} 75%, black)`,
  '--c-claro': c.claro || `color-mix(in srgb, ${c.primario} 65%, white)`,
  '--c-detalle': c.detalle || c.primario,
  '--c-pie': c.pie || `color-mix(in srgb, ${c.primario} 50%, black)`,
}
for (const [k, v] of Object.entries(variables)) document.documentElement.style.setProperty(k, v)

const { Pagina } = MODELOS[cfg.modelo || 'clasico'] || MODELOS.clasico
const modoCompartir = window.location.hash === '#og'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {modoCompartir ? <TarjetaCompartir cfg={cfg} /> : <Pagina cfg={cfg} />}
  </React.StrictMode>,
)
