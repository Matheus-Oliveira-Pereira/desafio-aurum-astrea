import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Rotas from './routes/Rotas'
import { AppProviders } from './context'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      <Rotas />
    </AppProviders>
  </StrictMode>,
)
