import './interactions.css'
import './vitals'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Impossible de monter l’application : élément #root introuvable.')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
