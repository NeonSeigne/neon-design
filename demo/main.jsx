import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ShowcasePage from './ShowcasePage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShowcasePage />
  </StrictMode>,
)
