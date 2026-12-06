import React, { useState } from 'react'

// Muestra un dato (alias, CBU) con un botón para copiarlo al portapapeles.
export default function BotonCopiar({ etiqueta, valor, className = '' }) {
  const [copiado, setCopiado] = useState(false)
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(valor)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch {
      // Sin permiso de portapapeles: el dato igual queda visible para copiarlo a mano.
    }
  }
  return (
    <div className={`flex items-center justify-between gap-3 py-3 ${className}`}>
      <div className="text-left min-w-0">
        <p className="text-[11px] uppercase tracking-[0.2em] opacity-60">{etiqueta}</p>
        <p className="break-all select-all">{valor}</p>
      </div>
      <button onClick={copiar} className="shrink-0 text-xs uppercase tracking-widest border border-current rounded-full px-3 py-1.5 opacity-80 hover:opacity-100">
        {copiado ? '¡Copiado!' : 'Copiar'}
      </button>
    </div>
  )
}
