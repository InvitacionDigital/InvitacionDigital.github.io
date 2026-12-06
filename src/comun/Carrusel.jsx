import React, { useEffect, useRef } from 'react'

// Carrusel de fotos que avanza solo y también se puede deslizar con el dedo.
export default function Carrusel({ fotos, intervalo = 2500 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || fotos.length < 2) return
    const id = setInterval(() => {
      const siguiente = el.scrollLeft + el.clientWidth
      el.scrollTo({ left: siguiente >= el.scrollWidth - 5 ? 0 : siguiente, behavior: 'smooth' })
    }, intervalo)
    return () => clearInterval(id)
  }, [fotos.length, intervalo])

  return (
    <div ref={ref} className="w-full h-[400px] my-4 flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]">
      {fotos.map((f) => (
        <div key={f} className="w-full h-full shrink-0 snap-center flex justify-center items-center px-4">
          <img src={f} alt="" loading="lazy" className="h-full max-h-[400px] object-contain rounded-lg" />
        </div>
      ))}
    </div>
  )
}
