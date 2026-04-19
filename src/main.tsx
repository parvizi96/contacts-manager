
import "./api/fakeBackend";   // must be first

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '../public/css/font-awesome.css';
import '../public/css/bootstrap.css';
import "./styles/global.css"
import "react-toastify/dist/ReactToastify.css";

import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
