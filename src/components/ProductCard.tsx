import { useState } from 'react'
import { CreditCard, Package, ShoppingCart, Zap } from 'lucide-react'
import type { ProductWithCategory } from '../lib/supabase'
import { CATEGORY_ICONS, formatRef, productWaMessage, waLink } from '../lib/utils'
import { useCart } from '../lib/cart'
import WhatsAppIcon from './WhatsAppIcon'

export default function ProductCard({ product }: { product: ProductWithCategory }) {
  const [imgFailed, setImgFailed] = useState(false)
  const { addItem } = useCart()
  const Icon = CATEGORY_ICONS[product.categories?.icon ?? ''] ?? Package
  const showImage = product.image_url && !imgFailed

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      sku: product.sku,
      price_ref: product.price_ref,
      image_url: product.image_url,
    })
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white/95 backdrop-blur-sm shadow-[0_10px_30px_-12px_rgba(0,180,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF] hover:shadow-[0_20px_40px_-12px_rgba(0,180,255,0.25)]">
      {/* Imagen (lazy + fallback elegante por categoría) */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-slate-50 to-[#E0F7FF]/30 p-2 flex items-center justify-center">
        {showImage ? (
          <img
            src={product.image_url!}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain rounded-lg transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <Icon className="h-14 w-14 text-sky-400/50" strokeWidth={1.25} />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">Foto referencial</span>
          </div>
        )}
        {!product.in_stock && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-800/90 px-2 py-0.5 text-[10px] font-bold text-white">Agotado</span>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#00B4FF]">{product.brand ?? 'Genérico'}</span>
        </div>

        <h3 className="line-clamp-2 min-h-[2.5rem] font-display text-[15px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-sky-700">
          {product.name}
        </h3>

        <div className="mt-auto flex flex-wrap items-end gap-x-2 gap-y-1">
          <span className="font-display text-2xl font-extrabold tabular-nums leading-none text-slate-900">
            {formatRef(product.price_ref)}
          </span>
          {product.old_price_ref && (
            <span className="text-sm tabular-nums text-slate-400 line-through">{formatRef(product.old_price_ref)}</span>
          )}
        </div>

        {(product.cashea || product.krece) && (
          <div className="flex flex-wrap gap-1.5">
            {product.cashea && (
              <span className="inline-flex items-center gap-1 rounded-full border border-yellow-300 bg-yellow-50 px-2 py-0.5 text-[10px] font-bold text-yellow-800">
                <Zap className="h-3 w-3 text-yellow-600" /> Cashea
              </span>
            )}
            {product.krece && (
              <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-800">
                <CreditCard className="h-3 w-3 text-[#00B4FF]" /> Krece
              </span>
            )}
          </div>
        )}

        {product.in_stock ? (
          <button
            type="button"
            onClick={handleAdd}
            className="btn mt-2 w-full bg-sky-600 px-3 py-2.5 text-xs font-semibold text-white shadow-lg shadow-sky-600/30 hover:bg-sky-500 active:scale-[0.98]"
          >
            <ShoppingCart className="h-4 w-4" />
            Agregar al carrito
          </button>
        ) : (
          <a
            href={waLink(productWaMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp mt-2 w-full px-3 py-2.5 text-xs font-semibold opacity-90"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Consultar disponibilidad
          </a>
        )}
      </div>
    </article>
  )
}
