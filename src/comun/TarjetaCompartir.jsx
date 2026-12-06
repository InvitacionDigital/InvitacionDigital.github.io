import React from 'react'
import { fechaCorta } from './fecha'

// Vista de 1200x630 que se abre con /<slug>/#og. El build la captura con Chrome
// para generar og.jpg, la imagen que muestra WhatsApp al pegar el link.
// Es un diseño horizontal propio (no la portada vertical achicada) para que ocupe toda la vista previa.
const ANCHO = 1200, ALTO = 630

function textos(cfg) {
  const [a, b] = cfg.nombres
  if (cfg.tipo === 'boda') return { arriba: cfg.portada.encabezado || '¡Nos casamos!', nombre: `${a} y ${b}` }
  if (cfg.tipo === 'xv') return { arriba: cfg.portada.subtitulo || 'Mis 15 años', nombre: a }
  return { arriba: cfg.portada.subtitulo || 'Mi cumple', nombre: a }
}

// ancho: espacio disponible en px. La letra se achica para que los nombres largos entren en una línea
// (en Dancing Script cada letra ocupa en promedio ~0.45 de su tamaño).
function Textos({ cfg, color, colorFecha, ancho }) {
  const { arriba, nombre } = textos(cfg)
  const tamanio = Math.min(152, ancho / (0.45 * nombre.length))
  return (
    <div className="flex flex-col items-center text-center gap-6">
      <p className="font-play text-5xl" style={{ color: colorFecha }}>{arriba}</p>
      <h1 className="font-dance font-semibold leading-none whitespace-nowrap" style={{ color, fontSize: tamanio }}>{nombre}</h1>
      <div className="flex items-center gap-4 text-4xl font-pop" style={{ color: colorFecha }}>
        <span className="border-b-2 w-24" style={{ borderColor: colorFecha }} />
        {fechaCorta(cfg.fecha)}
        <span className="border-b-2 w-24" style={{ borderColor: colorFecha }} />
      </div>
    </div>
  )
}

// Portada de diseño: la parte de arriba del fondo va arriba y la de abajo va abajo,
// así los adornos (flores, acuarela) quedan en los bordes y el centro libre para los textos.
function ConDiseno({ cfg }) {
  const fondo = `url("${cfg.portada.fondo}")`
  const color = cfg.portada.colorTexto || (cfg.tipo === 'boda' ? 'var(--c-detalle)' : 'var(--c-primario)')
  const colorFecha = cfg.portada.colorFecha || '#4b5563'
  // Cada mitad ocupa un poco más de la mitad y se desvanece hacia el centro, para que no se note la unión.
  const mitad = { height: ALTO * 0.6, backgroundImage: fondo, backgroundSize: `${ANCHO}px auto`, backgroundRepeat: 'no-repeat' }
  const desvanecer = (hacia) => `linear-gradient(to ${hacia}, black 55%, transparent)`
  return (
    <div className="relative bg-white" style={{ width: ANCHO, height: ALTO }}>
      <div className="absolute top-0 inset-x-0" style={{ ...mitad, backgroundPosition: 'top center', maskImage: desvanecer('bottom') }} />
      <div className="absolute bottom-0 inset-x-0" style={{ ...mitad, backgroundPosition: 'bottom center', maskImage: desvanecer('top') }} />
      {cfg.portada.marco && <div className="absolute border-[4px] border-golden opacity-75" style={{ inset: '50px 60px' }} />}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="px-16 py-6 rounded-3xl bg-white/70 backdrop-blur-[2px]">
          <Textos cfg={cfg} color={color} colorFecha={colorFecha} ancho={900} />
        </div>
      </div>
    </div>
  )
}

// Portada con foto: la foto a la izquierda y los textos sobre el color de la invitación.
function ConFoto({ cfg }) {
  return (
    <div className="flex" style={{ width: ANCHO, height: ALTO }}>
      <div className="h-full w-[520px] shrink-0 bg-cover bg-[center_20%]" style={{ backgroundImage: `url("${cfg.portada.foto}")` }} />
      <div className="flex-1 bg-primary flex items-center justify-center px-8">
        <Textos cfg={cfg} color="#ffffff" colorFecha="rgba(255,255,255,0.9)" ancho={600} />
      </div>
    </div>
  )
}

export default function TarjetaCompartir({ cfg }) {
  return cfg.portada.tipo === 'foto' ? <ConFoto cfg={cfg} /> : <ConDiseno cfg={cfg} />
}
