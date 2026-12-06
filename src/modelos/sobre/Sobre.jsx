import React, { useRef, useState } from 'react'
import Aparecer from '../../comun/Aparecer'
import BotonMusica from '../../comun/BotonMusica'
import BotonCopiar from '../../comun/BotonCopiar'
import useCuentaRegresiva from '../../comun/useCuentaRegresiva'
import { fechaLarga } from '../../comun/fecha'
import * as I from '../../comun/Iconos'
import { linkWhatsApp } from '../../comun/contacto'
import {
  esBoda, encabezado, nombresJuntos, textoConfirmacion, textoRegalo, textoCanciones, todasLasFotos, imagenPortada,
} from '../../comun/textos'

// Modelo 3 "Sobre": la invitación empieza como un sobre cerrado con sello de cera.
// Al tocarlo se abre (y arranca la música) y sigue en estilo papelería fina.
// Con /<slug>/#abierto se saltea el sobre (sirve para capturas y para la landing).

const PAPEL = '#fbf8f3'

function Sello({ cfg, onClick }) {
  const iniciales = cfg.nombres.map((n) => n[0]).join(esBoda(cfg) ? '&' : '')
  return (
    <button
      onClick={onClick}
      aria-label="Abrir invitación"
      className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30 w-20 h-20 rounded-full bg-golden text-white shadow-[0_4px_10px_rgba(0,0,0,0.35),inset_0_-3px_6px_rgba(0,0,0,0.25),inset_0_3px_6px_rgba(255,255,255,0.3)] flex items-center justify-center font-vibes text-2xl tracking-tight animate-[latido_2.4s_ease-in-out_infinite]"
    >
      <span className="absolute inset-[6px] rounded-full border border-white/40" />
      {iniciales}
    </button>
  )
}

// Fases: cerrado → abriendo (solapa y tarjeta animadas) → abierto (se ve la invitación).
function SobreCerrado({ cfg, fase, onAbrir }) {
  const abriendo = fase === 'abriendo'
  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-10 transition-opacity duration-700 ${abriendo ? 'opacity-0 delay-[1600ms] pointer-events-none' : ''}`}
      style={{ background: `radial-gradient(circle at 50% 40%, ${PAPEL}, color-mix(in srgb, var(--c-claro) 35%, ${PAPEL}))` }}
    >
      <div className="text-center text-primary">
        <p className="font-corm uppercase tracking-[0.4em] text-xs mb-2">{encabezado(cfg)}</p>
        <p className="font-vibes text-5xl">{nombresJuntos(cfg, '&')}</p>
      </div>

      <div className="relative w-[300px] h-[200px] [perspective:900px]">
        {/* Fondo del sobre */}
        <div className="absolute inset-0 rounded-md bg-secondary shadow-2xl" />
        {/* Tarjeta que sale */}
        <div
          className={`absolute left-4 right-4 top-3 h-[170px] bg-white rounded shadow-md flex flex-col items-center justify-center text-primary transition-transform duration-[900ms] ease-out ${abriendo ? '-translate-y-28 delay-500' : ''}`}
          style={{ zIndex: abriendo ? 15 : 5 }}
        >
          <p className="font-vibes text-3xl">{nombresJuntos(cfg, '&')}</p>
          <p className="font-corm italic text-sm mt-1">{fechaLarga(cfg.fecha)}</p>
        </div>
        {/* Bolsillo delantero */}
        <div className="absolute inset-0 z-20 rounded-md bg-secondary brightness-110" style={{ clipPath: 'polygon(0 0, 50% 52%, 100% 0, 100% 100%, 0 100%)' }} />
        <div className="absolute inset-0 z-20 rounded-md bg-black/5" style={{ clipPath: 'polygon(0 100%, 50% 52%, 100% 100%)' }} />
        {/* Solapa */}
        <div
          className={`absolute inset-x-0 top-0 h-[115px] origin-top transition-transform duration-700 ease-in-out bg-secondary brightness-95 [backface-visibility:hidden] ${abriendo ? '[transform:rotateX(180deg)]' : ''}`}
          style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)', zIndex: abriendo ? 1 : 25 }}
        />
        {!abriendo && <Sello cfg={cfg} onClick={onAbrir} />}
      </div>

      <p className={`font-corm italic text-primary text-lg transition-opacity ${abriendo ? 'opacity-0' : 'animate-pulse'}`}>
        Tocá el sello para abrir
      </p>
    </div>
  )
}

const Titulo = ({ children }) => <h2 className="font-vibes text-5xl text-primary mb-4">{children}</h2>
const Divisor = () => <I.Separador className="w-48 mx-auto my-14 text-secondary" />

const Enlace = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="inline-block mt-6 font-corm uppercase tracking-[0.3em] text-sm text-primary border border-primary rounded-full px-7 py-3 hover:bg-primary hover:text-white transition-colors">
    {children}
  </a>
)

function Portada({ cfg }) {
  return (
    <header className="pt-16 px-8 text-center text-primary">
      <p className="font-corm uppercase tracking-[0.4em] text-xs mb-10">{encabezado(cfg)}</p>
      <div className="relative w-[250px] h-[340px] mx-auto">
        <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full border border-secondary" />
        <img src={imagenPortada(cfg)} alt="" className="relative w-full h-full object-cover rounded-t-full" />
      </div>
      <h1 className="font-vibes text-6xl mt-12 leading-tight">{nombresJuntos(cfg, '&')}</h1>
      <p className="font-corm italic text-xl mt-4 first-letter:uppercase">{fechaLarga(cfg.fecha, true)}</p>
    </header>
  )
}

function Contador({ cfg }) {
  const faltan = useCuentaRegresiva(cfg.fecha)
  return (
    <Aparecer className="mx-8 border-4 border-double border-secondary py-8 text-center text-primary">
      {faltan ? (
        <>
          <p className="font-corm uppercase tracking-[0.35em] text-xs mb-4">Faltan</p>
          <div className="flex justify-center items-baseline gap-3 font-corm">
            {[[faltan.dias, 'días'], [faltan.horas, 'hs'], [faltan.minutos, 'min'], [faltan.segundos, 'seg']].map(([n, t], i) => (
              <React.Fragment key={t}>
                {i > 0 && <span className="text-secondary">·</span>}
                <span><span className="text-4xl tabular-nums">{n}</span> <span className="italic">{t}</span></span>
              </React.Fragment>
            ))}
          </div>
        </>
      ) : (
        <p className="font-vibes text-4xl">¡Llegó el gran día!</p>
      )}
    </Aparecer>
  )
}

function Lugar({ Icono, titulo, datos }) {
  const horario = datos.hora ? `${datos.hora} hs` : [datos.desde && `Desde ${datos.desde}`, datos.hasta && `hasta ${datos.hasta}`].filter(Boolean).join(' ')
  return (
    <Aparecer className="mx-8 mb-8 bg-white border border-secondary/60 p-2 shadow-sm">
      <div className="border border-secondary/60 px-6 py-10 text-center text-primary">
        <Icono className="w-12 h-12 mx-auto mb-4 text-golden" />
        <Titulo>{titulo}</Titulo>
        {datos.lugar && <p className="font-corm text-2xl font-semibold">{datos.lugar}</p>}
        <p className="font-corm text-xl">{datos.direccion}</p>
        <p className="font-corm italic text-xl mt-3">{horario}</p>
        {datos.mapa && <Enlace href={datos.mapa}>Ver ubicación</Enlace>}
      </div>
    </Aparecer>
  )
}

function Polaroids({ fotos }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 px-8">
      {fotos.map((f, i) => (
        <Aparecer key={f}>
          <div className={`bg-white p-2 pb-8 shadow-lg ${i % 2 ? 'rotate-3 translate-y-4' : '-rotate-2'}`}>
            <img src={f} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover" />
          </div>
        </Aparecer>
      ))}
    </div>
  )
}

function Seccion({ Icono, titulo, children }) {
  return (
    <Aparecer as="section" className="px-10 text-center text-primary">
      <Icono className="w-11 h-11 mx-auto mb-3 text-golden" />
      <Titulo>{titulo}</Titulo>
      {children}
    </Aparecer>
  )
}

function Regalo({ cfg }) {
  const [abierto, setAbierto] = useState(false)
  return (
    <Seccion Icono={I.Regalo} titulo="Regalos">
      <p className="font-corm text-xl leading-relaxed">{textoRegalo(cfg)}</p>
      {abierto ? (
        <div className="mt-6 max-w-xs mx-auto font-corm text-lg divide-y divide-secondary/50 border-y border-secondary/50">
          {cfg.regalo.datos.map(([e, v]) => <BotonCopiar key={e} etiqueta={e} valor={v} />)}
        </div>
      ) : (
        <button onClick={() => setAbierto(true)} className="mt-6 font-corm uppercase tracking-[0.3em] text-sm border border-primary rounded-full px-7 py-3 hover:bg-primary hover:text-white">
          Ver datos
        </button>
      )}
      {cfg.regalo.nota && <p className="font-corm italic text-lg mt-6">{cfg.regalo.nota}</p>}
    </Seccion>
  )
}

export default function Sobre({ cfg }) {
  const [fase, setFase] = useState(() => (window.location.hash === '#abierto' ? 'abierto' : 'cerrado'))
  const musica = useRef(null)
  const fotos = todasLasFotos(cfg)

  const abrir = () => {
    musica.current?.reproducir() // dentro del clic, así el navegador deja reproducir
    setFase('abriendo')
    setTimeout(() => setFase('abierto'), 2400)
  }

  return (
    <div className="min-h-screen" style={{ background: PAPEL }}>
      <style>{'@keyframes latido { 0%,100% { transform: translate(-50%,-50%) scale(1) } 50% { transform: translate(-50%,-50%) scale(1.07) } }'}</style>
      {fase !== 'abierto' && <SobreCerrado cfg={cfg} fase={fase} onAbrir={abrir} />}
      {cfg.musica && <BotonMusica ref={musica} src={cfg.musica} className="bg-primary text-white" />}

      <main className="max-w-[520px] mx-auto pb-16" style={{ background: PAPEL }}>
        <Portada cfg={cfg} />
        <Divisor />
        {cfg.frase && (
          <Aparecer className="px-10 text-center text-primary">
            <p className="font-corm italic text-2xl leading-relaxed">{cfg.frase.texto}</p>
            {cfg.frase.aclaracion && <p className="font-corm text-base mt-6 opacity-80">{cfg.frase.aclaracion}</p>}
          </Aparecer>
        )}
        {cfg.frase && <Divisor />}
        <Contador cfg={cfg} />
        <Divisor />
        {cfg.ceremonia && <Lugar Icono={I.Iglesia} titulo="Ceremonia" datos={cfg.ceremonia} />}
        <Lugar Icono={I.Copas} titulo="Fiesta" datos={cfg.fiesta} />
        {fotos.length > 0 && <><Divisor /><Polaroids fotos={fotos} /></>}
        {cfg.dressCode && (
          <><Divisor />
            <Seccion Icono={I.Percha} titulo="Dress code">
              <p className="font-corm text-2xl">{cfg.dressCode.estilo}</p>
              {cfg.dressCode.nota && <p className="font-corm italic text-lg mt-2">{cfg.dressCode.nota}</p>}
            </Seccion>
          </>
        )}
        {cfg.canciones && (
          <><Divisor />
            <Seccion Icono={I.Nota} titulo="Música">
              <p className="font-corm text-xl">{textoCanciones(cfg)}</p>
              <Enlace href={cfg.canciones}>Sugerir canción</Enlace>
            </Seccion>
          </>
        )}
        {cfg.regalo && <><Divisor /><Regalo cfg={cfg} /></>}
        {cfg.confirmacion && (
          <><Divisor />
            <Aparecer className="mx-8 bg-primary text-white text-center px-8 py-14 rounded-t-full">
              <I.Calendario className="w-11 h-11 mx-auto mb-3" />
              <h2 className="font-vibes text-5xl mb-4">¿Venís?</h2>
              <p className="font-corm text-xl">{textoConfirmacion(cfg)}</p>
              <p className="font-corm italic text-lg">
                Confirmá tu asistencia{cfg.confirmacion.hasta ? ` antes del ${cfg.confirmacion.hasta}` : ''}
              </p>
              <a href={cfg.confirmacion.link} target="_blank" rel="noreferrer" className="inline-block mt-8 font-corm uppercase tracking-[0.3em] text-sm bg-white text-primary rounded-full px-7 py-3">
                Confirmar
              </a>
            </Aparecer>
          </>
        )}
        <Aparecer className="text-center text-primary mt-16">
          <p className="font-vibes text-6xl">¡Gracias!</p>
          <p className="font-corm uppercase tracking-[0.4em] text-xs mt-3">{nombresJuntos(cfg, '&')}</p>
        </Aparecer>
      </main>
      <footer className="bg-footer text-center py-6 px-6">
        <a href={linkWhatsApp(cfg.vendedor)} className="font-corm text-white/80 text-sm tracking-wide">
          Invitaciones Digitales · <span className="text-white">¿Querés la tuya? Escribinos</span>
        </a>
      </footer>
    </div>
  )
}
