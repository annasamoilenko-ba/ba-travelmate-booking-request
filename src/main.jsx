import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// self-hosted variable fonts (bundled by Vite, no request to Google)
import '@fontsource-variable/inter'
import '@fontsource-variable/fraunces/opsz.css'
import '@fontsource-variable/fraunces/opsz-italic.css'
import './styles/global.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is pre-rendered at build time (scripts/prerender.mjs) → hydrate it.
// In dev the root is empty → render from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
