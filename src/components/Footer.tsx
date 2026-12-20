import { Link } from 'react-router-dom'
import { Clock, Instagram, MapPin, Phone } from 'lucide-react'
import { fallbackBranches } from '../data/fallbackData'
import { STORE, pad2, waLink } from '../lib/utils'
import WhatsAppIcon from './WhatsAppIcon'

const PAYMENTS = ['Bolívares', 'Divisas', 'Binance', 'Zelle', 'Zinli', 'Wally']

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-sky-200/60 bg-white/80 backdrop-blur-md text-slate-600">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Marca */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#0EA5E9] font-display text-sm font-extrabold text-white shadow-md shadow-sky-500/25">N°1</span>
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold text-slate-900">The Number One</span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.35em] text-[#00B4FF]">Maturín</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Tecnología, Electrodomésticos, Perfumería y Hogar. Distribuidor autorizado X-ROOC y AIWA en Monagas.
          </p>
          <span className="chip mt-4 border border-sky-200 bg-sky-50 text-sky-800">RIF: {STORE.rif}</span>
          <div className="mt-4 flex gap-2">
            <a href={STORE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-xl border border-sky-200 bg-white text-slate-700 shadow-sm transition hover:bg-[#00B4FF] hover:text-white hover:border-[#00B4FF]">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={waLink('Hola The Number One Maturín 👋, quiero información.')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-xl border border-emerald-200 bg-white text-emerald-600 shadow-sm transition hover:bg-[#25D366] hover:text-white hover:border-[#25D366]">
              <WhatsAppIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Sedes */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">Nuestras 7 sedes</h3>
          <ul className="mt-4 space-y-2 text-xs text-slate-600">
            {fallbackBranches.map((b) => (
              <li key={b.id} className="flex gap-2">
                <span className="font-display font-extrabold tabular-nums text-[#00B4FF]">{pad2(b.sort_order)}</span>
                <span>
                  <strong className="text-slate-900">{b.address}</strong>
                  {b.reference ? ` · ${b.reference}` : ''} <span className="text-slate-500">({b.city})</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Enlaces */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">Explora</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/#inicio" className="hover:text-[#00B4FF] transition-colors">Inicio</Link></li>
            <li><Link to="/catalogo" className="font-semibold text-[#00B4FF] hover:underline transition-colors">Catálogo completo</Link></li>
            <li><Link to="/#x-rooc" className="hover:text-[#00B4FF] transition-colors">X-ROOC &amp; AIWA</Link></li>
            <li><Link to="/#pagos" className="hover:text-[#00B4FF] transition-colors">Pagos y Crédito</Link></li>
            <li><Link to="/#sedes" className="hover:text-[#00B4FF] transition-colors">Sedes</Link></li>
            <li><Link to="/#horarios" className="hover:text-[#00B4FF] transition-colors">Horarios</Link></li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">Contacto</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#00B4FF]" />
              <a href={`tel:${STORE.phoneIntl}`} className="hover:text-slate-900 transition-colors">{STORE.phoneDisplay}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Instagram className="h-4 w-4 shrink-0 text-[#00B4FF]" />
              <a href={STORE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">{STORE.instagram}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00B4FF]" />
              <span>Av. Miranda, Local #25, Maturín (frente a Tealca)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#00B4FF]" />
              <span>Lun–Sáb 8:30 AM–5:30 PM<br />Dom 8:30 AM–2:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Métodos de pago */}
      <div className="border-t border-sky-100">
        <div className="wrap flex flex-wrap items-center gap-2 py-4 text-xs">
          <span className="mr-1 font-semibold text-slate-500">Aceptamos:</span>
          <span className="chip border border-yellow-300 bg-yellow-50 text-yellow-800">Cashea</span>
          <span className="chip border border-sky-200 bg-sky-50 text-sky-800">Krece</span>
          {PAYMENTS.map((p) => (
            <span key={p} className="chip border border-sky-100 bg-white text-slate-600">{p}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-sky-100 py-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {STORE.name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
