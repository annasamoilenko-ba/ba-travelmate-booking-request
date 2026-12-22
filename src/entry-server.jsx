import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import App from './App.jsx'

/** Renders the landing page to static HTML at build time (see scripts/prerender.mjs). */
export async function render() {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return new Promise((resolve, reject) => {
    let html = ''
    prelude.on('data', (chunk) => (html += chunk))
    prelude.on('end', () => resolve(html))
    prelude.on('error', reject)
  })
}
