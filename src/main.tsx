import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import MainContent from './mainContent.tsx'

import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MainContent></MainContent>
  </StrictMode>,
)
