// "2026-02-21T20:00:00-03:00" → "21.02.2026". Se toma del texto para no depender
// de la zona horaria de quien abre la invitación.
export function fechaCorta(iso) {
  const [a, m, d] = iso.slice(0, 10).split('-')
  return `${d}.${m}.${a}`
}

// "2026-02-21T20:00:00-03:00" → "sábado, 21 de febrero" (con conAnio: "... de 2026")
export function fechaLarga(iso, conAnio = false) {
  const [a, m, d] = iso.slice(0, 10).split('-').map(Number)
  const opciones = { weekday: 'long', day: 'numeric', month: 'long', ...(conAnio && { year: 'numeric' }) }
  return new Date(a, m - 1, d).toLocaleDateString('es-AR', opciones)
}
