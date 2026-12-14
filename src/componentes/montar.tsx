import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@astryxdesign/core/reset.css'
import '@astryxdesign/core/astryx.css'
import { Theme } from '@astryxdesign/core/theme'
import { InternationalizationProvider } from '@astryxdesign/core/i18n'
import ptPT from '@astryxdesign/core/locales/pt-PT.generated.js'
import { themes, defaultThemeSlug } from '../astryx-themes'

// Monta uma página dentro do tema do site, com os textos dos componentes em português.
export function montar(pagina: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <InternationalizationProvider locale="pt-PT" messages={{ 'pt-PT': ptPT }}>
        <Theme theme={themes[defaultThemeSlug]}>{pagina}</Theme>
      </InternationalizationProvider>
    </StrictMode>,
  )
}
