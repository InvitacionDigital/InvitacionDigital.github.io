import React from 'react'
import { CATEGORIAS, capturaDemo } from './categorias'

const [BODA, XV] = CATEGORIAS

// Imagen para compartir la landing (1200 x 630). scripts/og.mjs la captura desde /#og.
// Es estática a propósito: sin animaciones, para que la captura salga siempre completa.
function Celular({ src, className = '' }) {
  return (
    <div className={`absolute rounded-[2.4rem] bg-neutral-900 p-[8px] shadow-2xl ${className}`}>
      <img src={src} alt="" className="block w-full aspect-[375/812] object-cover object-top rounded-[1.9rem]" />
    </div>
  )
}

export default function TarjetaCompartir() {
  return (
    <div className="relative w-[1200px] h-[630px] overflow-hidden bg-[#f6ebe1] text-[#2f2925] font-jost">
      <div className="absolute -top-40 -right-24 w-[560px] h-[560px] rounded-full bg-[#ecc9b6] blur-3xl opacity-60" />
      <div className="absolute left-[80px] top-0 bottom-0 w-[560px] flex flex-col justify-center">
        <img src="/logo.png" alt="" className="h-[92px] w-auto self-start mb-9" />
        <h1 className="font-play text-[68px] leading-[1.05]">
          Tu invitación está <em className="text-[#b0745f]">a un clic</em> de distancia.
        </h1>
        <p className="font-inter text-[17px] font-semibold uppercase tracking-[0.16em] text-[#a26a55] mt-8">
          Casamientos · 15 años · Cumpleaños · Y más
        </p>
      </div>
      <div className="absolute right-[40px] top-0 w-[520px] h-full">
        <Celular src={capturaDemo(XV, 'clasico')} className="left-0 top-[110px] w-[200px] -rotate-[8deg]" />
        <Celular src={capturaDemo(BODA, 'moderno')} className="right-0 top-[110px] w-[200px] rotate-[8deg]" />
        <Celular src={capturaDemo(BODA, 'clasico')} className="left-1/2 -translate-x-1/2 top-[60px] w-[236px] z-10" />
      </div>
    </div>
  )
}
