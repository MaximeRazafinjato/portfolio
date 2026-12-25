import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Auth0Provider } from '@auth0/auth0-react'
import { HelmetProvider } from 'react-helmet-async'

import { QueryClientProvider } from '@/contexts/QueryClientProvider'
import { auth0Config } from '@/configs/auth0'
import { router } from '@/configs/routes'

import '@/configs/i18n'
import '@/styles/fonts.css'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <Auth0Provider {...auth0Config}>
        <QueryClientProvider>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </Auth0Provider>
    </HelmetProvider>
  </StrictMode>,
)
