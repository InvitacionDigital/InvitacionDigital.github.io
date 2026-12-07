import React from 'react'
import { fechaCorta, fechaLarga } from './fecha'
import { esBoda, encabezado, nombresJuntos } from './textos'

// Vista de 1200x630 que se abre con /<slug>/#og. El build la captura con Chrome
// para generar og.jpg, la imagen que muestra WhatsApp al pegar el link.
// Es un diseño horizontal propio (no la portada vertical achicada) para que ocupe toda la vista previa,
// con el estilo de la portada de cada modelo.
const ANCHO = 1200, ALTO = 630

const textos = (cfg) => ({ arriba: encabezado(cfg), nombre: nombresJuntos(cfg) })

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
      {esBoda(cfg) ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-16 py-6 rounded-3xl bg-white/70 backdrop-blur-[2px]">
            <Textos cfg={cfg} color={color} colorFecha={colorFecha} ancho={900} />
          </div>
        </div>
      ) : (
        <>
          {/* Sin caja: un halo blanco que se desvanece deja leer los textos sin tapar el fondo. */}
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 36% 52% at center, rgba(255,255,255,0.95), rgba(255,255,255,0.75) 50%, transparent)' }} />
          <TextosCumple cfg={cfg} color={color} colorFecha={colorFecha} />
        </>
      )}
    </div>
  )
}

// XV, cumple y eventos con diseño: como la portada del modelo clásico, fecha arriba entre líneas,
// el nombre grande con "XV" (o portada.numero) de fondo y el subtítulo abajo.
function TextosCumple({ cfg, color, colorFecha }) {
  const evento = cfg.tipo === 'evento'
  const fondo = cfg.portada.numero || (cfg.tipo === 'xv' ? 'XV' : '')
  const nombre = cfg.nombres[0]
  const tamanio = Math.min(150, 700 / (0.45 * nombre.length))
  const subtitulo = <p className="relative font-dance text-[44px] leading-none" style={{ color }}>{encabezado(cfg)}</p>
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="flex items-center gap-4 font-pop text-[30px]" style={{ color: colorFecha }}>
        <span className="border-b-2 w-28" style={{ borderColor: colorFecha }} />
        {fechaCorta(cfg.fecha)}
        <span className="border-b-2 w-28" style={{ borderColor: colorFecha }} />
      </div>
      <div className="relative flex flex-col items-center my-6">
        {fondo && (
          <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-dance text-secondary opacity-40 leading-none text-[300px]">{fondo}</p>
        )}
        {evento && subtitulo}
        <h1 className="relative font-dance font-semibold leading-tight whitespace-nowrap" style={{ color, fontSize: tamanio }}>{nombre}</h1>
        {!evento && subtitulo}
      </div>
      <span className="border-b-2 w-72" style={{ borderColor: colorFecha }} />
    </div>
  )
}

// Tamaño de letra para que la línea más larga entre en "ancho" px. "proporcion" es el ancho
// promedio de una letra respecto de su tamaño en esa tipografía.
const tamanioPara = (lineas, ancho, proporcion, maximo) =>
  Math.min(maximo, ...lineas.map((l) => ancho / (proporcion * l.length)))

const Foto = ({ cfg, className = '' }) => (
  <img src={cfg.portada.foto} alt="" className={`absolute inset-0 w-full h-full object-cover object-[center_25%] ${className}`} />
)

// Clásico con foto: la foto de fondo y los textos en una tarjeta clara con marco dorado,
// como la versión de diseño.
function ClasicoConFoto({ cfg }) {
  return (
    <div className="relative overflow-hidden" style={{ width: ANCHO, height: ALTO }}>
      <Foto cfg={cfg} />
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute border-[3px] border-golden" style={{ inset: '36px 44px' }} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative px-16 py-10 rounded-2xl bg-white/85 backdrop-blur-sm shadow-2xl">
          <div className="absolute inset-3 rounded-xl border border-golden/60" />
          <Textos cfg={cfg} color="var(--c-primario)" colorFecha="#4b5563" ancho={760} />
        </div>
      </div>
    </div>
  )
}

// Moderno: la foto a sangre, oscurecida hacia la derecha, y los textos blancos alineados a la izquierda
// con la misma tipografía de la portada (Playfair en cursiva).
function ModernoConFoto({ cfg }) {
  const [a, b] = cfg.nombres
  const lineas = esBoda(cfg) ? [a, `& ${b}`] : [a]
  const tamanio = tamanioPara(lineas, 500, 0.52, 124)
  return (
    <div className="relative overflow-hidden text-white" style={{ width: ANCHO, height: ALTO }}>
      <Foto cfg={cfg} className="!w-[62%]" />
      <div className="absolute inset-y-0 right-0 w-[38%] bg-[var(--c-pie)]" />
      <div className="absolute inset-y-0 left-[36%] w-[26%]" style={{ background: 'linear-gradient(90deg, transparent, var(--c-pie) 90%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.05), transparent 40%)' }} />
      <div className="absolute border border-white/40" style={{ inset: 28 }} />
      <div className="absolute inset-y-0 right-0 w-[600px] flex flex-col justify-center pl-4 pr-16">
        <p className="font-jost text-[24px] uppercase tracking-[0.4em] opacity-90 mb-6">{encabezado(cfg)}</p>
        <h1 className="font-play italic leading-[1.02] whitespace-nowrap" style={{ fontSize: tamanio }}>
          {esBoda(cfg) ? <>{a}<br /><span className="not-italic font-corm">&amp;</span> {b}</> : a}
        </h1>
        <div className="mt-8 flex items-center gap-5">
          <span className="h-px w-16 bg-white/70" />
          <p className="font-jost tracking-[0.35em] text-[28px]">{fechaCorta(cfg.fecha)}</p>
        </div>
      </div>
    </div>
  )
}

// Sobre: papel claro, la foto en un arco con un filete del color de detalle, los nombres en letra
// caligráfica y el sello de cera con las iniciales, como el sobre de la invitación.
function SobreConFoto({ cfg }) {
  const nombre = nombresJuntos(cfg, '&')
  const tamanio = tamanioPara([nombre], 600, 0.42, 132)
  const iniciales = cfg.nombres.map((n) => n[0]).join(esBoda(cfg) ? '&' : '')
  return (
    <div
      className="relative overflow-hidden text-primary"
      style={{ width: ANCHO, height: ALTO, background: 'radial-gradient(circle at 70% 40%, #fbf8f3, color-mix(in srgb, var(--c-claro) 45%, #fbf8f3))' }}
    >
      <div className="absolute border border-golden/50" style={{ inset: 24 }} />
      <div className="absolute left-[92px] top-[58px] w-[360px] h-[540px]">
        <div className="absolute -inset-[14px] rounded-t-full border border-golden/70" />
        <div className="absolute inset-0 rounded-t-full overflow-hidden shadow-xl">
          <Foto cfg={cfg} />
        </div>
        <div className="absolute -right-12 bottom-14 w-[104px] h-[104px] rounded-full bg-golden text-white shadow-[0_6px_14px_rgba(0,0,0,0.35),inset_0_-4px_8px_rgba(0,0,0,0.25),inset_0_4px_8px_rgba(255,255,255,0.3)] flex items-center justify-center font-vibes tracking-tight" style={{ fontSize: iniciales.length > 2 ? 30 : 42 }}>
          <span className="absolute inset-[8px] rounded-full border border-white/40" />
          {iniciales}
        </div>
      </div>
      <div className="absolute inset-y-0 right-[60px] w-[620px] flex flex-col items-center justify-center text-center">
        <p className="font-corm uppercase tracking-[0.45em] text-[26px]">{encabezado(cfg)}</p>
        <h1 className="font-vibes leading-[1.15] whitespace-nowrap mt-4" style={{ fontSize: tamanio }}>{nombre}</h1>
        <div className="flex items-center gap-4 my-6 text-golden">
          <span className="h-px w-24 bg-current" />
          <span className="w-2.5 h-2.5 rotate-45 bg-current" />
          <span className="h-px w-24 bg-current" />
        </div>
        <p className="font-corm italic text-[38px] first-letter:uppercase">{fechaLarga(cfg.fecha, true)}</p>
      </div>
    </div>
  )
}

const CON_FOTO = { clasico: ClasicoConFoto, moderno: ModernoConFoto, sobre: SobreConFoto }

export default function TarjetaCompartir({ cfg }) {
  if (cfg.portada.tipo !== 'foto') return <ConDiseno cfg={cfg} />
  const Tarjeta = CON_FOTO[cfg.modelo] || ClasicoConFoto
  return <Tarjeta cfg={cfg} />
}
