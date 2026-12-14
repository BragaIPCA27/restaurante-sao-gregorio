import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import { Theme } from '@astryxdesign/core/theme'
import { themes, defaultThemeSlug } from '../astryx-themes'

// Monta uma página dentro do tema do site.
export function montar(pagina: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Theme theme={themes[defaultThemeSlug]}>{pagina}</Theme>
    </StrictMode>,
  )
}
