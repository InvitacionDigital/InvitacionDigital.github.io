import React from 'react'

// Vista de 1200x630 que se abre con /<slug>/#og. El build la captura con Chrome
// para generar og.jpg, la imagen que muestra WhatsApp al pegar el link.
// La portada va al centro, en su tamaño de celular, sobre una versión desenfocada de su fondo.
const ANCHO = 1200, ALTO = 630, ANCHO_PORTADA = 420, ALTO_PORTADA = (ANCHO_PORTADA * 16) / 9

export default function TarjetaCompartir({ cfg, Portada }) {
  const fondo = cfg.portada.tipo === 'foto' ? cfg.portada.foto : cfg.portada.fondo
  const escala = ALTO / ALTO_PORTADA
  return (
    <div className="relative overflow-hidden bg-white" style={{ width: ANCHO, height: ALTO }}>
      <div
        className="absolute inset-[-40px] bg-cover bg-center blur-xl opacity-80"
        style={{ backgroundImage: `url("${fondo}")` }}
      />
      <div
        className="absolute top-0 left-1/2 shadow-2xl"
        style={{ width: ANCHO_PORTADA, transform: `translateX(-50%) scale(${escala})`, transformOrigin: 'top center' }}
      >
        <Portada cfg={cfg} sinFlecha />
      </div>
    </div>
  )
}
