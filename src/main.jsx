import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/fraunces/standard.css'
import '@fontsource-variable/fraunces/standard-italic.css'
import '@fontsource-variable/space-grotesk/index.css'
import './styles/global.css'
import App from './App.jsx'
import { initSmoothScroll } from './lib/smooth'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
initSmoothScroll()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
