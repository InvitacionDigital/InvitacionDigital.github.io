import React, { useEffect, useRef, useState } from 'react'

// Envuelve una sección para que aparezca con un fundido al entrar en pantalla.
export default function Aparecer({ as: Etiqueta = 'div', className = '', children, ...resto }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setVisible(true)
        obs.disconnect()
      }
    }, { threshold: 0.15 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <Etiqueta ref={ref} className={`aparecer ${visible ? 'visible' : ''} ${className}`} {...resto}>
      {children}
    </Etiqueta>
  )
}
