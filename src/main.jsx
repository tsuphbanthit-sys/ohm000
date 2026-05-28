import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
// ลบ import './index.css' ออกไปแล้ว

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)