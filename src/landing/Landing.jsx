import React, { useState } from 'react'
import Aparecer from '../comun/Aparecer'
import { linkWhatsApp } from '../comun/contacto'
import * as I from '../comun/Iconos'

// Landing de venta: modelos con demos en vivo, cómo funciona, qué incluye y preguntas frecuentes.
// Para mostrar precios, completar PRECIOS (si queda vacío la sección no aparece).

const PRECIOS = []
// Ejemplo:
// const PRECIOS = [
//   { modelo: 'Clásico', precio: '$ 00.000', detalle: 'El diseño más elegido' },
//   { modelo: 'Moderno', precio: '$ 00.000', detalle: 'Fotos a pantalla completa' },
//   { modelo: 'Sobre', precio: '$ 00.000', detalle: 'Con animación de apertura' },
// ]

const MODELOS = [
  {
    id: 'clasico',
    nombre: 'Clásico',
    descripcion: 'Tarjetas con detalles dorados, íconos animados y el diseño de portada que elijas (por ejemplo, de Pinterest).',
    demos: { boda: 'boda-clasica', xv: 'xv-clasico', evento: 'evento-clasico' },
  },
  {
    id: 'moderno',
    nombre: 'Moderno',
    descripcion: 'Tu foto a pantalla completa, tipografía elegante, itinerario del día y collage de fotos.',
    demos: { boda: 'boda-moderna', xv: 'xv-moderno', evento: 'evento-moderno' },
  },
  {
    id: 'sobre',
    nombre: 'Sobre',
    descripcion: 'Se abre como un sobre con sello de cera y sigue en estilo papelería fina, con fotos tipo polaroid.',
    demos: { boda: 'boda-sobre', xv: 'xv-sobre', evento: 'evento-sobre' },
  },
]

const INCLUYE = [
  [I.Calendario, 'Confirmación de asistencia', 'Tus invitados confirman desde la invitación y vos ves la lista.'],
  [I.Ubicacion, 'Ubicación con un toque', 'Botón “Cómo llegar” que abre Google Maps.'],
  [I.Reloj, 'Cuenta regresiva', 'Los días, horas y minutos que faltan para el evento.'],
  [I.Nota, 'Música y playlist', 'Tu canción de fondo y un formulario para sugerir temas.'],
  [I.Regalo, 'Datos para regalos', 'Alias y CBU con botón para copiar.'],
  [I.Corazon, 'Tus fotos y colores', 'Todo personalizado: textos, paleta, fotos y dress code.'],
]

const PREGUNTAS = [
  ['¿Cómo la comparto?', 'Te damos un link propio (por ejemplo invitaciondigital.github.io/sofiymartin) para mandar por WhatsApp, Instagram o donde quieras. Al pegarlo se ve una vista previa con los nombres y la fecha.'],
  ['¿Sirve para otros eventos?', 'Sí. Además de casamientos y 15, hacemos invitaciones para cumpleaños, aniversarios, egresos, bautismos, baby showers o lo que quieras celebrar. Mirá el ejemplo en “Otros eventos”.'],
  ['¿Qué tengo que mandar?', 'Los datos del evento (fecha, horarios, lugares), las fotos que quieras usar, los colores y, si querés, la canción y los datos para regalos. Te pasamos una lista por WhatsApp.'],
  ['¿Puedo pedir cambios?', 'Sí. Antes de publicarla te la mostramos para que la revises y ajustemos lo que haga falta.'],
  ['¿Funciona en cualquier celular?', 'Sí, se abre en el navegador de cualquier celular o computadora, sin instalar nada.'],
]

function Celular({ slug, titulo }) {
  return (
    <div className="mx-auto w-[244px] h-[512px] rounded-[2.6rem] bg-neutral-900 p-[10px] shadow-2xl ring-1 ring-black/10">
      <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-white">
        <iframe
          src={`/${slug}/`}
          title={titulo}
          loading="lazy"
          className="absolute top-0 left-0 border-0 origin-top-left"
          style={{ width: 374, height: 820, transform: 'scale(0.6)' }}
        />
      </div>
    </div>
  )
}

function Modelos() {
  const [tipo, setTipo] = useState('boda')
  return (
    <section id="modelos" className="px-6 py-24 bg-[#f6f2ec]">
      <Aparecer className="text-center max-w-2xl mx-auto mb-10">
        <p className="font-jost text-xs uppercase tracking-[0.35em] text-[#8a7a6a] mb-3">Elegí tu estilo</p>
        <h2 className="font-play italic text-4xl md:text-5xl text-[#3b332c] mb-4">Tres modelos</h2>
        <p className="font-jost text-[#5d5248]">Son invitaciones reales funcionando: scrolleá y tocá adentro de cada celular.</p>
      </Aparecer>
      <div className="flex flex-wrap justify-center gap-2 mb-12 font-jost text-sm">
        {[['boda', 'Casamiento'], ['xv', '15 años'], ['evento', 'Otros eventos']].map(([id, texto]) => (
          <button
            key={id}
            onClick={() => setTipo(id)}
            className={`px-6 py-2.5 rounded-full border transition-colors ${tipo === id ? 'bg-[#3b332c] text-white border-[#3b332c]' : 'border-[#3b332c]/30 text-[#3b332c] hover:border-[#3b332c]'}`}
          >
            {texto}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-14 md:gap-8 max-w-5xl mx-auto">
        {MODELOS.map((m) => (
          <Aparecer key={m.id} className="text-center">
            <Celular key={`${m.id}-${tipo}`} slug={m.demos[tipo]} titulo={`Modelo ${m.nombre}`} />
            <h3 className="font-play text-2xl text-[#3b332c] mt-8 mb-2">{m.nombre}</h3>
            <p className="font-jost text-sm text-[#5d5248] max-w-xs mx-auto mb-4">{m.descripcion}</p>
            <a href={`/${m.demos[tipo]}/`} target="_blank" rel="noreferrer" className="font-jost text-xs uppercase tracking-[0.25em] text-[#3b332c] border-b border-[#3b332c] pb-1">
              Ver completa
            </a>
          </Aparecer>
        ))}
      </div>
    </section>
  )
}

function Paso({ n, titulo, texto }) {
  return (
    <Aparecer className="text-center">
      <p className="font-play italic text-5xl text-[#c4a484] mb-3">{n}</p>
      <h3 className="font-play text-xl text-[#3b332c] mb-2">{titulo}</h3>
      <p className="font-jost text-sm text-[#5d5248] max-w-xs mx-auto">{texto}</p>
    </Aparecer>
  )
}

const BotonWhatsApp = ({ children, claro = false }) => (
  <a
    href={linkWhatsApp()}
    target="_blank"
    rel="noreferrer"
    className={`inline-block font-jost text-sm uppercase tracking-[0.2em] px-8 py-4 rounded-full transition-colors ${claro ? 'bg-white text-[#3b332c] hover:bg-[#f6f2ec]' : 'bg-[#3b332c] text-white hover:bg-[#2a241f]'}`}
  >
    {children}
  </a>
)

export default function Landing() {
  return (
    <div className="bg-white text-[#3b332c] font-jost">
      <header className="absolute top-0 inset-x-0 z-10 px-6 py-5 flex items-center justify-between max-w-6xl mx-auto">
        <p className="font-play italic text-xl">Invitaciones Digitales</p>
        <a href={linkWhatsApp()} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-[0.2em] border border-[#3b332c]/40 rounded-full px-4 py-2 hover:bg-[#3b332c] hover:text-white">
          Contacto
        </a>
      </header>

      <section className="relative overflow-hidden px-6 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#f3e6da] blur-3xl opacity-70" />
        <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full bg-[#e7ece3] blur-3xl opacity-70" />
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <Aparecer className="text-center md:text-left">
            <p className="text-xs uppercase tracking-[0.35em] text-[#8a7a6a] mb-5">Casamientos · 15 años · Cumpleaños · Cualquier evento</p>
            <h1 className="font-play text-5xl md:text-6xl leading-[1.1] mb-6">
              Tu invitación, <em>lista para compartir</em> con un link
            </h1>
            <p className="text-lg text-[#5d5248] mb-10 max-w-md mx-auto md:mx-0">
              Diseñada con tus fotos y tus colores, con confirmación de asistencia, ubicación y cuenta regresiva. Se abre en cualquier celular.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <BotonWhatsApp>Quiero la mía</BotonWhatsApp>
              <a href="#modelos" className="inline-block text-sm uppercase tracking-[0.2em] px-8 py-4 rounded-full border border-[#3b332c]/40 hover:border-[#3b332c]">
                Ver modelos
              </a>
            </div>
          </Aparecer>
          <div className="relative h-[540px] hidden sm:block">
            <div className="absolute left-1/2 top-0 -translate-x-[95%] rotate-[-6deg] scale-90 opacity-95"><Celular slug="boda-sobre" titulo="Ejemplo Sobre" /></div>
            <div className="absolute left-1/2 top-4 -translate-x-[5%] rotate-[5deg]"><Celular slug="evento-moderno" titulo="Ejemplo Moderno" /></div>
          </div>
        </div>
      </section>

      <Modelos />

      <section className="px-6 py-24">
        <Aparecer className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.35em] text-[#8a7a6a] mb-3">Simple y rápido</p>
          <h2 className="font-play italic text-4xl md:text-5xl">¿Cómo funciona?</h2>
        </Aparecer>
        <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          <Paso n="1" titulo="Elegí el modelo" texto="Mirá los ejemplos y elegí el que más te guste para tu evento." />
          <Paso n="2" titulo="Mandanos tus datos" texto="Por WhatsApp: fecha, lugares, fotos, colores y lo que quieras incluir." />
          <Paso n="3" titulo="Recibí tu link" texto="Te mandamos la invitación para revisar y, cuando esté lista, el link para compartir." />
        </div>
      </section>

      <section className="px-6 py-24 bg-[#3b332c] text-white">
        <Aparecer className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.35em] text-white/60 mb-3">Todo en un solo lugar</p>
          <h2 className="font-play italic text-4xl md:text-5xl">Qué incluye</h2>
        </Aparecer>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-12 max-w-5xl mx-auto">
          {INCLUYE.map(([Icono, titulo, texto]) => (
            <Aparecer key={titulo} className="text-center">
              <Icono className="w-10 h-10 mx-auto mb-4 text-[#e0c9a6]" />
              <h3 className="font-play text-xl mb-2">{titulo}</h3>
              <p className="text-sm text-white/75 max-w-xs mx-auto">{texto}</p>
            </Aparecer>
          ))}
        </div>
      </section>

      {PRECIOS.length > 0 && (
        <section className="px-6 py-24 bg-[#f6f2ec]">
          <Aparecer className="text-center mb-14">
            <h2 className="font-play italic text-4xl md:text-5xl">Precios</h2>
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

      <section className="px-6 py-24 max-w-3xl mx-auto">
        <Aparecer className="text-center mb-12">
          <h2 className="font-play italic text-4xl md:text-5xl">Preguntas frecuentes</h2>
        </Aparecer>
        <div className="divide-y divide-[#3b332c]/15 border-y border-[#3b332c]/15">
          {PREGUNTAS.map(([p, r]) => (
            <details key={p} className="group py-5">
              <summary className="flex justify-between items-center cursor-pointer list-none font-play text-lg">
                {p}
                <span className="text-2xl text-[#8a7a6a] transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[#5d5248]">{r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 py-24 bg-[#f6f2ec] text-center">
        <Aparecer>
          <h2 className="font-play italic text-4xl md:text-5xl mb-5">¿Empezamos con la tuya?</h2>
          <p className="text-[#5d5248] mb-10">Escribinos y te contamos todo.</p>
          <BotonWhatsApp>Escribir por WhatsApp</BotonWhatsApp>
        </Aparecer>
      </section>

      <footer className="py-8 text-center text-xs text-[#8a7a6a]">
        © {new Date().getFullYear()} Invitaciones Digitales
      </footer>
    </div>
  )
}
