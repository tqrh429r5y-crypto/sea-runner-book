import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { preloadGuideForPath } from './guides/index.js'
import './index.css'
import './apple.css'

// se l'indirizzo è una guida (/guides/..., /it/guide/..., /fr/guides/...), prima si scarica il suo testo (file piccolo), poi si disegna la pagina
preloadGuideForPath(window.location.pathname).then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
