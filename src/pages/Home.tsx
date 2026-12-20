import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, BadgeCheck, Banknote, Bitcoin, CalendarClock, Camera, Check, ChevronLeft, ChevronRight, Cpu,
  CreditCard, DollarSign, Instagram, Landmark, MapPin, Navigation, PackageCheck,
  Phone, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Store, Wallet, Zap,
} from 'lucide-react'
import { isSupabaseConfigured, supabase, type Branch, type ProductWithCategory } from '../lib/supabase'
import { fallbackBranches, fallbackProducts } from '../data/fallbackData'
import { STORE, branchWaMessage, cx, delay, pad2, waLink } from '../lib/utils'
import ProductCard from '../components/ProductCard'
import { BranchSkeleton, ProductCardSkeleton } from '../components/Skeletons'
import SectionHeading from '../components/SectionHeading'
import BlueTechBackdrop from '../components/BlueTechBackdrop'
import { ErrorState } from '../components/Feedback'
import WhatsAppIcon from '../components/WhatsAppIcon'

const WA_GENERAL = waLink('Hola The Number One Maturín 👋, vengo de su página web y quiero cotizar un producto.')
const STOREFRONT_IMG = import.meta.env.VITE_STOREFRONT_IMAGE_URL

const HERO_SLIDES = [
  {
    id: 1,
    title: 'AIWA en The Number One Maturín',
    image: '/bannerAIWA.jpg?v=2',
  },
  {
    id: 2,
    title: 'XROOC en The Number One Maturín',
    image: '/bannerXROOC.jpg',
  },
  {
    id: 3,
    title: 'Cashea en The Number One Maturín',
    image: '/bannerCashea.jpg',
  },
  {
    id: 4,
    title: 'Krece en The Number One Maturín',
    image: '/bannerKrece.jpg',
  },
]

const HERO_CATEGORIES = [
  {
    name: 'Electrodomésticos',
    slug: 'electrodomesticos',
    to: '/catalogo?category=electrodomesticos',
    count: 'Línea Hogar',
    image: '/freidoraFrigilux5.5.webp',
  },
  {
    name: 'Tecnología',
    slug: 'tecnologia',
    to: '/catalogo?category=tecnologia',
    count: 'Smartphones y Gadgets',
    image: '/15prom.jfif',
  },
  {
    name: 'Aires y Ventilación',
    slug: 'aires',
    to: '/catalogo?category=aires',
    count: 'Climatización',
    image: '/VFrigilux.jpg',
  },
  {
    name: 'Audio y Video',
    slug: 'audio',
    to: '/catalogo?category=audio',
    count: 'AIWA & Altavoces',
    image: '/auriculares1horaTWS.jfif',
  },
]

/* ═══════════════ 1. HERO Y CATEGORÍAS ═══════════════ */
function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    if (HERO_SLIDES.length <= 1) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 7000)
    return () => clearInterval(timer)
  }, [])

  const slide = HERO_SLIDES[currentSlide]

  return (
    <div className="relative w-full overflow-x-clip">
      {/* ── SECCIÓN 1: BANNER HERO ── */}
      <section id="inicio" className="relative w-full pt-4 pb-8 text-slate-900 sm:pt-6 md:pb-10">
        <div className="relative z-10 mx-auto w-full max-w-[1160px] px-3 sm:px-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl ring-1 ring-slate-900/15 shadow-[0_28px_70px_-12px_rgba(0,180,255,0.35),0_10px_26px_-8px_rgba(0,119,230,0.25)] transition-all duration-700 md:rounded-3xl">
            {/* Capa de respaldo difuminada por si cambia el ratio del banner */}
            <img
              src={slide.image}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-top opacity-35 blur-2xl"
            />

            {/* Flechas laterales (activas cuando haya más de 1 slide) */}
            {HERO_SLIDES.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label="Slide anterior"
                  className="absolute left-2.5 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-300/80 bg-white/95 text-slate-800 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#00B4FF] hover:text-white active:scale-95 sm:left-4"
                >
                  <ChevronLeft className="h-5 w-5 stroke-[2.5] sm:h-6 sm:w-6" />
                </button>

                <button
                  type="button"
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  aria-label="Slide siguiente"
                  className="absolute right-2.5 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-slate-300/80 bg-white/95 text-slate-800 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-[#00B4FF] hover:text-white active:scale-95 sm:right-4"
                >
                  <ChevronRight className="h-5 w-5 stroke-[2.5] sm:h-6 sm:w-6" />
                </button>
              </>
            )}

            {/* Imagen del Banner a ancho completo */}
            <img
              src={slide.image}
              alt={slide.title}
              className="relative z-10 block h-full w-full object-cover object-top"
            />

            {/* Puntos indicadores */}
            {HERO_SLIDES.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 z-30 flex items-center justify-center gap-2">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurrentSlide(i)}
                    aria-label={`Ir al slide ${i + 1}`}
                    aria-current={i === currentSlide ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentSlide ? 'w-6 bg-[#00B4FF]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SECCIÓN 2: CATEGORÍAS ANTERIORES ── */}
      <section className="relative z-20 pb-40 pt-2 md:pt-4">
        {/* Fundido inferior hacia blanco para conectar con X-ROOC sin corte duro */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-48 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.45)_45%,#FFFFFF_100%)]"
        />
        <div className="relative z-10 mx-auto w-full max-w-5xl px-4">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
            {HERO_CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={cat.to}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 p-5 shadow-[0_10px_30px_-12px_rgba(0,180,255,0.15)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00B4FF]/80 hover:shadow-[0_20px_40px_-12px_rgba(0,180,255,0.3)]"
              >
                {/* Cabecera con nombre y acento */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#00B4FF]">
                      {cat.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {cat.count}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E0F7FF] text-[#00B4FF] transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#00B4FF] group-hover:text-white">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>

                {/* Imagen integrada sin recuadros rígidos */}
                <div className="relative mt-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-slate-50 to-[#E0F7FF]/40">
                  {cat.slug === 'aires' ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/angelesT.jpg'
                      }}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/angelesT.jpg'
                      }}
                      className="max-h-36 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

/* ═══════════════ 2. DISTRIBUIDOR AUTORIZADO ═══════════════ */
const PILLARS = [
  { icon: Cpu, title: 'Tecnología', desc: 'Equipos de última generación para tu día a día.' },
  { icon: ShieldCheck, title: 'Confianza', desc: 'Productos originales con garantía y respaldo real.' },
  { icon: Sparkles, title: 'Innovación', desc: 'Marcas que marcan tendencia en el mercado.' },
  { icon: PackageCheck, title: 'Disponibilidad', desc: 'Stock real y entrega inmediata en tienda.' },
]

function DistributorSection() {
  return null
}

/* ═══════════════ 3. DESTACADOS (consulta real a Supabase) ═══════════════ */
function FeaturedSection() {
  const [items, setItems] = useState<ProductWithCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(false)
    ;(async () => {
      if (!supabase) {
        await delay(300) // simula latencia para lucir los skeletons en modo demo
        if (active) {
          setItems(fallbackProducts.filter((p) => p.is_featured).slice(0, 12))
          setLoading(false)
        }
        return
      }
      const { data, error: dbError } = await supabase
        .from('products')
        .select('*, categories(name, slug, icon)')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(12)
      if (!active) return
      if (dbError) setError(true)
      else setItems((data ?? []) as ProductWithCategory[])
      setLoading(false)
    })()
    return () => { active = false }
  }, [retry])

  return (
    <section id="destacados" className="scroll-mt-28 py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            title="Destacados del catálogo"
          />
          {isSupabaseConfigured && (
            <span className="chip border border-emerald-500/40 bg-emerald-50 text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> Inventario en vivo
            </span>
          )}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-6">
          {loading ? (
            Array.from({ length: 12 }).map((_, i) => <ProductCardSkeleton key={i} />)
          ) : error ? (
            <div className="col-span-full"><ErrorState onRetry={() => setRetry((k) => k + 1)} /></div>
          ) : items.length === 0 ? (
            <p className="col-span-full py-8 text-center text-slate-500">
              Aún no hay productos destacados.{' '}
              <Link to="/catalogo" className="font-semibold text-sky-600 hover:underline">Explora el catálogo completo →</Link>
            </p>
          ) : (
            items.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>

        <div className="mt-12 text-center">
          <Link to="/catalogo" className="btn bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] px-8 text-base text-white shadow-lg shadow-sky-500/25 hover:from-[#0369A1] hover:to-[#0284C7]">
            Ver todo el catálogo <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════ 4. FINANCIAMIENTO Y PAGOS ═══════════════ */
const PAYMENT_METHODS = [
  { icon: Banknote, name: 'Bolívares', hint: 'Pago móvil y transferencia' },
  { icon: DollarSign, name: 'Divisas', hint: 'Efectivo USD y EUR' },
  { icon: Bitcoin, name: 'Binance', hint: 'USDT · Binance Pay' },
  { icon: Landmark, name: 'Zelle', hint: 'Transferencia USA' },
  { icon: Wallet, name: 'Zinli', hint: 'Billetera digital' },
  { icon: Smartphone, name: 'Wally', hint: 'Billetera digital' },
]

function FinancingSection() {
  return (
    <section id="pagos" className="relative scroll-mt-28 overflow-hidden py-20">
      {/* Resplandor izquierdo (Cashea) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-72 left-1/2 -ml-[600px] h-96 w-96 rounded-full bg-amber-400/25 blur-3xl"
      />
      {/* Resplandor derecho (Krece) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 ml-[220px] h-96 w-96 rounded-full bg-sky-400/25 blur-3xl"
      />

      <div className="wrap relative z-10">
        <div className="text-center">
          <span className="inline-block rounded-full bg-sky-100/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700">
            FINANCIAMIENTO
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Compra hoy, paga a tu ritmo
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Estrena sin tarjeta de crédito con las plataformas líderes de Venezuela, o paga directo con
            <br className="hidden sm:inline" /> tu método favorito.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {/* Cashea */}
          <div className="relative z-10 rounded-3xl border border-amber-200/90 bg-white p-7 shadow-sm sm:p-8">
            <span className="absolute right-6 top-6 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700 border border-amber-100">
              Líder en Venezuela
            </span>
            <div className="flex items-center gap-3.5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-400 text-slate-900 shadow-sm">
                <ShoppingBag className="h-6 w-6 stroke-[2.2]" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-slate-900">Cashea</h3>
                <p className="text-xs font-semibold text-amber-600">Compra hoy, paga después</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {['Paga en cuotas sin tarjeta de crédito', 'Aprobación rápida desde la app', 'Válido en nuestras 7 sedes'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-amber-400 text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <a
              href={waLink('Hola The Number One Maturín 👋, quiero comprar con Cashea. ¿Qué productos aplican y cómo es el proceso?')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-sm font-bold text-slate-950 shadow-md shadow-amber-500/25 transition hover:bg-amber-400 active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4 text-slate-950" />
              Cotizar con Cashea
            </a>
          </div>

          {/* Krece */}
          <div className="relative z-10 rounded-3xl border border-sky-200/90 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center gap-3.5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#00A3FF] text-white shadow-sm">
                <Zap className="h-6 w-6 stroke-[2.2] fill-white" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-extrabold text-slate-900">Krece</h3>
                <p className="text-xs font-semibold text-[#00A3FF]">Tu crédito al instante</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {['Crédito inmediato para estrenar', 'Requisitos simples, solo tu cédula', 'Cuotas que se adaptan a ti'].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-[#00A3FF] text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <a
              href={waLink('Hola The Number One Maturín 👋, quiero solicitar crédito con Krece. ¿Cuáles son los requisitos?')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00A3FF] py-3.5 text-sm font-bold text-white shadow-md shadow-sky-500/25 transition hover:bg-[#0092e6] active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4 text-white" />
              Solicitar Krece
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">* Financiamiento sujeto a aprobación de Cashea y Krece.</p>

        <h3 className="mt-14 text-center font-display text-xl font-bold text-slate-900">Formas de pago aceptadas</h3>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {PAYMENT_METHODS.map((m) => (
            <div key={m.name} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:border-[#00B4FF] hover:shadow-md">
              <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-[#00B4FF]"><m.icon className="h-5 w-5" /></span>
              <p className="mt-2.5 text-sm font-bold text-slate-900">{m.name}</p>
              <p className="mt-0.5 text-[11px] text-slate-500">{m.hint}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════ 5. SEDES (tabla branches) ═══════════════ */
function BranchesSection() {
  const [branches, setBranches] = useState<Branch[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    ;(async () => {
      if (!supabase) {
        await delay(250)
        if (active) { setBranches(fallbackBranches); setLoading(false) }
        return
      }
      const { data, error } = await supabase.from('branches').select('*').order('sort_order', { ascending: true })
      if (!active) return
      // Las sedes son datos factuales conocidos: ante error de red usamos el respaldo local.
      setBranches(error || !data?.length ? fallbackBranches : (data as Branch[]))
      setLoading(false)
    })()
    return () => { active = false }
  }, [])

  return (
    <section id="sedes" className="scroll-mt-28 py-20">
      <div className="wrap">
        <SectionHeading
          align="center"
          eyebrow="Monagas"
          title="Nuestras 7 sedes"
          subtitle="Maturín y Punta de Mata. Toca una sede y pide indicaciones para llegar por WhatsApp."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 7 }).map((_, i) => <BranchSkeleton key={i} />)
            : branches.map((b) => (
                <div key={b.id} className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#00B4FF] hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl font-extrabold tabular-nums text-sky-400/60">{pad2(b.sort_order)}.</span>
                    <span className={cx('chip', b.city === 'Maturín' ? 'bg-sky-50 text-[#00B4FF] border border-sky-200' : 'bg-cyan-50 text-cyan-700 border border-cyan-200')}>{b.city}</span>
                    {b.is_main && <span className="chip bg-yellow-50 text-yellow-800 border border-yellow-200">Principal</span>}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{b.address}</p>
                    {b.reference && (
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#00B4FF]" /> {b.reference}
                      </p>
                    )}
                  </div>
                  <a
                    href={waLink(branchWaMessage(b))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn mt-auto w-full border border-sky-200 bg-sky-50/70 px-3 py-2 text-xs font-bold text-sky-700 hover:border-[#00B4FF] hover:bg-[#00B4FF] hover:text-white"
                  >
                    <Navigation className="h-3.5 w-3.5" /> Pedir indicaciones
                  </a>
                </div>
              ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════ 6. HORARIOS Y CONTACTO ═══════════════ */
function isOpenNow(now: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Caracas',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0)
  const mins = h * 60 + m
  return wd === 'Sun' ? mins >= 510 && mins < 840 : mins >= 510 && mins < 1050
}

function HoursSection() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(id)
  }, [])
  const open = isOpenNow(now)

  return (
    <section id="horarios" className="scroll-mt-28 py-20">
      <div className="wrap">
        <SectionHeading
          align="center"
          eyebrow="Visítanos"
          title="Horarios de atención y contacto"
          subtitle="Te esperamos de lunes a domingo. Escríbenos y te atendemos al instante."
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
          {/* Horarios */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-sky-50 text-[#00B4FF]"><CalendarClock className="h-5 w-5" /></span>
                <h3 className="font-display text-xl font-bold text-slate-900">Horarios</h3>
              </div>
              <span className={cx('chip border', open ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-slate-300 bg-slate-100 text-slate-600')}>
                <span className={cx('h-1.5 w-1.5 rounded-full', open ? 'animate-pulse bg-emerald-500' : 'bg-slate-400')} />
                {open ? 'Abierto ahora' : 'Cerrado ahora'}
              </span>
            </div>
            <div className="mt-6 divide-y divide-sky-100">
              <div className="flex items-center justify-between py-4">
                <span className="font-medium text-slate-600">Lunes a Sábado</span>
                <span className="font-display font-bold tabular-nums text-slate-900">8:30 AM – 5:30 PM</span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="font-medium text-slate-600">Domingos</span>
                <span className="font-display font-bold tabular-nums text-slate-900">8:30 AM – 2:00 PM</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">Hora de Venezuela (GMT-4). El indicador se calcula en tiempo real.</p>
          </div>

          {/* Contacto */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-slate-900 shadow-sm">
            <h3 className="relative font-display text-xl font-bold text-slate-900">Contacto directo</h3>
            <ul className="relative mt-6 space-y-4">
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-[#00B4FF]"><Phone className="h-4 w-4" /></span>
                <span>
                  <span className="block text-xs text-slate-500">Tienda principal</span>
                  <a href={`tel:${STORE.phoneIntl}`} className="font-semibold text-slate-900 hover:text-[#00B4FF]">{STORE.phoneDisplay}</a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-[#00B4FF]"><Instagram className="h-4 w-4" /></span>
                <span>
                  <span className="block text-xs text-slate-500">Instagram</span>
                  <a href={STORE.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 hover:text-[#00B4FF]">{STORE.instagram}</a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-[#00B4FF]"><MapPin className="h-4 w-4" /></span>
                <span>
                  <span className="block text-xs text-slate-500">Sede principal</span>
                  <span className="font-semibold text-slate-900">Av. Miranda, Local #25 · Frente a Tealca</span>
                </span>
              </li>
            </ul>
            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp relative mt-8 w-full">
              <WhatsAppIcon className="h-4 w-4" /> Escribir a la tienda principal
            </a>
            <span className="chip relative mt-4 border border-sky-200 bg-sky-50 text-[11px] text-sky-800">RIF: {STORE.rif}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════ 7. CIERRE DE CONVERSIÓN ═══════════════ */
function FinalCta() {
  return (
    <section className="relative overflow-hidden py-16 text-slate-700">
      <div className="wrap relative mx-auto max-w-3xl text-center">
        <h2 className="text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900">¿Listo para estrenar hoy?</h2>
        <p className="mt-4 text-lg text-slate-600">
          Cotiza tu producto favorito por WhatsApp o explora el catálogo completo con precios REF actualizados.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/catalogo" className="btn bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] text-base text-white shadow-xl shadow-sky-500/30 hover:from-[#0369A1] hover:to-[#0284C7]">
            Explorar Catálogo <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="btn border border-sky-200 bg-white/90 text-base text-slate-900 hover:bg-sky-50 hover:border-[#00B4FF] shadow-sm">
            <WhatsAppIcon className="h-5 w-5" /> Cotizar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      {/* A partir de aquí el fondo de la página continúa en blanco */}
      <div className="relative">
        <BlueTechBackdrop />
        <div className="relative">
          <DistributorSection />
          <FeaturedSection />
          <FinancingSection />
          <BranchesSection />
          <HoursSection />
          <FinalCta />
        </div>
      </div>
    </>
  )
}