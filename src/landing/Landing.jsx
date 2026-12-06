import React, { useState } from 'react'
import Aparecer from '../comun/Aparecer'
import { linkWhatsApp } from '../comun/contacto'
import * as I from '../comun/Iconos'

// Landing de venta: portada, categorías con demos en vivo, cómo llega por WhatsApp,
// confirmaciones en planilla, cómo funciona, qué incluye y preguntas frecuentes.
// Para mostrar precios, completar PRECIOS (si queda vacío la sección no aparece).

const PRECIOS = []
// Ejemplo:
// const PRECIOS = [
//   { modelo: 'Clásico', precio: '$ 00.000', detalle: 'El diseño más elegido' },
//   { modelo: 'Moderno', precio: '$ 00.000', detalle: 'Fotos a pantalla completa' },
//   { modelo: 'Sobre', precio: '$ 00.000', detalle: 'Con animación de apertura' },
// ]

const TINTA = '#2f2925'

const MODELOS = [
  { id: 'clasico', nombre: 'Clásico', descripcion: 'Tarjetas con detalles dorados, íconos animados y la portada con el diseño que elijas.' },
  { id: 'moderno', nombre: 'Moderno', descripcion: 'Tu foto a pantalla completa, tipografía elegante, itinerario del día y collage de fotos.' },
  { id: 'sobre', nombre: 'Sobre', descripcion: 'Se abre como un sobre con sello de cera y sigue en estilo papelería fina.' },
]

// Casamiento y 15 tienen demos propias; el resto usa las demos de evento con el título cambiado.
const CATEGORIAS = [
  { id: 'boda', nombre: 'Casamientos', demo: (m) => ({ clasico: 'boda-clasica', moderno: 'boda-moderna', sobre: 'boda-sobre' })[m] },
  { id: 'xv', nombre: '15 años', demo: (m) => `xv-${m}` },
  { id: 'cumple', nombre: 'Cumpleaños', titulo: 'Los 30 de Juli', sub: 'Vení a festejar' },
  { id: 'bautismo', nombre: 'Bautismos', titulo: 'Bautismo de Benja', sub: 'Te invitamos al' },
  { id: 'comunion', nombre: 'Comuniones', titulo: 'Comunión de Sofi', sub: 'Te invitamos a la' },
  { id: 'baby', nombre: 'Baby shower', titulo: 'Baby Shower', sub: 'Te invitamos al' },
  { id: 'aniversario', nombre: 'Aniversarios', titulo: 'Nuestros 25 años', sub: 'Celebramos' },
  { id: 'egresados', nombre: 'Egresados', titulo: 'Egresados 2027', sub: 'Fiesta de' },
  { id: 'evento', nombre: 'Otros eventos', titulo: 'Tu Evento', sub: 'Te invitamos a' },
]
const CATEGORIAS_VISIBLES_EN_CELULAR = 3

function urlDemo(categoria, modelo) {
  if (categoria.demo) return `/${categoria.demo(modelo)}/`
  const params = new URLSearchParams({ titulo: categoria.titulo, sub: categoria.sub })
  return `/evento-${modelo}/?${params}`
}

const INCLUYE = [
  [I.Calendario, 'Confirmación de asistencia', 'Las respuestas quedan solas en una planilla.'],
  [I.Ubicacion, 'Ubicación con un toque', 'Botón “Cómo llegar” que abre Google Maps.'],
  [I.Reloj, 'Cuenta regresiva', 'Los días, horas y minutos que faltan.'],
  [I.Nota, 'Música y playlist', 'Tu canción de fondo y sugerencias de temas.'],
  [I.Regalo, 'Datos para regalos', 'Alias y CBU con botón para copiar.'],
  [I.Corazon, 'Tus fotos y colores', 'Textos, paleta, fotos y dress code a medida.'],
]

const PREGUNTAS = [
  ['¿Cómo veo quién confirmó?', 'Tus invitados completan un formulario desde la invitación y cada respuesta se guarda en una planilla de Google que compartimos con vos. La ves desde el celular o la compu, y se puede descargar como Excel.'],
  ['¿Cómo la comparto?', 'Te damos un link propio para mandar por WhatsApp, Instagram o donde quieras. Al pegarlo se ve una tarjeta con los nombres y la fecha.'],
  ['¿Sirve para otros eventos?', 'Sí: cumpleaños, bautismos, comuniones, baby showers, aniversarios, egresos o lo que quieras celebrar.'],
  ['¿Qué tengo que mandar?', 'Los datos del evento (fecha, horarios, lugares), las fotos que quieras usar, los colores y, si querés, la canción y los datos para regalos. Te pasamos una lista por WhatsApp.'],
  ['¿Puedo pedir cambios?', 'Sí. Antes de publicarla te la mostramos para que la revises y ajustemos lo que haga falta.'],
  ['¿Funciona en cualquier celular?', 'Sí, se abre en el navegador de cualquier celular o computadora, sin instalar nada.'],
]

// Ícono de WhatsApp (globo de diálogo con teléfono).
const IconoWhatsApp = ({ className = '' }) => (
  <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
    <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6.1C5 9.9 9.9 5.2 16 5.2s11 4.7 11 10.6-4.9 10.6-11 10.6zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.1 2.9 1.1 3.5.9 4.1.8.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z" />
  </svg>
)

const BotonWhatsApp = ({ children, className = '' }) => (
  <a
    href={linkWhatsApp()}
    target="_blank"
    rel="noreferrer"
    className={`inline-flex items-center justify-center gap-3 bg-[#25d366] hover:bg-[#1ebe5a] text-white font-medium rounded-full px-7 py-4 shadow-lg shadow-[#25d366]/30 transition-colors ${className}`}
  >
    <IconoWhatsApp className="w-6 h-6" />
    {children}
  </a>
)

const Eyebrow = ({ children, claro = false }) => (
  <p className={`text-xs uppercase tracking-[0.3em] mb-3 ${claro ? 'text-white/60' : 'text-[#b0745f]'}`}>{children}</p>
)

// Celular con una invitación real adentro. El iframe se dibuja a 374 px de ancho (como un
// celular de verdad) y se achica para llenar exactamente la pantalla del dibujo.
function Celular({ src, titulo, escala = 1 }) {
  const anchoPantalla = 244 * escala - 20
  const altoPantalla = 512 * escala - 20
  const reduccion = anchoPantalla / 374
  return (
    <div className="mx-auto rounded-[2.6rem] bg-neutral-900 p-[10px] shadow-2xl ring-1 ring-black/10" style={{ width: 244 * escala, height: 512 * escala }}>
      <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-white">
        <iframe
          src={src}
          title={titulo}
          loading="lazy"
          className="absolute top-0 left-0 border-0 origin-top-left"
          style={{ width: 374, height: altoPantalla / reduccion, transform: `scale(${reduccion})` }}
        />
      </div>
    </div>
  )
}

// Vista previa de un link en WhatsApp, como la ven los invitados.
function MensajeWhatsApp({ chico = false }) {
  return (
    <div className={`bg-[#d9fdd3] rounded-2xl rounded-tr-sm shadow-lg overflow-hidden text-left ${chico ? 'w-56 p-1' : 'w-full max-w-sm p-1.5'}`}>
      <div className="bg-[#cdeec6] rounded-xl overflow-hidden">
        <img src="/boda-clasica/og.jpg" alt="Vista previa del link" className="w-full aspect-[1200/630] object-cover" />
        <div className={chico ? 'px-2 py-1.5' : 'px-3 py-2'}>
          <p className={`font-semibold text-[#111b21] leading-snug ${chico ? 'text-[10px]' : 'text-sm'}`}>Estás invitado/a a la boda de Sofi y Martín 🥳🎉</p>
          {!chico && <p className="text-xs text-[#54656f] mt-0.5">Entrá para ver la invitación y confirmar asistencia</p>}
          <p className={`text-[#54656f] mt-0.5 ${chico ? 'text-[9px]' : 'text-xs'}`}>invitaciondigital.github.io</p>
        </div>
      </div>
      {!chico && (
        <p className="px-2 pt-2 pb-1 text-sm text-[#111b21]">
          ¡Hola! Les mandamos la invitación a nuestro casamiento 💍
          <span className="block text-[#027eb5] break-all">invitaciondigital.github.io/sofiymartin</span>
          <span className="block text-right text-[10px] text-[#667781] -mt-1">19:42 ✓✓</span>
        </p>
      )}
    </div>
  )
}

function Portada() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f6ebe1] via-[#fbf6f1] to-white px-6 pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-[#f1d6c7] blur-3xl opacity-60" />
      <div className="absolute top-1/2 -left-40 w-[360px] h-[360px] rounded-full bg-[#e3ead9] blur-3xl opacity-70" />
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <Aparecer className="text-center md:text-left">
          <Eyebrow>Casamientos · 15 años · Cumpleaños · Y más</Eyebrow>
          <h1 className="font-play text-[2.7rem] md:text-6xl leading-[1.08] mb-6">
            Invitaciones digitales <em className="text-[#b0745f]">que enamoran</em>
          </h1>
          <p className="text-lg text-[#5d5248] mb-8 max-w-md mx-auto md:mx-0">
            Con tus fotos y tus colores. Se comparte con un link por WhatsApp y las confirmaciones te quedan anotadas en una planilla.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
            <BotonWhatsApp>Pedí la tuya</BotonWhatsApp>
            <a href="#modelos" className="font-medium px-6 py-4 hover:text-[#b0745f]">Ver modelos ↓</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 justify-center md:justify-start text-sm text-[#5d5248]">
            {['Link para WhatsApp', 'Confirmaciones en planilla', 'Música y fotos'].map((t) => (
              <li key={t} className="flex items-center gap-1.5"><span className="text-[#25d366]">✓</span>{t}</li>
            ))}
          </ul>
        </Aparecer>

        {/* Dos celulares con invitaciones de ejemplo y un mensaje de WhatsApp flotando */}
        <div className="relative h-[430px] md:h-[560px] max-w-[420px] w-full mx-auto">
          <div className="absolute left-0 md:left-2 top-6 -rotate-6 origin-bottom">
            <Celular src="/boda-clasica/" titulo="Ejemplo de casamiento" escala={0.82} />
          </div>
          <div className="absolute right-0 md:right-2 top-0 rotate-[5deg] origin-bottom">
            <Celular src="/xv-clasico/" titulo="Ejemplo de 15 años" escala={0.82} />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 md:-bottom-4 z-10 rotate-[-2deg]">
            <MensajeWhatsApp chico />
          </div>
        </div>
      </div>
    </section>
  )
}

function Modelos() {
  const [categoria, setCategoria] = useState(CATEGORIAS[0])
  const [verMas, setVerMas] = useState(false)
  return (
    <section id="modelos" className="px-6 py-20 md:py-24 bg-[#f6f2ec] scroll-mt-4">
      <Aparecer className="text-center max-w-2xl mx-auto mb-8">
        <Eyebrow>Elegí tu estilo</Eyebrow>
        <h2 className="font-play text-4xl md:text-5xl mb-4">Tres modelos, <em>cualquier evento</em></h2>
        <p className="text-[#5d5248]">Son invitaciones de ejemplo funcionando: scrolleá y tocá adentro de cada celular.</p>
      </Aparecer>
      <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
        {CATEGORIAS.map((c, i) => {
          const oculta = i >= CATEGORIAS_VISIBLES_EN_CELULAR && !verMas
          const activa = c.id === categoria.id
          return (
            <button
              key={c.id}
              onClick={() => setCategoria(c)}
              className={`${oculta ? 'hidden md:inline-flex' : 'inline-flex'} px-5 py-2.5 rounded-full text-sm transition-colors ${activa ? 'bg-[#2f2925] text-white shadow' : 'bg-white text-[#2f2925] shadow-sm hover:bg-[#efe6dc]'}`}
            >
              {c.nombre}
            </button>
          )
        })}
        {!verMas && (
          <button onClick={() => setVerMas(true)} className="md:hidden inline-flex px-5 py-2.5 rounded-full text-sm text-[#b0745f] font-medium">
            Ver más +
          </button>
        )}
      </div>
      <div className="grid md:grid-cols-3 gap-14 md:gap-8 max-w-5xl mx-auto">
        {MODELOS.map((m) => (
          <Aparecer key={m.id} className="text-center">
            <Celular key={`${m.id}-${categoria.id}`} src={urlDemo(categoria, m.id)} titulo={`Modelo ${m.nombre}`} />
            <h3 className="font-play text-2xl mt-8 mb-2">{m.nombre}</h3>
            <p className="text-sm text-[#5d5248] max-w-xs mx-auto mb-4">{m.descripcion}</p>
            <a href={urlDemo(categoria, m.id)} target="_blank" rel="noreferrer" className="text-sm font-medium text-[#b0745f] hover:underline">
              Ver completa →
            </a>
          </Aparecer>
        ))}
      </div>
    </section>
  )
}

function ComoLlega() {
  return (
    <section className="px-6 py-20 md:py-24">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <Aparecer className="text-center md:text-left">
          <Eyebrow>Así les llega</Eyebrow>
          <h2 className="font-play text-4xl md:text-5xl mb-5">Un link que <em>se ve hermoso</em></h2>
          <p className="text-[#5d5248] mb-4">
            Pegás tu link en WhatsApp y aparece una tarjeta con los nombres, la fecha y el diseño de tu invitación.
          </p>
          <p className="text-[#5d5248]">Lo podés mandar por mensaje, a grupos, o compartirlo en Instagram y Facebook.</p>
        </Aparecer>
        <Aparecer>
          <div className="rounded-3xl p-6 md:p-8 bg-[#efeae2] shadow-inner" style={{ backgroundImage: 'radial-gradient(#e2dccf 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
            <div className="flex justify-end">
              <MensajeWhatsApp />
            </div>
          </div>
        </Aparecer>
      </div>
    </section>
  )
}

const RESPUESTAS = [
  ['Laura Gómez', 'Sí', '2', 'Vegetariana'],
  ['Familia Pérez', 'Sí', '4', '—'],
  ['Martín Ruiz', 'No', '—', '¡Felicidades!'],
  ['Ana y Juan', 'Sí', '2', 'Sin TACC'],
  ['Caro López', 'Sí', '1', '—'],
]

function Confirmaciones() {
  return (
    <section className="px-6 py-20 md:py-24 bg-[#fbf6f1]">
      <div className="max-w-5xl mx-auto">
        <Aparecer className="text-center max-w-2xl mx-auto mb-12">
          <Eyebrow>Sin perseguir a nadie</Eyebrow>
          <h2 className="font-play text-4xl md:text-5xl mb-5">Las confirmaciones, <em>en una planilla</em></h2>
          <p className="text-[#5d5248]">
            Tus invitados tocan “Confirmar asistencia”, completan un formulario simple y la respuesta queda guardada sola en una planilla de Google que compartimos con vos. Ves en todo momento quién viene, cuántos son y si tienen alguna restricción alimentaria. También la podés descargar como Excel.
          </p>
        </Aparecer>
        <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 items-center">
          <Aparecer className="bg-white rounded-3xl shadow-xl p-6 max-w-sm mx-auto w-full">
            <p className="text-xs uppercase tracking-[0.2em] text-[#b0745f] mb-1">Formulario</p>
            <p className="font-play text-xl mb-5">Confirmación de asistencia</p>
            {[['Nombre y apellido', 'Laura Gómez'], ['¿Vas a venir?', 'Sí, ¡ahí estaré!'], ['¿Cuántos son?', '2'], ['Restricción alimentaria', 'Vegetariana']].map(([p, r]) => (
              <div key={p} className="mb-4">
                <p className="text-xs text-[#5d5248] mb-1">{p}</p>
                <p className="border-b border-[#2f2925]/20 pb-1 text-sm">{r}</p>
              </div>
            ))}
            <div className="mt-6 bg-[#2f2925] text-white text-center text-sm rounded-full py-3">Enviar</div>
          </Aparecer>
          <Aparecer className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0f9d58] text-white text-sm">
              <span className="w-5 h-5 rounded bg-white/90 text-[#0f9d58] text-[10px] font-bold flex items-center justify-center">▦</span>
              Confirmaciones · Boda Sofi y Martín
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#f1f3f4] text-left text-[#5d5248]">
                    {['Nombre', 'Asiste', 'Personas', 'Comentario'].map((h) => <th key={h} className="px-4 py-2 font-medium whitespace-nowrap">{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {RESPUESTAS.map((fila) => (
                    <tr key={fila[0]} className="border-t border-[#e8eaed]">
                      {fila.map((c, i) => (
                        <td key={i} className={`px-4 py-2 whitespace-nowrap ${i === 1 ? (c === 'Sí' ? 'text-[#0f9d58] font-medium' : 'text-[#b3261e] font-medium') : ''}`}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 bg-[#f8f9fa] text-sm text-[#5d5248] border-t border-[#e8eaed]">
              Confirmados: <strong className="text-[#2f2925]">9 personas</strong> · se actualiza solo
            </div>
          </Aparecer>
        </div>
      </div>
    </section>
  )
}

function Paso({ n, titulo, texto }) {
  return (
    <Aparecer className="text-center">
      <p className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#f1d6c7] text-[#2f2925] font-play text-2xl flex items-center justify-center">{n}</p>
      <h3 className="font-play text-xl mb-2">{titulo}</h3>
      <p className="text-sm text-[#5d5248] max-w-xs mx-auto">{texto}</p>
    </Aparecer>
  )
}

export default function Landing() {
  return (
    <div className="bg-white font-jost" style={{ color: TINTA }}>
      <header className="absolute top-0 inset-x-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <p className="font-play italic text-xl">Invitaciones Digitales</p>
          <a href={linkWhatsApp()} target="_blank" rel="noreferrer" aria-label="Escribinos por WhatsApp" className="w-11 h-11 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-md hover:bg-[#1ebe5a]">
            <IconoWhatsApp className="w-6 h-6" />
          </a>
        </div>
      </header>

      <Portada />
      <Modelos />
      <ComoLlega />
      <Confirmaciones />

      <section className="px-6 py-20 md:py-24">
        <Aparecer className="text-center mb-14">
          <Eyebrow>Simple y rápido</Eyebrow>
          <h2 className="font-play text-4xl md:text-5xl">¿Cómo <em>funciona</em>?</h2>
        </Aparecer>
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <Paso n="1" titulo="Elegí el modelo" texto="Mirá los ejemplos y elegí el que más te guste para tu evento." />
          <Paso n="2" titulo="Mandanos tus datos" texto="Por WhatsApp: fecha, lugares, fotos, colores y lo que quieras incluir." />
          <Paso n="3" titulo="Compartí tu link" texto="Revisás la invitación, la ajustamos y te mandamos el link listo para compartir." />
        </div>
      </section>

      <section className="px-6 py-20 md:py-24 bg-[#2f2925] text-white">
        <Aparecer className="text-center mb-14">
          <Eyebrow claro>Todo en un solo lugar</Eyebrow>
          <h2 className="font-play text-4xl md:text-5xl">Qué <em>incluye</em></h2>
        </Aparecer>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-10 max-w-5xl mx-auto">
          {INCLUYE.map(([Icono, titulo, texto]) => (
            <Aparecer key={titulo} className="text-center">
              <span className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
                <Icono className="w-8 h-8 text-[#f1d6c7]" />
              </span>
              <h3 className="font-play text-lg md:text-xl mb-1">{titulo}</h3>
              <p className="text-sm text-white/70 max-w-xs mx-auto">{texto}</p>
            </Aparecer>
          ))}
        </div>
      </section>

      {PRECIOS.length > 0 && (
        <section className="px-6 py-20 md:py-24 bg-[#f6f2ec]">
          <Aparecer className="text-center mb-14">
            <h2 className="font-play text-4xl md:text-5xl">Precios</h2>
          </Aparecer>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {PRECIOS.map((p) => (
              <Aparecer key={p.modelo} className="bg-white rounded-2xl p-8 text-center shadow-sm">
                <h3 className="font-play text-2xl mb-2">{p.modelo}</h3>
                <p className="font-play text-4xl mb-3">{p.precio}</p>
                <p className="text-sm text-[#5d5248]">{p.detalle}</p>
              </Aparecer>
            ))}
          </div>
        </section>
      )}

      <section className="px-6 py-20 md:py-24 max-w-3xl mx-auto">
        <Aparecer className="text-center mb-12">
          <h2 className="font-play text-4xl md:text-5xl">Preguntas <em>frecuentes</em></h2>
        </Aparecer>
        <div className="space-y-3">
          {PREGUNTAS.map(([p, r]) => (
            <details key={p} className="group bg-[#fbf6f1] rounded-2xl px-6 py-5">
              <summary className="flex justify-between items-center gap-4 cursor-pointer list-none font-play text-lg">
                {p}
                <span className="shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#b0745f] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[#5d5248]">{r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 md:py-24 bg-gradient-to-b from-[#f6ebe1] to-[#fbf6f1] text-center">
        <Aparecer>
          <h2 className="font-play text-4xl md:text-5xl mb-5">¿Armamos <em>la tuya</em>?</h2>
          <p className="text-[#5d5248] mb-10">Escribinos y te contamos todo, sin compromiso.</p>
          <BotonWhatsApp>Escribir por WhatsApp</BotonWhatsApp>
        </Aparecer>
      </section>

      <footer className="py-8 text-center text-xs text-[#8a7a6a]">
        © {new Date().getFullYear()} Invitaciones Digitales
      </footer>
    </div>
  )
}
