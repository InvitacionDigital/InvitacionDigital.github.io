import React, { useRef, useState } from 'react'
import Popup from 'reactjs-popup'

// Pregunta al entrar si se quiere escuchar la música (los navegadores no dejan
// reproducir audio sin un clic del usuario).
export default function Musica({ src }) {
  const audioRef = useRef(null)
  const [abierto, setAbierto] = useState(true)

  const conMusica = async () => {
    try {
      await audioRef.current?.play()
    } catch {
      // Algunos navegadores bloquean la reproducción igual; se puede usar el reproductor.
    }
    setAbierto(false)
  }

  return (
    <>
      <Popup open={abierto} modal closeOnDocumentClick={false}>
        <div className="bg-primary w-fit h-fit p-4 m-2 text-left rounded-2xl text-xl font-pop shadow-modal z-50 text-white">
          <h1 className="my-4 mx-6 text-6xl font-bold text-center font-dance">¿Ingresar con música?</h1>
          <p className="mb-10 mt-6 mx-6 text-xs font-normal text-center font-pop">La música de fondo es parte de la experiencia</p>
          <div className="flex justify-evenly mb-4">
            <button className="font-semibold rounded-full px-4 text-sm py-2 bg-[#707170]" onClick={() => setAbierto(false)}>Sin música</button>
            <button className="font-semibold rounded-full px-4 text-sm py-2 bg-secondary" onClick={conMusica}>Con música</button>
          </div>
        </div>
      </Popup>
      <audio ref={audioRef} src={src} loop controls className="w-full my-[-25px] relative z-10" />
    </>
  )
}
