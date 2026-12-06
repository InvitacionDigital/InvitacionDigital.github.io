import React from 'react'
import Portada from './Portada'
import Musica from '../../comun/Musica'
import {
  Frase, Contador, Lugar, Foto, DressCode, Galeria, Canciones, Confirmacion, Regalo, Gracias, Pie,
} from './Secciones'

// Modelo 1 "Clásico": el diseño de NeriYFran. Tarjetas blancas con esquinas de color,
// fotos a todo el ancho entre secciones.
// Las secciones opcionales aparecen solo si están en el invitacion.json.
export default function Clasico({ cfg }) {
  const fotos = cfg.fotos || []
  const icono = (n) => `/comun/iconos/${cfg.iconos || 'dorado'}/${n}.gif`
  return (
    <div className="flex flex-col items-center w-full lg:w-[700px] m-auto">
      <Portada cfg={cfg} />
      {cfg.musica && <Musica src={cfg.musica} />}
      {cfg.frase && <Frase frase={cfg.frase} />}
      <Contador cfg={cfg} />
      {cfg.ceremonia && <Lugar titulo="Ceremonia" datos={cfg.ceremonia} gif={icono('churchGIF')} />}
      <Lugar titulo="Fiesta" datos={cfg.fiesta} gif={icono('partyGif')} />
      {fotos[0] && <Foto src={fotos[0]} />}
      {cfg.dressCode && <DressCode cfg={cfg} />}
      {fotos[1] && <Foto src={fotos[1]} />}
      {cfg.galeria?.length > 0 && <Galeria cfg={cfg} />}
      {cfg.canciones && <Canciones cfg={cfg} />}
      {cfg.confirmacion && <Confirmacion cfg={cfg} />}
      {fotos.slice(2).map((f) => <Foto key={f} src={f} />)}
      {cfg.regalo && <Regalo cfg={cfg} />}
      <Gracias />
      <Pie cfg={cfg} />
    </div>
  )
}
