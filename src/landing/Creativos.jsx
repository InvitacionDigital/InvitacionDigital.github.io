import React from 'react'
import * as I from '../comun/Iconos'
import { CATEGORIAS, MODELOS, capturaDemo } from './categorias'

// Creativos para redes (Instagram, Facebook, estados de WhatsApp). No es parte de la landing:
//  - /#creativos muestra todos juntos para revisarlos.
//  - /#creativo=<id>&formato=post|historia muestra uno solo, a tamaño real, para capturarlo.
// scripts/creativos.mjs los exporta a PNG en creativos/ (npm run creativos, después del build).
//
// Formatos: post 1080 x 1350 (4:5, feed) e historia 1080 x 1920 (9:16). En las historias se deja
// libre arriba y abajo (unos 250 px) porque Instagram pone ahí el nombre de la cuenta y la caja
// de respuesta.

// Precios y WhatsApp: vacíos a propósito. Se exporta con el lugar libre para escribirlos después
// en otro editor (cada vendedor pone su número). Si se completan acá, aparecen en las imágenes.
export const PRECIOS = [
  { modelo: 'Clásico', precio: '', detalle: 'Detalles dorados e íconos animados' },
  { modelo: 'Moderno', precio: '', detalle: 'Tu foto a pantalla completa' },
  { modelo: 'Sobre', precio: '', detalle: 'Se abre como un sobre con sello' },
]
const WHATSAPP = ''

const WEB = 'invitaciondigital.github.io'
const TINTA = '#2f2925'
const ACENTO = '#b0745f'
const TERRACOTA = '#a26a55'
const ROSA = '#f1d6c7'
const [BODA, XV, CUMPLE] = CATEGORIAS

export const FORMATOS = { post: [1080, 1350], historia: [1080, 1920] }

const IconoWhatsApp = ({ className = '' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6.1C5 9.9 9.9 5.2 16 5.2s11 4.7 11 10.6-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.1 2.9 1.1 3.5.9 4.1.8.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z" />
  </svg>
)

// ---------- Piezas comunes ----------

// Celular con la captura fija de una demo.
function Celular({ src, ancho, className = '', style }) {
  return (
    <div className={`rounded-[3.2rem] bg-neutral-900 p-[12px] shadow-[0_40px_80px_-30px_rgba(47,41,37,0.65)] ring-1 ring-black/10 ${className}`} style={{ width: ancho, ...style }}>
      <img src={src} alt="" className="block w-full aspect-[375/812] object-cover object-top rounded-[2.6rem] bg-[#f6f2ec]" />
    </div>
  )
}

// Tres celulares en abanico (como la portada de la landing).
function Abanico({ izquierda, centro, derecha, escala = 1, className = '' }) {
  const lateral = 290 * escala
  const medio = 340 * escala
  return (
    <div className={`relative mx-auto ${className}`} style={{ width: 820 * escala, height: medio * 2.17 + 20 }}>
      <Celular src={izquierda} ancho={lateral} className="absolute left-0 -rotate-[8deg]" style={{ top: 70 * escala }} />
      <Celular src={derecha} ancho={lateral} className="absolute right-0 rotate-[8deg]" style={{ top: 70 * escala }} />
      <Celular src={centro} ancho={medio} className="absolute left-1/2 -translate-x-1/2 top-0 z-10" />
    </div>
  )
}

const Eyebrow = ({ children, claro = false, className = '' }) => (
  <p className={`font-inter text-[26px] font-semibold uppercase tracking-[0.2em] ${className}`} style={{ color: claro ? '#e0b9a6' : TERRACOTA }}>
    {children}
  </p>
)

// Manchas de color difuminadas del fondo, como en la landing.
function Manchas({ oscuro = false }) {
  return (
    <>
      <div className="absolute -top-60 -right-48 w-[760px] h-[760px] rounded-full blur-3xl" style={{ background: oscuro ? '#5a463c' : '#ecc9b6', opacity: oscuro ? 0.55 : 0.6 }} />
      <div className="absolute -bottom-60 -left-60 w-[680px] h-[680px] rounded-full blur-3xl" style={{ background: oscuro ? '#4a3a33' : '#fbf6f1', opacity: oscuro ? 0.6 : 1 }} />
    </>
  )
}

// Firma al pie: logo y web (y el WhatsApp si se pide).
function Firma({ oscuro = false, whatsapp = false }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <img src="/logo.png" alt="" className={`h-[96px] w-auto ${oscuro ? 'brightness-[1.8] contrast-75' : ''}`} />
      <p className="font-inter text-[24px] font-medium tracking-[0.06em]" style={{ color: oscuro ? 'rgba(255,255,255,0.7)' : '#7a6a5f' }}>
        {whatsapp && WHATSAPP && (
          <>
            <IconoWhatsApp className="inline w-[26px] h-[26px] -mt-1 mr-2 opacity-80" />
            {WHATSAPP}
            <span className="mx-4 opacity-50">·</span>
          </>
        )}
        {WEB}
      </p>
    </div>
  )
}

// Botón dibujado (no es clickeable: invita a escribir).
const Boton = ({ children, oscuro = false, className = '' }) => (
  <span
    className={`inline-flex items-center justify-center gap-4 rounded-full px-16 py-8 font-inter text-[28px] font-bold uppercase tracking-[0.16em] text-white ${className}`}
    style={{ background: oscuro ? TINTA : ACENTO, boxShadow: `0 20px 40px -16px ${oscuro ? 'rgba(47,41,37,0.6)' : 'rgba(176,116,95,0.7)'}` }}
  >
    {children}
  </span>
)

// Lienzo de cada creativo: fondo, tamaño y márgenes según el formato.
function Lienzo({ formato, oscuro = false, fondo, children, className = '' }) {
  const [ancho, alto] = FORMATOS[formato]
  const historia = formato === 'historia'
  return (
    <div
      className={`relative overflow-hidden font-jost flex flex-col items-center text-center ${className}`}
      style={{ width: ancho, height: alto, background: fondo || (oscuro ? TINTA : '#f6ebe1'), color: oscuro ? '#fff' : TINTA, padding: historia ? '230px 80px 250px' : '90px 80px 70px' }}
    >
      <Manchas oscuro={oscuro} />
      <div className="relative flex-1 w-full flex flex-col items-center">{children}</div>
    </div>
  )
}

// ---------- Creativos ----------

// 1. Portada: la de la landing.
function Portada({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato}>
      <Eyebrow>Invitaciones digitales</Eyebrow>
      <h1 className={`font-play leading-[1.04] mt-8 ${historia ? 'text-[100px]' : 'text-[88px]'}`}>
        Tu invitación está<br /><em style={{ color: ACENTO }}>a un clic</em> de distancia.
      </h1>
      <p className={`leading-snug text-[#5d5248] max-w-[860px] ${historia ? 'text-[34px] mt-8' : 'text-[30px] mt-5'}`}>
        Casamientos, 15 años, cumpleaños y cualquier celebración. Con tus fotos, tus colores y confirmación de asistencia.
      </p>
      <div className="flex-1 flex items-center">
        <Abanico izquierda={capturaDemo(XV, 'clasico')} centro={capturaDemo(BODA, 'clasico')} derecha={capturaDemo(BODA, 'moderno')} escala={historia ? 1.08 : 0.74} />
      </div>
      <Firma />
    </Lienzo>
  )
}

// 2. Precios.
function Precios({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato}>
      <Eyebrow>Precios</Eyebrow>
      <h1 className="font-play text-[92px] leading-[1.05] mt-6">
        Elegí tu <em style={{ color: ACENTO }}>modelo</em>
      </h1>
      <p className="text-[32px] text-[#5d5248] mt-5">Personalizada con tus datos, fotos y colores.</p>
      <div className={`w-full flex-1 flex flex-col justify-center ${historia ? 'gap-10' : 'gap-7'}`}>
        {PRECIOS.map((p, i) => (
          <div key={p.modelo} className="flex items-center gap-10 bg-white/85 rounded-[2.4rem] text-left shadow-[0_20px_50px_-30px_rgba(47,41,37,0.5)]" style={{ padding: historia ? '34px 48px' : '26px 44px' }}>
            <img src={capturaDemo(BODA, MODELOS[i].id)} alt="" className="rounded-[1.4rem] object-cover object-top shadow-md" style={{ width: historia ? 150 : 120, height: historia ? 230 : 170 }} />
            <div className="flex-1">
              <h2 className="font-play text-[52px] leading-none">{p.modelo}</h2>
              <p className="text-[27px] text-[#5d5248] mt-3">{p.detalle}</p>
            </div>
            <p className="font-play text-[64px] whitespace-nowrap" style={{ color: ACENTO, visibility: p.precio ? 'visible' : 'hidden' }}>{p.precio || '$ 00.000'}</p>
          </div>
        ))}
      </div>
      <p className="font-inter text-[24px] font-semibold uppercase tracking-[0.14em] mb-10" style={{ color: TERRACOTA }}>
        Confirmación de asistencia incluida
      </p>
      <Firma whatsapp />
    </Lienzo>
  )
}

// 3. Llamado a la acción: escribime y reservá la tuya.
function Reserva({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato} oscuro>
      <div className="flex-1 flex flex-col items-center justify-center">
        <Eyebrow claro>¿Tenés un evento en puerta?</Eyebrow>
        <h1 className={`font-play leading-[1.02] mt-10 ${historia ? 'text-[150px]' : 'text-[136px]'}`}>
          Hablame <em style={{ color: ROSA }}>ya</em><br />y reservá<br />la tuya
        </h1>
        <p className="text-[36px] leading-snug text-white/75 max-w-[800px] mt-12">
          Te la armamos con tus fotos y colores, y te mandamos el link listo para compartir.
        </p>
        <div className="mt-16 flex flex-col items-center gap-6">
          <span className="inline-flex items-center gap-5 rounded-full px-14 py-8 font-inter text-[44px] font-semibold tracking-[0.04em]" style={{ background: ROSA, color: TINTA }}>
            <IconoWhatsApp className="w-[48px] h-[48px] opacity-80" />
            {/* Sin número: queda el lugar (mismo ancho) para escribirlo después */}
            <span style={{ visibility: WHATSAPP ? 'visible' : 'hidden' }}>{WHATSAPP || '11 0000 0000'}</span>
          </span>
          <p className="font-inter text-[24px] uppercase tracking-[0.2em] text-white/55">Cupos limitados por fecha</p>
        </div>
      </div>
      <Firma oscuro />
    </Lienzo>
  )
}

// 4. Todos los eventos.
function Eventos({ formato }) {
  const historia = formato === 'historia'
  const eventos = CATEGORIAS.slice(0, -1).map((c) => c.nombre)
  return (
    <Lienzo formato={formato} fondo="#fbf6f1">
      <Eyebrow>Para cada celebración</Eyebrow>
      <h1 className="font-play text-[84px] leading-[1.05] mt-6">
        Una invitación para<br /><em style={{ color: ACENTO }}>cada momento</em>
      </h1>
      <div className="flex-1 flex flex-col justify-center w-full">
        <ul className={historia ? 'space-y-3' : 'space-y-1'}>
          {eventos.map((e, i) => (
            <li key={e} className="font-play leading-[1.25]" style={{ fontSize: historia ? 80 : 64 }}>
              {i % 2 ? <em style={{ color: ACENTO }}>{e}</em> : e}
            </li>
          ))}
          <li className="font-inter font-semibold uppercase tracking-[0.2em] pt-4" style={{ fontSize: 28, color: TERRACOTA }}>y lo que quieras festejar</li>
        </ul>
      </div>
      <Firma />
    </Lienzo>
  )
}

const INCLUYE = [
  [I.Calendario, 'Confirmación de asistencia'],
  [I.Ubicacion, 'Ubicación con un toque'],
  [I.Reloj, 'Cuenta regresiva'],
  [I.Nota, 'Música y playlist'],
  [I.Regalo, 'Datos para regalos'],
  [I.Corazon, 'Tus fotos y colores'],
]

// 5. Qué incluye.
function Incluye({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato} oscuro>
      <Eyebrow claro>Todo en un solo link</Eyebrow>
      <h1 className="font-play text-[96px] leading-[1.05] mt-6">Qué <em style={{ color: ROSA }}>incluye</em></h1>
      <div className={`flex-1 grid grid-cols-2 w-full content-center ${historia ? 'gap-y-20' : 'gap-y-12'} gap-x-10`}>
        {INCLUYE.map(([Icono, texto]) => (
          <div key={texto} className="flex flex-col items-center">
            <span className="w-[132px] h-[132px] rounded-full bg-white/10 flex items-center justify-center mb-6">
              <Icono className="w-[68px] h-[68px]" style={{ color: ROSA }} />
            </span>
            <p className="font-play text-[40px] leading-tight max-w-[380px]">{texto}</p>
          </div>
        ))}
      </div>
      <Firma oscuro />
    </Lienzo>
  )
}

// 6. Los tres modelos.
function Modelos({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato} fondo="#f6f2ec">
      <Eyebrow>Elegí tu estilo</Eyebrow>
      <h1 className="font-play text-[92px] leading-[1.05] mt-6">Tres modelos,<br /><em style={{ color: ACENTO }}>cualquier evento</em></h1>
      <div className="flex-1 flex items-center justify-center gap-10 w-full">
        {MODELOS.map((m, i) => (
          <div key={m.id} className="flex flex-col items-center">
            <Celular src={capturaDemo([BODA, XV, BODA][i], m.id)} ancho={historia ? 290 : 255} />
            <p className="font-play text-[46px] mt-8">{m.nombre}</p>
          </div>
        ))}
      </div>
      <Firma />
    </Lienzo>
  )
}

// 7. Cómo funciona.
function Pasos({ formato }) {
  const historia = formato === 'historia'
  const pasos = [
    ['Elegí el modelo', 'Mirá los ejemplos y elegí el que más te guste.'],
    ['Mandanos tus datos', 'Fecha, lugares, fotos, colores y lo que quieras incluir.'],
    ['Compartí tu link', 'La revisás, la ajustamos y te la mandamos lista.'],
  ]
  return (
    <Lienzo formato={formato}>
      <Eyebrow>Simple y rápido</Eyebrow>
      <h1 className="font-play text-[100px] leading-[1.05] mt-6">¿Cómo <em style={{ color: ACENTO }}>funciona</em>?</h1>
      <div className={`flex-1 flex flex-col justify-center w-full ${historia ? 'gap-16' : 'gap-10'}`}>
        {pasos.map(([titulo, texto], i) => (
          <div key={titulo} className="flex items-center gap-10 text-left">
            <span className="shrink-0 w-[130px] h-[130px] rounded-full flex items-center justify-center font-play text-[64px]" style={{ background: ROSA }}>{i + 1}</span>
            <div>
              <h2 className="font-play text-[54px] leading-tight">{titulo}</h2>
              <p className="text-[32px] text-[#5d5248] leading-snug mt-1">{texto}</p>
            </div>
          </div>
        ))}
      </div>
      <Boton className="mb-14">Pedí la tuya</Boton>
      <Firma whatsapp />
    </Lienzo>
  )
}

// 8. Así les llega: la vista previa del link en WhatsApp.
function Link({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato}>
      <Eyebrow>Así les llega</Eyebrow>
      <h1 className="font-play text-[100px] leading-[1.05] mt-6">Un link que{historia ? <br /> : ' '}<em style={{ color: ACENTO }}>destaca</em></h1>
      <div className="flex-1 flex items-center w-full pt-8">
        <div className="w-full rounded-[3rem] bg-[#efeae2] flex justify-end shadow-inner" style={{ padding: historia ? 56 : 44, backgroundImage: 'radial-gradient(#e2dccf 2px, transparent 2px)', backgroundSize: '28px 28px' }}>
          <div className="bg-[#d9fdd3] rounded-[2rem] rounded-tr-md shadow-xl p-3 text-left" style={{ width: historia ? 800 : 700 }}>
            <div className="bg-[#cdeec6] rounded-[1.5rem] overflow-hidden">
              <img src="/boda-clasica/og.jpg" alt="" className="w-full aspect-[1200/630] object-cover" />
              <div className="px-6 py-4">
                <p className="font-sans font-semibold text-[#111b21] text-[28px] leading-snug">Estás invitado/a a la boda de Sofi y Martín 🥳</p>
                <p className="font-sans text-[24px] text-[#54656f] mt-1">invitaciondigital.github.io</p>
              </div>
            </div>
            <p className="font-sans px-4 pt-4 pb-1 text-[30px] text-[#111b21] leading-snug">
              ¡Hola! Les mandamos la invitación a nuestro casamiento 💍
              <span className="block text-right text-[20px] text-[#667781]">19:42 ✓✓</span>
            </p>
          </div>
        </div>
      </div>
      <p className="text-[32px] text-[#5d5248] max-w-[820px] mb-10">Lo mandás por WhatsApp, a grupos o lo compartís en Instagram. Sin imprimir nada.</p>
      <Firma />
    </Lienzo>
  )
}

// 9 y 10. Una categoría en particular (casamientos, 15 años) con sus tres demos.
function Categoria({ formato, categoria, eyebrow, titulo, texto }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato} fondo="#f6ebe1">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="font-play text-[100px] leading-[1.04] mt-6">{titulo}</h1>
      <p className="text-[34px] leading-snug text-[#5d5248] max-w-[860px] mt-6">{texto}</p>
      <div className="flex-1 flex items-center">
        <Abanico izquierda={capturaDemo(categoria, 'sobre')} centro={capturaDemo(categoria, 'clasico')} derecha={capturaDemo(categoria, 'moderno')} escala={historia ? 1.08 : 0.8} />
      </div>
      <Firma whatsapp />
    </Lienzo>
  )
}

// 11. Confirmaciones: el punto fuerte.
function Confirmaciones({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato} fondo="#fbf6f1">
      <div className="flex-1 flex flex-col items-center justify-center">
        <span className="w-[170px] h-[170px] rounded-full flex items-center justify-center mb-14" style={{ background: ROSA }}>
          <I.Calendario className="w-[92px] h-[92px]" style={{ color: TINTA }} />
        </span>
        <h1 className={`font-play leading-[1.05] ${historia ? 'text-[112px]' : 'text-[100px]'}`}>
          Olvidate de<br />preguntar<br /><em style={{ color: ACENTO }}>quién viene</em>
        </h1>
        <p className="text-[36px] leading-snug text-[#5d5248] max-w-[820px] mt-12">
          Tus invitados confirman desde la invitación y vos ves todas las respuestas en una planilla, desde el celu.
        </p>
        <Boton className="mt-16">Quiero la mía</Boton>
      </div>
      <Firma whatsapp />
    </Lienzo>
  )
}

// 12. Cumpleaños y otros eventos.
function Cumple({ formato }) {
  const historia = formato === 'historia'
  return (
    <Lienzo formato={formato} oscuro>
      <Eyebrow claro>No solo casamientos</Eyebrow>
      <h1 className="font-play text-[96px] leading-[1.05] mt-6">¿Se viene tu <em style={{ color: ROSA }}>cumple</em>?</h1>
      <p className="text-[34px] leading-snug text-white/75 max-w-[860px] mt-6">También bautismos, comuniones, baby showers, aniversarios y egresos.</p>
      <div className="flex-1 flex items-center">
        <Abanico izquierda={capturaDemo(CUMPLE, 'sobre')} centro={capturaDemo(CUMPLE, 'moderno')} derecha={capturaDemo(CUMPLE, 'clasico')} escala={historia ? 1.08 : 0.8} />
      </div>
      <Firma oscuro whatsapp />
    </Lienzo>
  )
}

export const CREATIVOS = [
  { id: 'portada', nombre: 'Portada', Componente: Portada },
  { id: 'precios', nombre: 'Precios', Componente: Precios },
  { id: 'reserva', nombre: 'Hablame y reservá', Componente: Reserva },
  { id: 'eventos', nombre: 'Todos los eventos', Componente: Eventos },
  { id: 'incluye', nombre: 'Qué incluye', Componente: Incluye },
  { id: 'modelos', nombre: 'Los tres modelos', Componente: Modelos },
  { id: 'como-funciona', nombre: 'Cómo funciona', Componente: Pasos },
  { id: 'link', nombre: 'Así les llega', Componente: Link },
  {
    id: 'casamientos', nombre: 'Casamientos',
    Componente: (p) => <Categoria {...p} categoria={BODA} eyebrow="Casamientos" titulo={<>El primer <em style={{ color: ACENTO }}>sí</em><br />es la invitación</>} texto="Con sus fotos, sus colores, la cuenta regresiva y la confirmación de asistencia." />,
  },
  {
    id: 'quince', nombre: '15 años',
    Componente: (p) => <Categoria {...p} categoria={XV} eyebrow="15 años" titulo={<>Una noche<br /><em style={{ color: ACENTO }}>para recordar</em></>} texto="Tu invitación de quince, a tu estilo, lista para mandar por WhatsApp." />,
  },
  { id: 'confirmaciones', nombre: 'Confirmaciones', Componente: Confirmaciones },
  { id: 'cumple', nombre: 'Cumpleaños y más', Componente: Cumple },
]

// Lee #creativo=<id>&formato=<post|historia>.
function parametros() {
  const p = new URLSearchParams(window.location.hash.slice(1))
  return { id: p.get('creativo'), formato: FORMATOS[p.get('formato')] ? p.get('formato') : 'post' }
}

export default function Creativos() {
  const { id, formato } = parametros()
  const uno = CREATIVOS.find((c) => c.id === id)
  if (uno) return <uno.Componente formato={formato} />

  // Galería para revisar: todo achicado a un tercio.
  return (
    <div className="min-h-screen bg-neutral-200 p-10 font-inter">
      {CREATIVOS.map(({ id: cid, nombre, Componente }) => (
        <section key={cid} className="mb-14">
          <h2 className="text-lg font-semibold mb-4">{nombre} <span className="text-neutral-500 font-normal">({cid})</span></h2>
          <div className="flex gap-8 items-start">
            {Object.entries(FORMATOS).map(([f, [w, h]]) => (
              <a key={f} href={`#creativo=${cid}&formato=${f}`} onClick={() => setTimeout(() => window.location.reload())} style={{ width: w / 3, height: h / 3 }} className="block shrink-0 overflow-hidden shadow-lg">
                <div style={{ transform: 'scale(0.3334)', transformOrigin: 'top left' }}>
                  <Componente formato={f} />
                </div>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
