import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // Esta línea debe importar el CSS
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)