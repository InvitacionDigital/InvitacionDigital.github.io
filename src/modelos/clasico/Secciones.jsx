import React from 'react'
import Popup from 'reactjs-popup'
import useCuentaRegresiva from '../../comun/useCuentaRegresiva'
import Carrusel from '../../comun/Carrusel'
import { linkWhatsApp } from '../../comun/contacto'

const icono = (cfg, nombre) => `/comun/iconos/${cfg.iconos || 'dorado'}/${nombre}.gif`
import { esBoda, enPlural, textoConfirmacion } from '../../comun/textos'

function Esquinas({ opacas }) {
  const o = opacas ? '' : 'opacity-50'
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className={`absolute top-4 left-4 w-12 h-12 border-t-[3px] border-l-[3px] border-golden rounded-tl-2xl ${o}`} />
      <div className={`absolute bottom-4 right-4 w-12 h-12 border-b-[3px] border-r-[3px] border-golden rounded-br-2xl ${o}`} />
    </div>
  )
}

function Tarjeta({ children, oscura = false }) {
  return (
    <section className={`w-[85%] mt-12 shadow-lg rounded-2xl flex flex-col justify-center items-center gap-8 py-12 px-6 text-center font-sans relative ${oscura ? 'bg-primary text-white' : 'bg-white text-primary'}`}>
      <Esquinas opacas={oscura} />
      {children}
    </section>
  )
}

function Titulo({ children, grande = false }) {
  return <h2 className={`font-semibold ${grande ? 'text-7xl' : 'text-6xl'} text-center font-dance`}>{children}</h2>
}

function Boton({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="shadow-lg rounded-full p-4 bg-primary text-white font-semibold">
      {children}
    </a>
  )
}

export function Frase({ frase }) {
  return (
    <div className="w-full bg-primary px-6 pt-12 pb-8">
      <h3 className="text-white text-center text-2xl font-normal">{frase.texto}</h3>
      {frase.aclaracion && <p className="text-xs font-pop mt-4 text-center text-white">{frase.aclaracion}</p>}
    </div>
  )
}

export function Contador({ cfg }) {
  const faltan = useCuentaRegresiva(cfg.fecha)
  // marcoContador: imagen propia, o "simple" para un círculo doble del color de detalle.
  const simple = cfg.marcoContador === 'simple'
  const marco = simple ? null : cfg.marcoContador || '/comun/marcos/circulo.svg'
  return (
    <div
      className="relative w-full h-96 my-14 flex flex-col justify-center gap-8 font-pop text-primary bg-no-repeat bg-contain bg-center"
      style={marco ? { backgroundImage: `url("${marco}")` } : undefined}
    >
      {simple && (
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-4 border-double border-golden pointer-events-none" />
      )}
      {faltan ? (
        <>
          <h2 className="font-semibold text-6xl text-center font-dance">Faltan</h2>
          <div className="flex justify-evenly gap-2 text-4xl mx-auto w-full max-w-[300px]">
            {[[faltan.dias, 'Días'], [faltan.horas, 'Hs'], [faltan.minutos, 'Min'], [faltan.segundos, 'Seg']].map(([n, etiqueta]) => (
              <div key={etiqueta} className="flex flex-col items-center min-w-12">
                <p className="font-light tabular-nums">{n}</p>
                <p className="text-sm">{etiqueta}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <h2 className="font-semibold text-5xl text-center font-dance px-16">¡Llegó el gran día!</h2>
      )}
    </div>
  )
}

// Ceremonia o fiesta: { lugar, direccion, hora } o { lugar, direccion, desde, hasta }, más "mapa".
export function Lugar({ titulo, datos, gif }) {
  return (
    <Tarjeta>
      <Titulo grande>{titulo}</Titulo>
      <img src={gif} alt="" className="w-[100px]" />
      <p className="text-lg">
        {datos.lugar && <><strong>{datos.lugar}</strong><br /></>}
        {datos.direccion}
      </p>
      {datos.hora && <p className="text-lg"><strong>{datos.hora} hs</strong></p>}
      {(datos.desde || datos.hasta) && (
        <p className="text-lg">
          {datos.desde && <><strong>Desde: </strong>{datos.desde}<br /></>}
          {datos.hasta && <><strong>Hasta: </strong>{datos.hasta}</>}
        </p>
      )}
      {datos.mapa && <Boton href={datos.mapa}>CÓMO LLEGAR</Boton>}
    </Tarjeta>
  )
}

export function Foto({ src }) {
  return <img src={src} alt="" loading="lazy" className="w-full mt-12" />
}

export function DressCode({ cfg }) {
  const d = cfg.dressCode
  return (
    <Tarjeta>
      <Titulo>¿Qué nos ponemos?</Titulo>
      <div className="flex">
        <img src={icono(cfg, 'suitGif')} alt="" className="w-[70px] h-[70px]" />
        <img src={icono(cfg, 'dressGif')} alt="" className="w-[70px] h-[70px]" />
      </div>
      <div>
        <p className="text-lg">Dresscode:</p>
        <p className="text-xl font-bold">{d.estilo}</p>
        {d.nota && <p className="text-sm mt-4">{d.nota}</p>}
      </div>
    </Tarjeta>
  )
}

export function Galeria({ cfg }) {
  return (
    <section className="w-[85%] mt-12 shadow-lg rounded-2xl flex flex-col items-center pb-8 pt-12 font-sans text-center text-primary">
      <Titulo>¡Que sea inolvidable!</Titulo>
      <Carrusel fotos={cfg.galeria} />
      <img src={icono(cfg, 'fotosGif')} alt="" className="w-[120px]" />
    </section>
  )
}

export function Canciones({ cfg }) {
  return (
    <Tarjeta>
      <Titulo>Play List</Titulo>
      <img src={icono(cfg, 'microGif')} alt="" className="w-[80px]" />
      <p className="text-lg px-4">
        ¡{enPlural(cfg) ? 'Ayudanos' : 'Ayudame'} sugiriendo las <strong>canciones</strong> que pensás que no pueden faltar en la <strong>fiesta</strong>!
      </p>
      <Boton href={cfg.canciones}>AÑADÍ TU TEMA</Boton>
    </Tarjeta>
  )
}

export function Confirmacion({ cfg }) {
  const c = cfg.confirmacion
  return (
    <Tarjeta>
      <Titulo>¿Venís?</Titulo>
      <p className="text-lg px-4">
        {textoConfirmacion(cfg)}
        <br /><strong>¡Confirmá tu asistencia{c.hasta ? ` antes del ${c.hasta}` : ''}!</strong>
      </p>
      <img src={icono(cfg, 'calendarGIF')} alt="" className="w-[120px] translate-x-3" />
      <Boton href={c.link}>CONFIRMAR ASISTENCIA</Boton>
    </Tarjeta>
  )
}

export function Regalo({ cfg }) {
  const r = cfg.regalo
  const texto = r.texto || (esBoda(cfg)
    ? 'Lo que más queremos es compartir con ustedes nuestro gran día ✨, pero si desean regalarnos algo pueden hacer clic en el siguiente botón.'
    : enPlural(cfg)
      ? 'Lo más importante es que nos acompañes ✨, pero si deseás hacernos un regalo podés hacer clic en el siguiente botón.'
      : 'Lo más importante es que me acompañes en este día tan especial ✨, pero si deseás hacerme un regalo podés hacer clic en el siguiente botón.')
  const titulo = esBoda(cfg) ? cfg.nombres.join(' y ') : cfg.nombres[0]
  return (
    <Tarjeta oscura>
      <img src={icono(cfg, 'regaloGif')} alt="" className="w-[120px]" />
      <p>{texto}<br /><strong>¡Muchas gracias!</strong></p>
      <Popup trigger={<button className="mt-4 font-semibold rounded-full p-4 bg-secondary shadow-btn">VER INFORMACIÓN</button>} modal>
        {(cerrar) => (
          <div className="relative bg-primary w-fit h-fit p-4 m-2 text-left rounded-2xl text-xl font-pop shadow-modal z-50 text-white">
            <button
              aria-label="Cerrar"
              onClick={cerrar}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-lg leading-none"
            >
              ×
            </button>
            <p className="my-6 mx-6 text-6xl font-normal text-center font-dance">{titulo}</p>
            <img src={icono(cfg, 'regaloGif')} alt="" className="w-[120px] mx-auto mb-10" />
            {r.datos.map(([etiqueta, valor]) => (
              <p key={etiqueta} className="my-2 break-all"><small>{etiqueta}: </small>{valor}</p>
            ))}
            {r.nota && <p className="mt-8 mb-4 text-sm text-center">{r.nota}</p>}
          </div>
        )}
      </Popup>
    </Tarjeta>
  )
}

export function Gracias() {
  return (
    <div className="w-full bg-primary p-12 mt-12">
      <img src="/comun/utils/gracias.png" alt="¡Gracias!" className="w-[60%] m-auto" />
    </div>
  )
}

export function Pie({ cfg }) {
  return (
    <footer className="text-center bg-footer py-6 px-6 w-full">
      <a
        href={linkWhatsApp(cfg.vendedor)}
        className="font-pop text-white text-xs"
      >
        ® Invitaciones digitales Web - <span className="font-bold">click aquí</span> si querés tu propia invitación personalizada
      </a>
    </footer>
  )
}
