import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'

// Botón flotante de play/pausa. El padre puede llamar ref.current.reproducir()
// desde un clic del usuario (los navegadores no dejan arrancar audio sin uno).
const BotonMusica = forwardRef(function BotonMusica({ src, className = '' }, ref) {
  const audio = useRef(null)
  const [sonando, setSonando] = useState(false)

  const reproducir = async () => {
    try {
      await audio.current.play()
      setSonando(true)
    } catch {
      setSonando(false)
    }
  }
  useImperativeHandle(ref, () => ({ reproducir }))

  const alternar = () => {
    if (sonando) {
      audio.current.pause()
      setSonando(false)
    } else {
      reproducir()
    }
  }

  return (
    <>
      <audio ref={audio} src={src} loop preload="none" />
      <button
        onClick={alternar}
        aria-label={sonando ? 'Pausar música' : 'Reproducir música'}
        className={`fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full shadow-xl flex items-center justify-center ${className}`}
      >
        {sonando ? (
          <span className="flex items-end gap-[3px] h-4">
            {[0, 1, 2].map((i) => (
              <span key={i} className="w-[3px] bg-current animate-pulse" style={{ height: `${[60, 100, 40][i]}%`, animationDelay: `${i * 0.2}s` }} />
            ))}
          </span>
        ) : (
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current ml-0.5"><path d="M8 5v14l11-7z" /></svg>
        )}
      </button>
    </>
  )
})

export default BotonMusica
