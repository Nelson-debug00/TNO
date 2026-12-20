import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, ChevronRight, CreditCard, PackageCheck, Search, ShoppingBag, SlidersHorizontal, X, Zap } from 'lucide-react'
import { isSupabaseConfigured, supabase, type Category, type ProductWithCategory } from '../lib/supabase'
import { fallbackBrands, fallbackCategories, fallbackProducts } from '../data/fallbackData'
import { cx, delay, waLink } from '../lib/utils'
import useDebounce from '../hooks/useDebounce'
import ProductCard from '../components/ProductCard'
import { ProductCardSkeleton } from '../components/Skeletons'
import Pagination from '../components/Pagination'
import { DemoNotice, EmptyState, ErrorState } from '../components/Feedback'
import WhatsAppIcon from '../components/WhatsAppIcon'

const PAGE_SIZE = 12 // Paginación server-side: nunca traemos cientos de filas de golpe

type SortKey = 'featured' | 'price_asc' | 'price_desc' | 'newest'
const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Destacados' },
  { value: 'price_asc', label: 'Menor precio' },
  { value: 'price_desc', label: 'Mayor precio' },
  { value: 'newest', label: 'Más recientes' },
]

function FilterSwitch({
  label, icon: Icon, checked, onChange, onClasses, trackClass,
}: {
  label: string
  icon: typeof Zap
  checked: boolean
  onChange: (v: boolean) => void
  onClasses: string
  trackClass: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cx(
        'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition',
        checked ? onClasses : 'border-sky-400/20 bg-[#06142B]/80 text-[#94A3B8] hover:border-sky-400/50 hover:text-white',
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
      <span className={cx('relative inline-flex h-4 w-7 shrink-0 rounded-full transition-colors', checked ? trackClass : 'bg-[#0B1F3A]')}>
        <span className={cx('absolute left-0.5 top-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform', checked && 'translate-x-3')} />
      </span>
    </button>
  )
}

export default function Catalog() {
  /* Filtros */
  const [searchParams] = useSearchParams()
  const qParam = searchParams.get('q') ?? ''
  const [search, setSearch] = useState(qParam)
  const debouncedSearch = useDebounce(search, 300)

  // Sincroniza la búsqueda cuando se envía un término desde el buscador del header.
  useEffect(() => {
    setSearch(qParam)
  }, [qParam])
  const [categoryId, setCategoryId] = useState('all')
  const [brand, setBrand] = useState('all')
  const [casheaOnly, setCasheaOnly] = useState(false)
  const [kreceOnly, setKreceOnly] = useState(false)
  const [stockOnly, setStockOnly] = useState(false)
  const [sort, setSort] = useState<SortKey>('featured')

  /* Datos y paginación */
  const [products, setProducts] = useState<ProductWithCategory[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryKey, setRetryKey] = useState(0)
  const [categories, setCategories] = useState<Category[]>([])
  const [brands, setBrands] = useState<string[]>([])
  const resultsRef = useRef<HTMLDivElement>(null)

  const filtersKey = JSON.stringify([debouncedSearch, categoryId, brand, casheaOnly, kreceOnly, stockOnly, sort])
  const prevFiltersKey = useRef(filtersKey)
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))

  /* Cargar categorías (tabla pequeña, una sola vez) */
  useEffect(() => {
    let active = true
    ;(async () => {
      if (!supabase) { setCategories(fallbackCategories); return }
      const { data, error: e } = await supabase.from('categories').select('*').order('sort_order').order('name')
      if (active && !e && data) setCategories(data as Category[])
    })()
    return () => { active = false }
  }, [])

  /* Cargar marcas: RPC DISTINCT (eficiente en plan gratuito); plan B: una sola columna */
  useEffect(() => {
    let active = true
    ;(async () => {
      if (!supabase) { setBrands(fallbackBrands); return }
      const rpc = await supabase.rpc('distinct_brands')
      if (!active) return
      if (!rpc.error && rpc.data) {
        setBrands((rpc.data as { brand: string }[]).map((r) => r.brand).filter(Boolean))
        return
      }
      const res = await supabase.from('products').select('brand').not('brand', 'is', null).limit(500)
      if (active && !res.error && res.data) {
        setBrands([...new Set((res.data as { brand: string | null }[]).map((r) => r.brand).filter((b): b is string => !!b))].sort())
      }
    })()
    return () => { active = false }
  }, [])

  /* Consulta principal: filtros + orden + .range() en el servidor */
  useEffect(() => {
    const filtersChanged = prevFiltersKey.current !== filtersKey
    prevFiltersKey.current = filtersKey
    // Si cambió un filtro y no estamos en la página 1, reseteamos sin hacer fetch doble.
    if (filtersChanged && page !== 1) { setPage(1); return }

    const targetPage = filtersChanged ? 1 : page
    const from = (targetPage - 1) * PAGE_SIZE
    const to = from + PAGE_SIZE - 1
    let active = true
    setLoading(true)
    setError(null)

    ;(async () => {
      /* ── Modo demo: mismo pipeline sobre datos locales ── */
      if (!supabase) {
        await delay(250)
        if (!active) return
        const term = debouncedSearch.trim().toLowerCase()
        const list = fallbackProducts
          .filter((p) => {
            if (term && !`${p.name} ${p.brand ?? ''} ${p.sku ?? ''}`.toLowerCase().includes(term)) return false
            if (categoryId !== 'all' && p.category_id !== categoryId) return false
            if (brand !== 'all' && p.brand !== brand) return false
            if (casheaOnly && !p.cashea) return false
            if (kreceOnly && !p.krece) return false
            if (stockOnly && !p.in_stock) return false
            return true
          })
          .sort((a, b) => {
            switch (sort) {
              case 'price_asc': return a.price_ref - b.price_ref
              case 'price_desc': return b.price_ref - a.price_ref
              case 'newest': return b.created_at.localeCompare(a.created_at)
              default:
                return Number(b.is_featured) - Number(a.is_featured) || b.created_at.localeCompare(a.created_at)
            }
          })
        setProducts(list.slice(from, to + 1))
        setTotal(list.length)
        setLoading(false)
        return
      }

      /* ── Supabase: todo se resuelve en el servidor ── */
      let query = supabase.from('products').select('*, categories(name, slug, icon)', { count: 'exact' })

      const term = debouncedSearch.replace(/[%,()]/g, ' ').trim() // sanitiza para el or() de PostgREST
      if (term) query = query.or(`name.ilike.%${term}%,brand.ilike.%${term}%,sku.ilike.%${term}%`)
      if (categoryId !== 'all') query = query.eq('category_id', categoryId)
      if (brand !== 'all') query = query.eq('brand', brand)
      if (casheaOnly) query = query.eq('cashea', true)
      if (kreceOnly) query = query.eq('krece', true)
      if (stockOnly) query = query.eq('in_stock', true)

      switch (sort) {
        case 'price_asc': query = query.order('price_ref', { ascending: true }); break
        case 'price_desc': query = query.order('price_ref', { ascending: false }); break
        case 'newest': query = query.order('created_at', { ascending: false }); break
        default: query = query.order('is_featured', { ascending: false }).order('created_at', { ascending: false })
      }
      query = query.order('id', { ascending: true }) // desempate estable para .range()

      const { data, error: dbError, count } = await query.range(from, to)
      if (!active) return // evita condiciones de carrera con el debounce
      if (dbError) {
        setError('No pudimos conectar con el inventario. Revisa tu conexión e intenta de nuevo.')
        setProducts([])
        setTotal(0)
      } else {
        setProducts((data ?? []) as ProductWithCategory[])
        setTotal(count ?? 0)
      }
      setLoading(false)
    })()

    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey, page, retryKey])

  /* Si el total se reduce (datos cambiaron), ajustamos la página actual */
  useEffect(() => {
    if (!loading && total > 0 && page > totalPages) setPage(totalPages)
  }, [loading, total, page, totalPages])

  const hasActiveFilters =
    search !== '' || categoryId !== 'all' || brand !== 'all' || casheaOnly || kreceOnly || stockOnly || sort !== 'featured'

  const clearFilters = () => {
    setSearch(''); setCategoryId('all'); setBrand('all')
    setCasheaOnly(false); setKreceOnly(false); setStockOnly(false)
    setSort('featured'); setPage(1)
  }

  const goToPage = (p: number) => {
    setPage(p)
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const fromDisplay = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1
  const toDisplay = Math.min(page * PAGE_SIZE, total)

  return (
    <>
      {/* Banda de encabezado */}
      <section className="relative overflow-hidden bg-[#051329]/80 backdrop-blur-md pb-20 pt-12 text-white border-b border-sky-500/20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl opacity-25" />
        <div className="wrap relative">
          <nav className="flex items-center gap-1 text-xs text-[#94A3B8]" aria-label="Miga de pan">
            <Link to="/" className="hover:text-white transition-colors">Inicio</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-sky-300">Catálogo</span>
          </nav>
          <h1 className="mt-3 flex items-center gap-3 font-display text-4xl font-extrabold tracking-tight text-[#F1F5F9]">
            <ShoppingBag className="h-8 w-8 text-sky-400" /> Catálogo completo
          </h1>
          <p className="mt-3 max-w-2xl text-[#94A3B8]">
            Explora todo nuestro inventario. Los precios son de referencia (REF) y pueden variar; confirma
            disponibilidad y promociones por WhatsApp.
          </p>
        </div>
      </section>

      <div className="wrap pb-20">
        {/* Tarjeta de filtros flotante */}
        <div className="relative z-10 -mt-12 rounded-2xl border border-sky-400/25 bg-[#0B1F3A]/90 p-4 shadow-2xl backdrop-blur-md sm:p-5">
          <div className="flex flex-col gap-3">
            {/* Búsqueda con debounce 300ms */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400/60" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por nombre, marca o SKU…"
                aria-label="Buscar productos"
                className="w-full rounded-xl border border-sky-400/20 bg-[#06142B]/80 py-2.5 pl-10 pr-10 text-sm text-[#F1F5F9] outline-none transition placeholder:text-[#94A3B8]/60 focus:border-sky-400 focus:bg-[#040D1C] focus:ring-2 focus:ring-sky-400/20"
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} aria-label="Limpiar búsqueda" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="hidden items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-sky-400/70 sm:flex">
                <SlidersHorizontal className="h-3.5 w-3.5" /> Filtros
              </span>

              {categories.length > 0 && (
                <div className="relative w-full sm:w-auto">
                  <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} aria-label="Filtrar por categoría" className="w-full appearance-none rounded-xl border border-sky-400/20 bg-[#06142B]/80 py-2.5 pl-3 pr-9 text-sm font-medium text-[#F1F5F9] outline-none transition focus:border-sky-400 focus:bg-[#040D1C] focus:ring-2 focus:ring-sky-400/20 sm:w-auto sm:min-w-[190px]">
                    <option value="all">Todas las categorías</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400/60" />
                </div>
              )}

              {brands.length > 0 && (
                <div className="relative w-full sm:w-auto">
                  <select value={brand} onChange={(e) => setBrand(e.target.value)} aria-label="Filtrar por marca" className="w-full appearance-none rounded-xl border border-sky-400/20 bg-[#06142B]/80 py-2.5 pl-3 pr-9 text-sm font-medium text-[#F1F5F9] outline-none transition focus:border-sky-400 focus:bg-[#040D1C] focus:ring-2 focus:ring-sky-400/20 sm:w-auto sm:min-w-[160px]">
                    <option value="all">Todas las marcas</option>
                    {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400/60" />
                </div>
              )}

              <div className="relative w-full sm:w-auto">
                <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Ordenar por" className="w-full appearance-none rounded-xl border border-sky-400/20 bg-[#06142B]/80 py-2.5 pl-3 pr-9 text-sm font-medium text-[#F1F5F9] outline-none transition focus:border-sky-400 focus:bg-[#040D1C] focus:ring-2 focus:ring-sky-400/20 sm:w-auto sm:min-w-[160px]">
                  {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-sky-400/60" />
              </div>

              <FilterSwitch label="Solo Cashea" icon={Zap} checked={casheaOnly} onChange={setCasheaOnly} onClasses="border-yellow-400/60 bg-yellow-400/15 text-yellow-300" trackClass="bg-yellow-400" />
              <FilterSwitch label="Solo Krece" icon={CreditCard} checked={kreceOnly} onChange={setKreceOnly} onClasses="border-sky-400/60 bg-sky-500/20 text-sky-300" trackClass="bg-sky-500" />
              <FilterSwitch label="En Stock" icon={PackageCheck} checked={stockOnly} onChange={setStockOnly} onClasses="border-emerald-400/60 bg-emerald-500/20 text-emerald-300" trackClass="bg-emerald-500" />

              {hasActiveFilters && (
                <button type="button" onClick={clearFilters} className="ml-auto inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#94A3B8] transition hover:bg-[#06142B] hover:text-white">
                  <X className="h-3.5 w-3.5" /> Limpiar
                </button>
              )}
            </div>
          </div>
        </div>

        {!isSupabaseConfigured && <div className="mt-4"><DemoNotice /></div>}

        {/* Resultados */}
        <div ref={resultsRef} className="mt-8 scroll-mt-28">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-[#94A3B8]">
              {loading ? 'Cargando productos…' : total === 0 ? '0 productos' : (
                <>Mostrando <strong className="tabular-nums text-[#F1F5F9]">{fromDisplay}–{toDisplay}</strong> de <strong className="tabular-nums text-[#F1F5F9]">{total}</strong> productos</>
              )}
            </p>
            {!loading && totalPages > 1 && (
              <p className="text-xs tabular-nums text-slate-400">Página {page} de {totalPages}</p>
            )}
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {loading ? (
              Array.from({ length: PAGE_SIZE }).map((_, i) => <ProductCardSkeleton key={i} />)
            ) : error ? (
              <div className="col-span-full"><ErrorState message={error} onRetry={() => setRetryKey((k) => k + 1)} /></div>
            ) : products.length === 0 ? (
              <div className="col-span-full"><EmptyState onClear={clearFilters} /></div>
            ) : (
              products.map((p) => <ProductCard key={p.id} product={p} />)
            )}
          </div>

          {!loading && !error && totalPages > 1 && (
            <div className="mt-10"><Pagination page={page} totalPages={totalPages} onChange={goToPage} /></div>
          )}
        </div>

        {/* CTA de conversión */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#051329] via-[#0B2854] to-[#0E4A7A] p-6 text-white sm:flex-row sm:p-8 shadow-xl">
          <div>
            <h3 className="font-display text-xl font-bold text-[#F1F5F9]">¿No encuentras lo que buscas?</h3>
            <p className="mt-1 text-sm text-[#94A3B8]">Manejamos mucho más stock en tienda. Escríbenos y te cotizamos al instante.</p>
          </div>
          <a
            href={waLink('Hola The Number One Maturín 👋, busco un producto que no vi en el catálogo web. ¿Me ayudan a cotizarlo?')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp shrink-0"
          >
            <WhatsAppIcon className="h-4 w-4" /> Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </>
  )
}