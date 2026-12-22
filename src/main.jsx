import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

async function render() {
  const path = location.pathname.replace(/\/$/, '')
  const Page = path === '/admin' ? (await import('../admin/Admin.jsx')).default
    : path === '/my-orders' ? (await import('./MyOrders.jsx')).default : App
  createRoot(document.getElementById('root')).render(<StrictMode><Page /></StrictMode>)
}

render()
