import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { HoverMorphCursor } from './components/hyperblur/hover-morph-cursor.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HoverMorphCursor
      autoPlay={false}
      size={14}
      padding={5}
      color="#C084FC"
      blend={false}
      style={{ minHeight: '100svh' }}
    >
      <App />
    </HoverMorphCursor>
  </StrictMode>,
)