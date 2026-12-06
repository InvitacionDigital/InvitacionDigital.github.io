import React, { useState } from 'react'
import Aparecer from '../../comun/Aparecer'
import BotonMusica from '../../comun/BotonMusica'
import BotonCopiar from '../../comun/BotonCopiar'
import useCuentaRegresiva from '../../comun/useCuentaRegresiva'
import { fechaCorta, fechaLarga } from '../../comun/fecha'
import * as I from '../../comun/Iconos'
import { linkWhatsApp } from '../../comun/contacto'
import {
  esBoda, encabezado, textoConfirmacion, textoRegalo, textoCanciones, todasLasFotos, imagenPortada,
} from '../../comun/textos'

// Modelo 2 "Moderno": foto a pantalla completa, tipografía serif y mucho aire.
// Secciones a todo el ancho que aparecen al hacer scroll, itinerario del día y collage de fotos.

const Etiqueta = ({ children, className = '' }) => (
  <p className={`font-jost text-[11px] uppercase tracking-[0.35em] ${className}`}>{children}</p>
)

const Boton = ({ href, children, claro = false }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className={`inline-block font-jost text-xs uppercase tracking-[0.25em] px-8 py-4 border transition-colors ${claro
      ? 'border-white text-white hover:bg-white hover:text-primary'
      : 'border-primary text-primary hover:bg-primary hover:text-white'}`}
  >
    {children}
  </a>
)

function Portada({ cfg }) {
  const [a, b] = cfg.nombres
  return (
    <header className="relative h-[100svh] min-h-[560px] max-h-[920px] w-full overflow-hidden text-white">
      <img src={imagenPortada(cfg)} alt="" className="absolute inset-0 w-full h-full object-cover object-[center_25%] animate-[acercar_12s_ease-out_forwards]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
      <div className="absolute bottom-0 inset-x-0 px-8 pb-20">
        <Etiqueta className="mb-5 opacity-90">{encabezado(cfg)}</Etiqueta>
        <h1 className="font-play italic text-6xl leading-[1.05]">
          {esBoda(cfg) ? <>{a}<br /><span className="not-italic font-corm text-5xl">&amp;</span> {b}</> : a}
        </h1>
        <div className="mt-6 flex items-center gap-4">
          <span className="h-px w-10 bg-white/70" />
          <p className="font-jost tracking-[0.3em] text-sm">{fechaCorta(cfg.fecha)}</p>
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-px h-10 bg-white/60 animate-pulse" />
    </header>
  )
}

function Frase({ frase }) {
  return (
    <Aparecer as="section" className="px-10 py-24 text-center">
      <p className="font-play text-6xl leading-none text-secondary">“</p>
      <p className="font-play italic text-2xl leading-relaxed text-primary">{frase.texto}</p>
      {frase.aclaracion && <p className="font-jost text-xs mt-8 text-primary/70 tracking-wide">{frase.aclaracion}</p>}
    </Aparecer>
  )
}

function Contador({ cfg }) {
  const faltan = useCuentaRegresiva(cfg.fecha)
  return (
    <section className="bg-primary text-white px-6 py-20 text-center">
      <Aparecer>
        <Etiqueta className="opacity-80 mb-3">{fechaLarga(cfg.fecha)}</Etiqueta>
        {faltan ? (
          <>
            <p className="font-play italic text-3xl mb-10">Faltan</p>
            <div className="grid grid-cols-4 max-w-sm mx-auto divide-x divide-white/30">
              {[[faltan.dias, 'días'], [faltan.horas, 'horas'], [faltan.minutos, 'min'], [faltan.segundos, 'seg']].map(([n, t]) => (
                <div key={t}>
                  <p className="font-play text-4xl tabular-nums">{String(n).padStart(2, '0')}</p>
                  <Etiqueta className="mt-2 opacity-70 tracking-[0.2em]">{t}</Etiqueta>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="font-play italic text-4xl">¡Llegó el gran día!</p>
        )}
      </Aparecer>
    </section>
  )
}

function Momento({ Icono, titulo, datos }) {
  const horario = datos.hora ? `${datos.hora} hs` : [datos.desde && `Desde ${datos.desde}`, datos.hasta && `hasta ${datos.hasta}`].filter(Boolean).join(' ')
  return (
    <Aparecer className="relative pl-16 pb-14 last:pb-0">
      <span className="absolute left-0 top-0 w-11 h-11 rounded-full bg-white border border-secondary flex items-center justify-center text-primary">
        <Icono className="w-6 h-6" />
      </span>
      <Etiqueta className="text-primary/60 mb-1">{horario}</Etiqueta>
      <h3 className="font-play text-3xl text-primary mb-3">{titulo}</h3>
      {datos.lugar && <p className="font-jost text-primary font-medium">{datos.lugar}</p>}
      <p className="font-jost text-primary/80 mb-5">{datos.direccion}</p>
      {datos.mapa && (
        <a href={datos.mapa} target="_blank" rel="noreferrer" className="font-jost text-xs uppercase tracking-[0.25em] text-primary border-b border-primary pb-1 inline-flex items-center gap-2">
          <I.Ubicacion className="w-4 h-4" /> Cómo llegar
        </a>
      )}
    </Aparecer>
  )
}

function Itinerario({ cfg }) {
  return (
    <section className="px-8 py-24 bg-[#faf9f7]">
      <Aparecer className="text-center mb-14">
        <Etiqueta className="text-primary/60 mb-3">Cuándo y dónde</Etiqueta>
        <h2 className="font-play italic text-4xl text-primary">El gran día</h2>
      </Aparecer>
      <div className="relative max-w-sm mx-auto">
        <span className="absolute left-[21px] top-4 bottom-4 w-px bg-secondary" />
        {cfg.ceremonia && <Momento Icono={I.Iglesia} titulo="Ceremonia" datos={cfg.ceremonia} />}
        <Momento Icono={I.Copas} titulo="Fiesta" datos={cfg.fiesta} />
      </div>
    </section>
  )
}

function Collage({ fotos }) {
  return (
    <section className="grid grid-cols-2 gap-1 bg-white">
      {fotos.map((f, i) => (
        <Aparecer key={f} className={i % 3 === 0 ? 'col-span-2' : ''}>
          <img src={f} alt="" loading="lazy" className={`w-full object-cover ${i % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}`} />
        </Aparecer>
      ))}
    </section>
  )
}

function Bloque({ Icono, etiqueta, titulo, children }) {
  return (
    <Aparecer as="section" className="px-10 py-20 text-center text-primary border-b border-secondary/40 last:border-0">
      <Icono className="w-12 h-12 mx-auto mb-6" />
      <Etiqueta className="text-primary/60 mb-3">{etiqueta}</Etiqueta>
      {titulo && <h2 className="font-play italic text-4xl mb-5">{titulo}</h2>}
      {children}
    </Aparecer>
  )
}

function Regalo({ cfg }) {
  const [abierto, setAbierto] = useState(false)
  const r = cfg.regalo
  return (
    <Bloque Icono={I.Regalo} etiqueta="Con cariño" titulo="Regalos">
      <p className="font-jost text-primary/80 leading-relaxed mb-8">{textoRegalo(cfg)}</p>
      {!abierto ? (
        <button onClick={() => setAbierto(true)} className="font-jost text-xs uppercase tracking-[0.25em] px-8 py-4 border border-primary hover:bg-primary hover:text-white">
          Ver datos
        </button>
      ) : (
        <div className="max-w-sm mx-auto font-jost divide-y divide-secondary/50 border-y border-secondary/50">
          {r.datos.map(([etiqueta, valor]) => <BotonCopiar key={etiqueta} etiqueta={etiqueta} valor={valor} />)}
        </div>
      )}
      {r.nota && <p className="font-jost text-sm text-primary/70 mt-8">{r.nota}</p>}
    </Bloque>
  )
}

export default function Moderno({ cfg }) {
  const fotos = todasLasFotos(cfg)
  return (
    <div className="w-full max-w-[560px] mx-auto bg-white shadow-2xl min-h-screen overflow-x-hidden">
      <style>{'@keyframes acercar { from { transform: scale(1.12) } to { transform: scale(1) } }'}</style>
      <Portada cfg={cfg} />
      {cfg.musica && <BotonMusica src={cfg.musica} className="bg-white/90 text-primary backdrop-blur" />}
      {cfg.frase && <Frase frase={cfg.frase} />}
      <Contador cfg={cfg} />
      <Itinerario cfg={cfg} />
      {fotos.length > 0 && <Collage fotos={fotos} />}
      <div>
        {cfg.dressCode && (
          <Bloque Icono={I.Percha} etiqueta="Dress code" titulo={cfg.dressCode.estilo}>
            {cfg.dressCode.nota && <p className="font-jost text-primary/80">{cfg.dressCode.nota}</p>}
          </Bloque>
        )}
        {cfg.canciones && (
          <Bloque Icono={I.Nota} etiqueta="Música" titulo="Playlist">
            <p className="font-jost text-primary/80 mb-8">{textoCanciones(cfg)}</p>
            <Boton href={cfg.canciones}>Sugerir canción</Boton>
          </Bloque>
        )}
        {cfg.regalo && <Regalo cfg={cfg} />}
      </div>
      {cfg.confirmacion && (
        <section className="bg-primary text-white px-10 py-24 text-center">
          <Aparecer>
            <I.Calendario className="w-12 h-12 mx-auto mb-6" />
            <h2 className="font-play italic text-4xl mb-5">¿Venís?</h2>
            <p className="font-jost opacity-90 mb-2">{textoConfirmacion(cfg)}</p>
            <p className="font-jost opacity-90 mb-10">
              Confirmá tu asistencia{cfg.confirmacion.hasta ? ` antes del ${cfg.confirmacion.hasta}` : ''}.
            </p>
            <Boton href={cfg.confirmacion.link} claro>Confirmar asistencia</Boton>
          </Aparecer>
        </section>
      )}
      <section className="px-10 py-24 text-center text-primary">
        <Aparecer>
          <I.Corazon className="w-10 h-10 mx-auto mb-6 text-secondary" />
          <p className="font-play italic text-5xl mb-4">¡Gracias!</p>
          <Etiqueta className="text-primary/60">Te esperamos</Etiqueta>
        </Aparecer>
      </section>
      <footer className="bg-footer text-center py-6 px-6">
        <a href={linkWhatsApp(cfg.vendedor)} className="font-jost text-white/80 text-[11px] tracking-wide">
          Invitaciones Digitales · <span className="font-medium text-white">¿Querés la tuya? Escribinos</span>
        </a>
      </footer>
    </div>
  )
}
