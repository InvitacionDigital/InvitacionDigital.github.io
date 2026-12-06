import { useEffect, useState } from 'react'

const SEG = 1000, MIN = 60 * SEG, HORA = 60 * MIN, DIA = 24 * HORA

function calcular(objetivo) {
  const resta = objetivo - Date.now()
  if (resta <= 0) return null
  return {
    dias: Math.floor(resta / DIA),
    horas: Math.floor((resta % DIA) / HORA),
    minutos: Math.floor((resta % HORA) / MIN),
    segundos: Math.floor((resta % MIN) / SEG),
  }
}

// Devuelve el tiempo que falta, o null si la fecha ya pasó.
export default function useCuentaRegresiva(iso) {
  const objetivo = Date.parse(iso)
  const [faltan, setFaltan] = useState(() => calcular(objetivo))
  useEffect(() => {
    const id = setInterval(() => {
      const nuevo = calcular(objetivo)
      setFaltan(nuevo)
      if (!nuevo) clearInterval(id)
    }, SEG)
    return () => clearInterval(id)
  }, [objetivo])
  return faltan
}
