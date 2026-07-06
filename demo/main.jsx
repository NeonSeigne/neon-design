import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ShowcasePage } from '../index.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShowcasePage />
  </StrictMode>,
)
