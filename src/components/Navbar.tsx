import { type FormEvent, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, ShoppingBag, ShoppingCart } from 'lucide-react'
import { useCart } from '../lib/cart'

const SEARCH_INPUT_CLASS =
  'w-full rounded-full border border-slate-300/80 bg-white/90 py-2 pl-9 pr-3 text-sm text-slate-800 placeholder:text-slate-500 shadow-sm outline-none transition focus:border-blue-300 focus:bg-white focus:ring-2 focus:ring-blue-300/50'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { count, openCart } = useCart()

  const submitSearch = (e: FormEvent) => {
    e.preventDefault()
    const term = query.trim()
    navigate(term ? `/catalogo?q=${encodeURIComponent(term)}` : '/catalogo')
  }

  return (
    <header className="sticky top-0 z-50">
      {/* Barra principal blanca semitransparente con blur */}
      <div className="relative border-b border-slate-200/80 bg-white/85 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl">
        <div className="wrap flex h-16 items-center justify-between gap-3">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="The Number One Maturín — Inicio">
            <img
              src="/LogoPerfil.png"
              alt="Logo The Number One"
              className="h-10 w-10 rounded-full border border-slate-200 bg-white object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <span className="leading-none">
              <span className="block font-serif text-lg font-bold tracking-tight text-slate-900">The NUMBER <strong className="text-blue-600">ONE</strong></span>
              <span className="mt-0.5 block text-[9.5px] font-sans font-bold uppercase tracking-[0.25em] text-slate-500">Maturín</span>
            </span>
          </Link>

          {/* Buscador centrado */}
          <form onSubmit={submitSearch} className="relative hidden min-w-0 flex-1 justify-center md:flex" role="search">
            <div className="relative w-full max-w-xl">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar productos..."
                aria-label="Buscar productos"
                className={SEARCH_INPUT_CLASS}
              />
            </div>
          </form>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir carrito (${count} productos)`}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/90 text-blue-700 shadow-sm transition hover:bg-white hover:text-blue-800"
            >
              <ShoppingCart className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-sky-600 px-1 text-[10px] font-extrabold text-white shadow">
                  {count > 99 ? '99+' : count}
                </span>
              )}
            </button>
            <NavLink to="/catalogo" className="btn shrink-0 rounded-full border border-slate-200 bg-white/90 px-3.5 py-2 text-blue-700 shadow-sm hover:bg-white sm:px-4">
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Catálogo</span>
            </NavLink>
          </div>
        </div>

        {/* Buscador en móvil */}
        <div className="wrap pb-3 md:hidden">
          <form onSubmit={submitSearch} className="relative mx-auto max-w-xl" role="search">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar productos..."
              aria-label="Buscar productos"
              className={SEARCH_INPUT_CLASS}
            />
          </form>
        </div>
      </div>

      {/* Barra inferior de categorías blanca semitransparente */}
      <div className="bg-white/75 border-b border-slate-200/80 shadow-sm backdrop-blur-md overflow-x-auto scrollbar-none">
        <div className="wrap flex h-10 items-center gap-6 text-xs sm:text-sm font-semibold text-slate-700 whitespace-nowrap px-4">
          <Link to="/catalogo?category=ofertas" className="hover:text-blue-600 transition">Ofertas</Link>
          <Link to="/catalogo?category=especiales" className="hover:text-blue-600 transition">Precios especiales</Link>
          <Link to="/catalogo?category=tendencias" className="hover:text-blue-600 transition">Tendencias</Link>
          <Link to="/catalogo?category=marcas" className="hover:text-blue-600 transition">Marcas top</Link>
          <a href="#destacados" className="hover:text-blue-600 transition">Historial</a>
          <a href="#pagos" className="hover:text-blue-600 transition">Nuestros servicios</a>
          <a href="#sedes" className="hover:text-blue-600 transition">Tiendas</a>
          <a href="#horarios" className="hover:text-blue-600 transition">Sobre la empresa</a>
          <a href="#horarios" className="hover:text-blue-600 transition">FAQ</a>
        </div>
      </div>
    </header>
  )
}
