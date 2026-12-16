import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import '@fontsource-variable/montserrat'
import './styles/global.css'
import { LangRedirect, Layout } from './components/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Supply } from './pages/Supply'
import { Academy } from './pages/Academy'
import { Solution } from './pages/Solution'
import { Contact } from './pages/Contact'
import { NotFound } from './pages/NotFound'

// French is the default language: "/" redirects to /fr (or to the visitor's saved choice).
const router = createBrowserRouter([
  { path: '/', element: <LangRedirect /> },
  {
    path: '/:lang',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'supply', element: <Supply /> },
      { path: 'academy', element: <Academy /> },
      { path: 'solution', element: <Solution /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
