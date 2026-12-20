import {
  AirVent, Headphones, Home as HomeIcon, Laptop, Microwave, Package,
  Refrigerator, Smartphone, Speaker, SprayCan, Tv, WashingMachine,
  type LucideIcon,
} from 'lucide-react'

/* ─── Datos maestros de la tienda ─── */
export const STORE = {
  name: 'The Number One Maturín',
  rif: 'J-40997517-7',
  whatsappNumber: '584128655141',
  phoneDisplay: '0412-8655141',
  phoneIntl: '+584128655141',
  instagram: '@the_number_one_maturin_',
  instagramUrl: 'https://www.instagram.com/the_number_one_maturin_',
}

/* ─── Helpers ─── */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export const pad2 = (n: number) => String(n).padStart(2, '0')

export const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Precio REF formateado (se renderiza con clase tabular-nums) */
export function formatRef(value: number): string {
  return (
    '$' +
    new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value)
  )
}

export function discountPercent(price: number, oldPrice: number | null): number | null {
  if (!oldPrice || oldPrice <= price) return null
  return Math.round((1 - price / oldPrice) * 100)
}

/* ─── WhatsApp: enlaces con mensaje prellenado contextual ─── */
export function waLink(message: string): string {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function productWaMessage(p: {
  name: string
  brand: string | null
  price_ref: number
  sku: string | null
}): string {
  const lines = [
    'Hola The Number One Maturín 👋',
    'Me interesa este producto del catálogo web:',
    `• ${p.name}${p.brand ? ` (${p.brand})` : ''}`,
    `• Precio REF: ${formatRef(p.price_ref)}`,
  ]
  if (p.sku) lines.push(`• SKU: ${p.sku}`)
  lines.push('¿Está disponible? Quiero conocer formas de pago y entrega.')
  return lines.join('\n')
}

export function branchWaMessage(b: {
  sort_order: number
  city: string
  address: string
  reference: string | null
}): string {
  return (
    `Hola The Number One Maturín 👋. Quiero visitar la sede ${pad2(b.sort_order)} de ${b.city}: ` +
    `${b.address}${b.reference ? ` (${b.reference})` : ''}. ¿Me envían las indicaciones para llegar?`
  )
}

/* ─── Mapa de iconos por categoría (slug de icono guardado en la tabla) ─── */
export const CATEGORY_ICONS: Record<string, LucideIcon> = {
  tv: Tv,
  'air-vent': AirVent,
  'washing-machine': WashingMachine,
  refrigerator: Refrigerator,
  microwave: Microwave,
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  speaker: Speaker,
  'spray-can': SprayCan,
  home: HomeIcon,
  package: Package,
}