import React from 'react'

// Íconos de línea (toman el color del texto). Los usan los modelos Moderno y Sobre.
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 48 48' }

export const Anillos = (p) => (
  <svg {...base} {...p}><circle cx="18" cy="29" r="10" /><circle cx="30" cy="29" r="10" /><path d="M14 15l4-5 4 5-4 4z" /></svg>
)
export const Iglesia = (p) => (
  <svg {...base} {...p}><path d="M24 4v8M20 8h8M14 22l10-10 10 10M16 20v22h16V20M8 42h32M21 42v-8a3 3 0 016 0v8" /></svg>
)
export const Copas = (p) => (
  <svg {...base} {...p}><path d="M12 8h10l-1 10a4 4 0 01-8 0zM26 8h10l-1 10a4 4 0 01-8 0zM17 22v14M31 22v14M12 38h10M26 38h10M20 4l2 2M30 3l-1 3" /></svg>
)
export const Reloj = (p) => (
  <svg {...base} {...p}><circle cx="24" cy="24" r="17" /><path d="M24 14v10l7 5" /></svg>
)
export const Ubicacion = (p) => (
  <svg {...base} {...p}><path d="M24 43s13-12.5 13-23a13 13 0 00-26 0c0 10.5 13 23 13 23z" /><circle cx="24" cy="20" r="5" /></svg>
)
export const Percha = (p) => (
  <svg {...base} {...p}><path d="M24 14a4 4 0 114 4c-2 1-4 2-4 5M24 23L6 35a2 2 0 001 4h34a2 2 0 001-4z" /></svg>
)
export const Nota = (p) => (
  <svg {...base} {...p}><path d="M18 36V10l20-4v26" /><circle cx="13" cy="36" r="5" /><circle cx="33" cy="32" r="5" /></svg>
)
export const Regalo = (p) => (
  <svg {...base} {...p}><rect x="7" y="18" width="34" height="8" /><path d="M10 26v16h28V26M24 18v24M24 18c-4-8-12-8-11-3s11 3 11 3zM24 18c4-8 12-8 11-3s-11 3-11 3z" /></svg>
)
export const Calendario = (p) => (
  <svg {...base} {...p}><rect x="7" y="10" width="34" height="31" rx="3" /><path d="M7 18h34M16 6v8M32 6v8M19 30l4 4 7-8" /></svg>
)
export const Corazon = (p) => (
  <svg {...base} {...p}><path d="M24 40S7 30 7 18a9 9 0 0117-4 9 9 0 0117 4c0 12-17 22-17 22z" /></svg>
)
// Escudo con tilde (servicio online y mantenido).
export const Escudo = (p) => (
  <svg {...base} {...p}><path d="M24 5l15 6v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z" /><path d="M17 24l5 5 9-10" /></svg>
)
export const Rayo = (p) => (
  <svg {...base} {...p}><path d="M27 4L11 27h12l-2 17 16-23H25z" /></svg>
)
export const Lapiz = (p) => (
  <svg {...base} {...p}><path d="M31 8l9 9-22 22H9v-9zM26 13l9 9M9 43h30" /></svg>
)

// Adorno para separar secciones (modelo Sobre).
export const Separador = ({ className = '' }) => (
  <svg viewBox="0 0 200 20" className={className} fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M10 10h70M120 10h70" />
    <path d="M100 3c-6 0-9 7-15 7 6 0 9 7 15 7 6 0 9-7 15-7-6 0-9-7-15-7z" />
    <circle cx="80" cy="10" r="1.5" fill="currentColor" /><circle cx="120" cy="10" r="1.5" fill="currentColor" />
  </svg>
)
