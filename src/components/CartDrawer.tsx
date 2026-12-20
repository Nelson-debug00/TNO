import { useEffect } from 'react'
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react'
import { useCart } from '../lib/cart'
import { formatRef, waLink } from '../lib/utils'
import WhatsAppIcon from './WhatsAppIcon'

function cartWaMessage(items: { name: string; brand: string | null; sku: string | null; price_ref: number; quantity: number }[], total: number) {
  const lines = ['Hola The Number One Maturín 👋', 'Quiero hacer el siguiente pedido desde la web:']
  items.forEach((item) => {
    lines.push(
      `• ${item.quantity}x ${item.name}${item.brand ? ` (${item.brand})` : ''} — ${formatRef(item.price_ref * item.quantity)}` +
        (item.sku ? ` [SKU: ${item.sku}]` : ''),
    )
  })
  lines.push(`Total: ${formatRef(total)}`)
  lines.push('¿Me confirman disponibilidad y formas de pago?')
  return lines.join('\n')
}

export default function CartDrawer() {
  const { items, count, total, isOpen, closeCart, removeItem, setQuantity, clear } = useCart()

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Carrito de compras">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={closeCart} />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-slate-900">
            <ShoppingCart className="h-5 w-5 text-[#00B4FF]" />
            Tu carrito
            {count > 0 && (
              <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-700">{count}</span>
            )}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Cerrar carrito"
            className="grid h-9 w-9 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <ShoppingCart className="h-14 w-14 text-slate-300" strokeWidth={1.5} />
              <p className="font-display text-lg font-bold text-slate-700">Tu carrito está vacío</p>
              <p className="text-sm text-slate-500">Agrega productos desde el catálogo para armar tu pedido.</p>
              <button
                type="button"
                onClick={closeCart}
                className="btn mt-2 bg-sky-600 text-sm text-white hover:bg-sky-500"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 rounded-xl border border-slate-200 p-3">
                  <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-50">
                    {item.image_url ? (
                      <img src={item.image_url} alt={item.name} className="h-full w-full object-contain" />
                    ) : (
                      <ShoppingCart className="h-6 w-6 text-slate-300" />
                    )}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#00B4FF]">{item.brand ?? 'Genérico'}</p>
                    <p className="line-clamp-2 text-sm font-semibold text-slate-900">{item.name}</p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity - 1)}
                          aria-label={`Quitar una unidad de ${item.name}`}
                          className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(item.id, item.quantity + 1)}
                          aria-label={`Agregar una unidad de ${item.name}`}
                          className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-100"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-display text-sm font-extrabold tabular-nums text-slate-900">
                        {formatRef(item.price_ref * item.quantity)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Eliminar ${item.name} del carrito`}
                    className="grid h-8 w-8 shrink-0 place-items-center self-start rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">Total</span>
              <span className="font-display text-2xl font-extrabold tabular-nums text-slate-900">{formatRef(total)}</span>
            </div>
            <a
              href={waLink(cartWaMessage(items, total))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp w-full py-3 text-sm font-semibold"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Enviar pedido por WhatsApp
            </a>
            <div className="mt-2 flex justify-between text-xs">
              <button type="button" onClick={closeCart} className="font-semibold text-sky-700 hover:underline">
                Seguir comprando
              </button>
              <button type="button" onClick={clear} className="font-semibold text-slate-500 hover:text-rose-600">
                Vaciar carrito
              </button>
            </div>
          </footer>
        )}
      </aside>
    </div>
  )
}
