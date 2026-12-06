import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/forum/400.css'
import '@fontsource/gfs-didot/400.css'
import '@fontsource/noto-sans-runic/400.css'
import '@fontsource/noto-sans-egyptian-hieroglyphs/400.css'
import './styles/global.scss'
import { App } from '@/app'
import { env } from '@/shared/config'

// The DEV check lets the bundler drop MSW from production builds entirely.
const enableMocking = async () => {
  if (!import.meta.env.DEV || !env.VITE_API_MOCKS) return

  const { worker } = await import('./mocks/browser')
  await worker.start({ onUnhandledFrame: 'bypass' })
}

await enableMocking()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
