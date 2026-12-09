import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './styles/global.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

/**
 * Prerendered pages are hydrated. If the host served HTML for a different route
 * (e.g. a catch-all SPA rewrite), render from scratch instead of hydrating mismatched markup.
 * `data-route="*"` marks the 404 page, which is valid for any unknown path.
 */
const prerendered = container.dataset.route
const path = window.location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
if (container.hasChildNodes() && (prerendered === path || prerendered === '*')) {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
