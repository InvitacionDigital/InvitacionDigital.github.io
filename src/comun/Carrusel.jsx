import React, { useEffect, useRef, useState } from 'react'

// Carrusel de fotos que avanza solo y también se puede deslizar con el dedo.
// Abajo de la foto, puntitos que marcan cuál se está viendo.
export default function Carrusel({ fotos, intervalo = 2500 }) {
  const ref = useRef(null)
  const [actual, setActual] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el || fotos.length < 2) return
    const id = setInterval(() => {
      const siguiente = el.scrollLeft + el.clientWidth
      el.scrollTo({ left: siguiente >= el.scrollWidth - 5 ? 0 : siguiente, behavior: 'smooth' })
    }, intervalo)
    return () => clearInterval(id)
  }, [fotos.length, intervalo])

  const alDeslizar = () => {
    const el = ref.current
    if (el) setActual(Math.round(el.scrollLeft / el.clientWidth))
  }

  const irA = (i) => ref.current?.scrollTo({ left: i * ref.current.clientWidth, behavior: 'smooth' })

  return (
    <div className="w-full my-4">
      <div ref={ref} onScroll={alDeslizar} className="w-full h-[400px] flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {fotos.map((f) => (
          <div key={f} className="w-full h-full shrink-0 snap-center flex justify-center items-center px-4">
            <img src={f} alt="" loading="lazy" className="h-full max-h-[400px] object-contain rounded-lg" />
          </div>
        ))}
      </div>
      {fotos.length > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {fotos.map((f, i) => (
            <button
              key={f}
              aria-label={`Foto ${i + 1}`}
              onClick={() => irA(i)}
              className={`h-2 rounded-full transition-all ${i === actual ? 'w-5 bg-primary' : 'w-2 bg-primary/25'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
