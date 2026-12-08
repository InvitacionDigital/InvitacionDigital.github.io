import React, { useEffect, useRef, useState } from 'react'
import Aparecer from '../comun/Aparecer'
import { linkWhatsApp, vendedorDeLaVisita } from '../comun/contacto'
import * as I from '../comun/Iconos'
import { MODELOS, CATEGORIAS, urlDemo, capturaDemo } from './categorias'

// Landing de venta: portada, categorías con demos, cómo se ve el link, cómo funciona,
// qué incluye y preguntas frecuentes.
// Para mostrar precios, completar PRECIOS (si queda vacío la sección no aparece).

const PRECIOS = []
// Ejemplo:
// const PRECIOS = [
//   { modelo: 'Clásico', precio: '$ 00.000', detalle: 'El diseño más elegido' },
//   { modelo: 'Moderno', precio: '$ 00.000', detalle: 'Fotos a pantalla completa' },
//   { modelo: 'Sobre', precio: '$ 00.000', detalle: 'Con animación de apertura' },
// ]

const TINTA = '#2f2925'
// WhatsApp del vendedor si se entró por su link (/v/<número>/); si no, el de siempre.
const VENDEDOR = vendedorDeLaVisita()
const CATEGORIAS_VISIBLES_EN_CELULAR = 3
const [BODA, XV] = CATEGORIAS

const INCLUYE = [
  [I.Corazon, '100% personalizable', 'Adaptada a tus gustos y necesidades: diseño, fotos, colores, textos y secciones.'],
  [I.Calendario, 'Confirmación de asistencia', 'Tus invitados completan un formulario y vos ves todas las respuestas en una planilla.'],
  [I.Ubicacion, 'Ubicación con un toque', 'Botón “Cómo llegar” que abre Google Maps.'],
  [I.Reloj, 'Cuenta regresiva', 'Los días, horas y minutos que faltan.'],
  [I.Nota, 'Música y playlist', 'Tu canción de fondo y sugerencias de temas.'],
  [I.Regalo, 'Datos para regalos', 'Alias y CBU con botón para copiar.'],
  [I.Rayo, 'Lista en 3 días hábiles', 'Te la entregamos a los 3 días hábiles de recibir tus datos.'],
  [I.Lapiz, 'Cambios y modificaciones', 'Pedinos los ajustes que necesites, antes y después de entregarla.'],
  [I.Escudo, 'Online hasta después del evento', 'Nos ocupamos de publicarla y mantenerla hasta después del evento.'],
]

const PREGUNTAS = [
  ['¿Puedo personalizarla?', 'Sí, 100%. Elegís el modelo y a partir de ahí la adaptamos a tu gusto: la portada con tu foto o con un diseño que te guste, los colores, las fotos, los textos y las secciones. Si querés algo especial que no está en los ejemplos, contanos y lo vemos juntos.'],
  ['¿Cómo confirman la asistencia?', 'Desde la invitación tocan “Confirmar asistencia” y se abre un formulario de Google: nombre, si van, un contacto, restricciones alimentarias y un mensaje para ustedes. Cada respuesta queda registrada en una planilla de Google que compartimos con vos, así ves quién confirmó desde el celular o la compu (y la podés descargar como Excel).'],
  ['¿Y las canciones?', 'Si querés, sumamos un botón para que los invitados sugieran temas para la fiesta. Las sugerencias quedan en la misma planilla.'],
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

// Botones: mayúsculas espaciadas. El principal relleno; el secundario claro con borde fino.
const BOTON = 'inline-flex items-center justify-center gap-2 rounded-full px-10 py-[1.15rem] font-inter text-[0.78rem] font-bold uppercase tracking-[0.16em] transition-colors'
const BOTON_PRINCIPAL = 'bg-[#b0745f] text-white shadow-[0_10px_24px_-8px_rgba(176,116,95,0.6)] hover:bg-[#9c6451]'
const BOTON_SECUNDARIO = 'bg-transparent text-[#3d3530] border border-[#2f2925]/20 hover:bg-white/60'
const BOTON_OSCURO = 'bg-[#2f2925] text-white shadow-[0_10px_24px_-8px_rgba(47,41,37,0.55)] hover:bg-black'

// Botón de contacto (abre WhatsApp). Con ícono chiquito salvo que se pida sin.
const BotonContacto = ({ children, claro = false, sinIcono = false, className = '' }) => (
  <a href={linkWhatsApp(VENDEDOR)} target="_blank" rel="noreferrer" className={`${BOTON} ${claro ? BOTON_SECUNDARIO : BOTON_OSCURO} ${className}`}>
    {!sinIcono && <IconoWhatsApp className="w-4 h-4 opacity-70" />}
    {children}
  </a>
)

const BotonModelos = ({ className = '' }) => (
  <a href="#modelos" className={`${BOTON} ${BOTON_PRINCIPAL} ${className}`}>Ver modelos</a>
)

const MENU = [['#modelos', 'Modelos'], ['#como-funciona', 'Cómo funciona'], ['#incluye', 'Qué incluye'], ['#preguntas', 'Preguntas']]

function Encabezado() {
  return (
    <header className="sticky top-0 z-30 bg-[#fdfaf7]/95 backdrop-blur border-b border-b-[#2f2925]/10 shadow-[0_6px_24px_-18px_rgba(47,41,37,0.5)]">
      <div className="max-w-6xl mx-auto px-6 py-2 md:py-3 grid grid-cols-[auto_1fr_auto] items-center gap-6">
        <a href="/" aria-label="Invitaciones Digitales">
          <img src="/logo.png" alt="Invitaciones Digitales" className="h-11 md:h-[64px] w-auto" />
        </a>
        <nav className="hidden md:flex justify-center gap-8">
          {MENU.map(([href, texto]) => (
            <a key={href} href={href} className="font-inter text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#2f2925] hover:text-[#b0745f] transition-colors">
              {texto}
            </a>
          ))}
        </nav>
        <BotonContacto sinIcono className="col-start-3 !px-5 !py-3 md:!px-6 md:!py-3.5 !text-[0.68rem] md:!text-[0.75rem]">Pedí la tuya</BotonContacto>
      </div>
    </header>
  )
}

const Eyebrow = ({ children, claro = false }) => (
  <p className={`font-inter text-xs font-semibold uppercase tracking-[0.14em] mb-4 ${claro ? 'text-white/60' : 'text-[#a26a55]'}`}>{children}</p>
)

// Celular con una invitación real adentro. El iframe se dibuja a 374 px de ancho (como un
// celular de verdad) y se achica para llenar exactamente la pantalla del dibujo. Mientras carga
// se ve la captura fija de la demo, así nunca aparece una pantalla vacía.
function Celular({ src, poster, titulo, escala = 1 }) {
  const [cargado, setCargado] = useState(false)
  // Muestra la invitación recién cuando dibujó algo; si no carga (p. ej. un error de red),
  // queda la captura fija en vez de una pantalla en blanco.
  const mostrarSiCargo = (iframe, intentos = 10) => {
    let dibujo = true
    try {
      dibujo = iframe.contentDocument?.getElementById('root')?.childElementCount > 0
    } catch {
      // otro origen: no se puede revisar, se muestra igual
    }
    if (dibujo) setTimeout(() => setCargado(true), 300)
    else if (intentos > 0) setTimeout(() => mostrarSiCargo(iframe, intentos - 1), 500)
  }
  const anchoPantalla = 244 * escala - 20
  const altoPantalla = 512 * escala - 20
  const reduccion = anchoPantalla / 374
  return (
    <div className="mx-auto rounded-[2.6rem] bg-neutral-900 p-[10px] shadow-2xl ring-1 ring-black/10" style={{ width: 244 * escala, height: 512 * escala }}>
      <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#f6f2ec]">
        {/* Se saca al cargar: la invitación tiene fondo transparente y si no se vería detrás al scrollear */}
        {!cargado && <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover object-top" onError={(e) => { e.currentTarget.style.display = 'none' }} />}
        <iframe
          src={src}
          title={titulo}
          loading="lazy"
          onLoad={(e) => mostrarSiCargo(e.currentTarget)}
          className={`absolute top-0 left-0 border-0 origin-top-left bg-white ${cargado ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: 374, height: altoPantalla / reduccion, transform: `scale(${reduccion})` }}
        />
      </div>
    </div>
  )
}

// Celular con la captura fija de una demo (sin scroll ni carga): para la portada.
function Captura({ src, alt, className = '' }) {
  return (
    <div className={`rounded-[2rem] md:rounded-[2.6rem] bg-neutral-900 p-[6px] md:p-[9px] shadow-2xl ring-1 ring-black/10 ${className}`}>
      <img src={src} alt={alt} className="block w-full aspect-[375/812] object-cover object-top rounded-[1.6rem] md:rounded-[2.1rem] bg-[#f6f2ec]" />
    </div>
  )
}

// Links de ejemplo para el carrusel de "Así les llega". La imagen es la og.jpg que el build genera
// para cada demo (scripts/og.mjs) y el título es su compartir.titulo, así coincide con lo que muestra
// WhatsApp. El mensaje imita lo que escribe quien la manda.
const DEMOS = import.meta.glob('../../invitaciones/{boda,xv}-*/invitacion.json', { eager: true, import: 'default' })
const tituloDe = (slug) => DEMOS[`../../invitaciones/${slug}/invitacion.json`]?.compartir?.titulo
const LINKS = [
  { slug: 'boda-clasica', modelo: 'Clásico', evento: 'Casamiento', mensaje: '¡Hola! Les mandamos la invitación a nuestro casamiento 💍', link: 'sofiymartin', hora: '19:42' },
  { slug: 'xv-moderno', modelo: 'Moderno', evento: '15 años', mensaje: '¡Hola! Te paso la invitación a mis 15, no podés faltar 🎉', link: 'mis15cata', hora: '21:05' },
  { slug: 'boda-sobre', modelo: 'Sobre', evento: 'Casamiento', mensaje: 'Les llegó un sobre 💌 Ábranlo para ver todos los detalles', link: 'sofiymartin', hora: '10:18' },
  { slug: 'xv-clasico', modelo: 'Clásico', evento: '15 años', mensaje: '¡Holaa! Acá está la invitación a mi fiesta de 15 💃', link: 'mis15cata', hora: '18:30' },
  { slug: 'boda-moderna', modelo: 'Moderno', evento: 'Casamiento', mensaje: 'Les compartimos la invitación a nuestro casamiento. ¡Confirmen asistencia! 🥂', link: 'sofiymartin', hora: '20:11' },
  { slug: 'xv-sobre', modelo: 'Sobre', evento: '15 años', mensaje: 'Te mandé algo especial 💌 Tocá el link para abrirlo', link: 'mis15cata', hora: '12:47' },
]

// Vista previa de un link en WhatsApp, como la ven los invitados.
function MensajeWhatsApp({ ejemplo, perezosa }) {
  return (
    <div className="w-full max-w-sm bg-[#d9fdd3] rounded-2xl rounded-tr-sm shadow-lg overflow-hidden text-left p-1.5">
      <div className="bg-[#cdeec6] rounded-xl overflow-hidden">
        <img
          src={`/${ejemplo.slug}/og.jpg`}
          alt={`Vista previa del link del modelo ${ejemplo.modelo}`}
          loading={perezosa ? 'lazy' : undefined}
          className="w-full aspect-[1200/630] object-cover bg-[#e7e0d6]"
        />
        <div className="px-3 py-2">
          <p className="font-semibold text-sm text-[#111b21] leading-snug">{tituloDe(ejemplo.slug)}</p>
          <p className="text-xs text-[#54656f] mt-0.5">Entrá para ver la invitación y confirmar asistencia</p>
          <p className="text-xs text-[#54656f] mt-0.5">invitaciondigital.github.io</p>
        </div>
      </div>
      <p className="px-2 pt-2 pb-1 text-sm text-[#111b21]">
        {ejemplo.mensaje}
        <span className="block text-[#027eb5] break-all">invitaciondigital.github.io/{ejemplo.link}</span>
        <span className="block text-right text-[10px] text-[#667781] -mt-1">{ejemplo.hora} ✓✓</span>
      </p>
    </div>
  )
}

// Carrusel de links: avanza solo, se puede deslizar con el dedo o pasar con las flechas.
// Se frena mientras el mouse está encima o después de que la persona lo toca.
function CarruselLinks() {
  const ref = useRef(null)
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)

  const irA = (i) => {
    const el = ref.current
    if (el) el.scrollTo({ left: ((i + LINKS.length) % LINKS.length) * el.clientWidth, behavior: 'smooth' })
  }

  useEffect(() => {
    if (pausado) return
    const id = setInterval(() => irA(actual + 1), 4500)
    return () => clearInterval(id)
  }, [actual, pausado])

  const alDeslizar = () => {
    const el = ref.current
    if (el) setActual(Math.round(el.scrollLeft / el.clientWidth))
  }

  const flecha = 'w-10 h-10 rounded-full bg-white text-[#2f2925] shadow-md flex items-center justify-center hover:bg-[#f1d6c7] transition-colors'
  const ejemplo = LINKS[actual]

  return (
    <div onMouseEnter={() => setPausado(true)} onMouseLeave={() => setPausado(false)} onTouchStart={() => setPausado(true)}>
      <div
        className="rounded-3xl py-6 md:py-8 bg-[#efeae2] shadow-inner"
        style={{ backgroundImage: 'radial-gradient(#e2dccf 1px, transparent 1px)', backgroundSize: '14px 14px' }}
      >
        <div ref={ref} onScroll={alDeslizar} className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LINKS.map((e, i) => (
            <div key={e.slug} className="w-full shrink-0 snap-center flex justify-center items-start px-6 md:px-8">
              <MensajeWhatsApp ejemplo={e} perezosa={i > 0} />
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 mt-5">
        <button type="button" aria-label="Link anterior" onClick={() => { setPausado(true); irA(actual - 1) }} className={flecha}>‹</button>
        <div className="text-center">
          <p className="font-play text-lg leading-tight">Modelo {ejemplo.modelo}</p>
          <p className="font-inter text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#a26a55] mt-1">{ejemplo.evento}</p>
          <div className="flex justify-center gap-2 mt-3">
            {LINKS.map((e, i) => (
              <button
                key={e.slug}
                type="button"
                aria-label={`Ver link ${i + 1}`}
                onClick={() => { setPausado(true); irA(i) }}
                className={`h-2 rounded-full transition-all ${i === actual ? 'w-6 bg-[#b0745f]' : 'w-2 bg-[#d9c4b8] hover:bg-[#c9a593]'}`}
              />
            ))}
          </div>
        </div>
        <button type="button" aria-label="Link siguiente" onClick={() => { setPausado(true); irA(actual + 1) }} className={flecha}>›</button>
      </div>
    </div>
  )
}

function Portada() {
  return (
    <section className="relative overflow-hidden bg-[#f6ebe1] px-6 pt-10 pb-12 md:pt-16 md:pb-20">
      <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#ecc9b6] blur-3xl opacity-50" />
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#fbf6f1] blur-3xl" />
      <div className="relative max-w-6xl mx-auto grid md:grid-cols-[1fr_1.15fr] gap-8 md:gap-6 items-center">
        <Aparecer className="text-center md:text-left">
          <Eyebrow>Invitaciones digitales</Eyebrow>
          <h1 className="font-play text-[2.5rem] md:text-[4.2rem] leading-[1.05] mb-5">
            Tu invitación está <em className="text-[#b0745f] whitespace-nowrap">a un clic</em> de distancia.
          </h1>
          <p className="text-base md:text-lg text-[#5d5248] max-w-md mx-auto md:mx-0">
            Invitaciones 100% personalizables para casamientos, 15 años, cumpleaños y cualquier celebración. Con tus fotos, tus colores y confirmación de asistencia.
          </p>
          <div className="hidden md:flex gap-4 mt-10">
            <BotonModelos />
            <BotonContacto claro sinIcono>Consultar</BotonContacto>
          </div>
        </Aparecer>

        {/* Tres demos en abanico: capturas fijas, cargan al instante */}
        <div className="relative h-[330px] md:h-[540px] w-full max-w-[360px] md:max-w-[560px] mx-auto">
          <Captura src={capturaDemo(XV, 'clasico')} alt="Ejemplo de invitación de 15 años" className="absolute left-0 top-8 md:top-14 w-[132px] md:w-[210px] -rotate-[8deg]" />
          <Captura src={capturaDemo(BODA, 'moderno')} alt="Ejemplo de invitación moderna" className="absolute right-0 top-8 md:top-14 w-[132px] md:w-[210px] rotate-[8deg]" />
          <Captura src={capturaDemo(BODA, 'clasico')} alt="Ejemplo de invitación de casamiento" className="absolute left-1/2 -translate-x-1/2 top-0 w-[150px] md:w-[250px] z-10" />
        </div>

        <div className="md:hidden flex flex-col items-center gap-3">
          <BotonModelos className="w-full max-w-xs" />
          <BotonContacto claro sinIcono className="w-full max-w-xs">Consultar</BotonContacto>
        </div>
      </div>
    </section>
  )
}

// Franja con los tipos de evento.
function Eventos() {
  return (
    <div className="bg-[#2f2925] text-[#f1d6c7] px-6 py-5">
      <p className="max-w-5xl mx-auto text-center font-play italic text-base md:text-xl leading-relaxed">
        {CATEGORIAS.slice(0, -1).map((c) => c.nombre).join(' · ')} · y más
      </p>
    </div>
  )
}

function Modelos() {
  const [categoria, setCategoria] = useState(CATEGORIAS[0])
  const [verMas, setVerMas] = useState(false)
  return (
    <section id="modelos" className="px-6 py-20 md:py-24 bg-[#f6f2ec] scroll-mt-20 md:scroll-mt-24">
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
            <Celular key={`${m.id}-${categoria.id}`} src={urlDemo(categoria, m.id)} poster={capturaDemo(categoria, m.id)} titulo={`Modelo ${m.nombre}`} />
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
          <h2 className="font-play text-4xl md:text-5xl mb-5">Un link que <em className="text-[#b0745f]">destaca</em></h2>
          <p className="text-[#5d5248] mb-4">
            Pegás tu link en WhatsApp y aparece una tarjeta con los nombres, la fecha y el diseño de tu invitación. Cada modelo tiene la suya.
          </p>
          <p className="text-[#5d5248]">Lo podés mandar por mensaje, a grupos, o compartirlo en Instagram y Facebook.</p>
        </Aparecer>
        {/* min-w-0: sin esto la celda del grid se estira al ancho de todos los links juntos y la página desborda en el celular */}
        <Aparecer className="min-w-0">
          <CarruselLinks />
        </Aparecer>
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

// Pie: logo y descripción a la izquierda, columnas de links a la derecha.
function Pie() {
  const titulo = 'font-inter text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-white/45 mb-6'
  const link = 'font-inter text-sm font-medium text-white/90 hover:text-[#e0b9a6] transition-colors'
  return (
    <footer className="bg-[#352d29] text-white px-6 pt-16 md:pt-20 pb-8">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr] gap-x-6 gap-y-12 md:gap-10">
        <div className="col-span-2 md:col-span-1">
          <img src="/logo.png" alt="Invitaciones Digitales" loading="lazy" className="h-24 md:h-28 w-auto brightness-125" />
          <p className="font-inter text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#c9a593] mt-4">Invitaciones Digitales</p>
          <p className="font-inter text-[0.95rem] leading-relaxed text-white/70 mt-5 max-w-sm">
            Invitaciones 100% personalizables para casamientos, 15 años y cualquier celebración. Con tus fotos, tus colores y confirmación de asistencia.
          </p>
          <a href={linkWhatsApp(VENDEDOR)} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="inline-flex mt-6 w-9 h-9 rounded-full bg-[#25d366] text-white items-center justify-center hover:scale-105 transition-transform">
            <IconoWhatsApp className="w-5 h-5" />
          </a>
        </div>
        <nav>
          <p className={titulo}>Navegación</p>
          <ul className="space-y-4">
            {MENU.map(([href, texto]) => <li key={href}><a href={href} className={link}>{texto}</a></li>)}
          </ul>
        </nav>
        <nav>
          <p className={titulo}>Eventos</p>
          <ul className="space-y-4">
            {CATEGORIAS.filter((c) => ['boda', 'xv', 'cumple', 'bautismo', 'evento'].includes(c.id)).map((c) => (
              <li key={c.id}><a href="#modelos" className={link}>{c.nombre}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="max-w-6xl mx-auto mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-2 justify-between font-inter text-xs text-white/45">
        <p>© {new Date().getFullYear()} Invitaciones Digitales</p>
      </div>
    </footer>
  )
}

export default function Landing() {
  return (
    <div className="bg-white font-jost" style={{ color: TINTA }}>
      <Encabezado />

      <Portada />
      <Eventos />
      <Modelos />
      <ComoLlega />

      <section id="como-funciona" className="px-6 py-20 md:py-24 scroll-mt-20 md:scroll-mt-24">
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

      <section id="incluye" className="px-6 py-20 md:py-24 bg-[#2f2925] text-white scroll-mt-20 md:scroll-mt-24">
        <Aparecer className="text-center mb-14">
          <Eyebrow claro>Todo en un solo lugar</Eyebrow>
          <h2 className="font-play text-4xl md:text-5xl">Qué <em>incluye</em></h2>
        </Aparecer>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 md:gap-x-10 gap-y-10 max-w-5xl mx-auto">
          {INCLUYE.map(([Icono, titulo, texto], i) => (
            // En el celular van de a dos: si sobra uno al final, ocupa toda la fila y queda centrado.
            <Aparecer key={titulo} className={`text-center ${INCLUYE.length % 2 && i === INCLUYE.length - 1 ? 'col-span-2 md:col-span-1' : ''}`}>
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

      <section id="preguntas" className="px-6 py-20 md:py-24 max-w-3xl mx-auto scroll-mt-20 md:scroll-mt-24">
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
          <BotonContacto>Escribinos</BotonContacto>
        </Aparecer>
      </section>

      <Pie />
    </div>
  )
}
