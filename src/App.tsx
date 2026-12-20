import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import CartDrawer from './components/CartDrawer'
import { CartProvider } from './lib/cart'
import TechBackground from './components/TechBackground'
import Home from './pages/Home'
import Catalog from './pages/Catalog'

/** Gestiona el scroll: anchors suaves (#sedes, #pagos…) y top en cada cambio de página. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = window.setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(id)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}

export default function App() {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen flex-col text-slate-900 selection:bg-blue-500/20 selection:text-blue-900">
        <TechBackground />
        <ScrollManager />
        <Navbar />
        <main className="relative z-10 flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<div className="min-h-screen"><Catalog /></div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
        <CartDrawer />
      </div>
    </CartProvider>
  )
}