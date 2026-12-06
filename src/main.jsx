import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import Clasico from './modelos/clasico/Clasico.jsx'
import PortadaClasico from './modelos/clasico/Portada.jsx'
import TarjetaCompartir from './comun/TarjetaCompartir.jsx'

// Cada modelo es un layout distinto que recibe el mismo invitacion.json.
const MODELOS = { clasico: { Pagina: Clasico, Portada: PortadaClasico } }

const cfg = JSON.parse(document.getElementById('config').textContent)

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

const { Pagina, Portada } = MODELOS[cfg.modelo || 'clasico'] || MODELOS.clasico
const modoCompartir = window.location.hash === '#og'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {modoCompartir ? <TarjetaCompartir cfg={cfg} Portada={Portada} /> : <Pagina cfg={cfg} />}
  </React.StrictMode>,
)
