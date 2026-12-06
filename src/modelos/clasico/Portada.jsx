import React from 'react'
import { fechaCorta } from '../../comun/fecha'
import { encabezado } from '../../comun/textos'

// Texto en arco, como el "¡Nos casamos!" de las invitaciones originales.
function TextoCurvo({ texto, color }) {
  return (
    <svg viewBox="0 0 300 90" className="w-[240px] overflow-visible" aria-label={texto}>
      <path id="curva-portada" d="M 25 85 Q 150 0 275 85" fill="none" />
      <text fill={color} fontSize="30" textAnchor="middle" className="font-play">
        <textPath href="#curva-portada" startOffset="50%">{texto}</textPath>
      </text>
    </svg>
  )
}

function Fecha({ fecha, color }) {
  return (
    <div className="flex items-center gap-2 text-xl">
      <span className="border-b w-16 h-0" style={{ borderColor: color }} />
      <p className="font-pop" style={{ color }}>{fechaCorta(fecha)}</p>
      <span className="border-b w-16 h-0" style={{ borderColor: color }} />
    </div>
  )
}

function Boda({ cfg, color, colorFecha }) {
  const [a, b] = cfg.nombres
  return (
    <>
      <TextoCurvo texto={cfg.portada.encabezado || '¡Nos casamos!'} color={colorFecha} />
      <div className="text-8xl text-center w-fit" style={{ color }}>
        <h1 className="leading-[0.6]">{a}</h1>
        <h1 className="-translate-y-5">y</h1>
        <h1 className="leading-[0.6]">{b}</h1>
      </div>
      <Fecha fecha={cfg.fecha} color={colorFecha} />
    </>
  )
}

// XV, cumpleaños y otros eventos: fecha arriba, nombre (o título) grande con un número o "XV" de fondo.
function Cumple({ cfg, color, colorFecha }) {
  const evento = cfg.tipo === 'evento'
  const fondo = cfg.portada.numero || (cfg.tipo === 'xv' ? 'XV' : '')
  const subtitulo = <h2 className="relative text-xl">{encabezado(cfg)}</h2>
  return (
    <>
      <Fecha fecha={cfg.fecha} color={colorFecha} />
      <div className="text-7xl text-center min-w-[205px] max-w-[330px] relative my-12" style={{ color }}>
        {fondo && (
          <h2 className="text-secondary opacity-40 text-[10rem] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{fondo}</h2>
        )}
        {evento && subtitulo}
        <h1 className="relative font-semibold leading-tight">{cfg.nombres[0]}</h1>
        {!evento && subtitulo}
      </div>
      <span className="border-b w-44 h-0" style={{ borderColor: colorFecha }} />
    </>
  )
}

function Flecha() {
  return (
    <div className="absolute bottom-14">
      <img src="/comun/utils/down.png" alt="" className="animate-bounce w-[35px] h-[35px]" />
    </div>
  )
}

// portada.tipo = "diseno": imagen vertical (p. ej. de Pinterest) con los textos encima.
// portada.tipo = "foto": una foto del cliente de fondo, con los textos en blanco.
export default function Portada({ cfg, sinFlecha = false }) {
  const p = cfg.portada
  const esFoto = p.tipo === 'foto'
  const color = p.colorTexto || (esFoto ? '#ffffff' : cfg.tipo === 'boda' ? 'var(--c-detalle)' : 'var(--c-primario)')
  const colorFecha = p.colorFecha || (esFoto ? '#ffffff' : '#4b5563')
  const Contenido = cfg.tipo === 'boda' ? Boda : Cumple

  return (
    <header
      className={`w-full min-w-[300px] aspect-[9/16] bg-center bg-no-repeat flex flex-col justify-center gap-10 items-center relative ${esFoto ? 'bg-cover' : 'bg-contain'}`}
      style={{ backgroundImage: `url("${esFoto ? p.foto : p.fondo}")` }}
    >
      {esFoto && <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />}
      {p.marco && (
        <div className="absolute border-[3px] border-golden opacity-75 pointer-events-none" style={{ inset: '5rem 2rem 3rem 2rem' }} />
      )}
      <div className={`relative flex flex-col items-center gap-10 ${esFoto ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]' : ''}`}>
        <Contenido cfg={cfg} color={color} colorFecha={colorFecha} />
      </div>
      {!sinFlecha && <Flecha />}
    </header>
  )
}
