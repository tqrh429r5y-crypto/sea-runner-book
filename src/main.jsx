import React from 'react'
import ReactDOM from 'react-dom/client'
import App, { loadGuidePages } from './App.jsx'
import { parseGuidePath } from './guides/paths.js'
import './index.css'
import './apple.css'

// se l'indirizzo è una guida (/guides/..., /it/guide/..., /fr/guides/...), prima si scarica il suo testo (file piccolo), poi si disegna la pagina
// (le pagine e i dati delle guide sono file a parte: si scaricano solo qui, quando servono)
const path = window.location.pathname
const ready = parseGuidePath(path)
  ? Promise.all([loadGuidePages(), import('./guides/index.js').then(m => m.preloadGuideForPath(path))]).catch(() => null)
  : Promise.resolve()
ready.then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
