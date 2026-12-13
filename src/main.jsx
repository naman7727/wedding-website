import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

async function render() {
  const Page = /^\/admin\/?$/.test(location.pathname) ? (await import('../admin/Admin.jsx')).default : App
  createRoot(document.getElementById('root')).render(<StrictMode><Page /></StrictMode>)
}

render()
