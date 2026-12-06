import React from 'react'
import ReactDOM from 'react-dom/client'
import '../index.css'
import Landing from './Landing.jsx'
import TarjetaCompartir from './TarjetaCompartir.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {window.location.hash === '#og' ? <TarjetaCompartir /> : <Landing />}
  </React.StrictMode>,
)
