// Injects pre-rendered HTML into dist/index.html so content is visible before JS loads
// (faster LCP, indexable by search engines). Run after `vite build` and `vite build --ssr`.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const indexPath = `${root}dist/index.html`
const ssrDir = `${root}dist-ssr`

const { render } = await import(`${ssrDir}/entry-server.js`)
const html = await render()

const template = await readFile(indexPath, 'utf8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

await writeFile(indexPath, template.replace(marker, `<div id="root">${html}</div>`))
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerender: injected ${(html.length / 1024).toFixed(1)} kB of HTML into dist/index.html`)
