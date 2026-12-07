import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import '../index.css'
import Landing from './Landing.jsx'
import TarjetaCompartir from './TarjetaCompartir.jsx'

// Creativos para redes: en un archivo aparte que solo se descarga en /#creativos.
const Creativos = lazy(() => import('./Creativos.jsx'))
const hash = window.location.hash

function Pagina() {
  if (hash === '#og') return <TarjetaCompartir />
  if (hash.startsWith('#creativo')) return <Suspense fallback={null}><Creativos /></Suspense>
  return <Landing />
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Pagina />
  </React.StrictMode>,
)
