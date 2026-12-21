import '@fontsource-variable/archivo'
import '@fontsource-variable/public-sans'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { TRPCProvider } from '@/providers/trpc'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { HelmetProvider } from 'react-helmet-async'
import { initSentry } from '@/lib/sentry'
import './index.css'
import App from './App.tsx'

initSentry()

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <HelmetProvider>
      <BrowserRouter>
        <TRPCProvider>
          <App />
        </TRPCProvider>
      </BrowserRouter>
    </HelmetProvider>
  </ErrorBoundary>
)
