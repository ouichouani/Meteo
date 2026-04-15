import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Recherche from './components/Recherche.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <>
      <Recherche/>
    </>
  // </StrictMode>,
)
