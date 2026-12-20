import { AlertTriangle, PackageSearch, RefreshCw, Settings2 } from 'lucide-react'

/** Aviso de modo demo cuando no hay credenciales .env configuradas. */
export function DemoNotice() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-yellow-400/40 bg-yellow-400/10 px-4 py-3 text-sm text-yellow-200">
      <Settings2 className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
      <p>
        <strong>Modo demostración:</strong> estás viendo datos de ejemplo. Configura{' '}
        <code className="rounded bg-[#0B1F3A] border border-yellow-400/30 px-1 py-0.5 text-xs font-semibold text-yellow-300">VITE_SUPABASE_URL</code> y{' '}
        <code className="rounded bg-[#0B1F3A] border border-yellow-400/30 px-1 py-0.5 text-xs font-semibold text-yellow-300">VITE_SUPABASE_ANON_KEY</code> en tu{' '}
        <code className="rounded bg-[#0B1F3A] border border-yellow-400/30 px-1 py-0.5 text-xs font-semibold text-yellow-300">.env</code> para conectar el inventario real.
      </p>
    </div>
  )
}

export function ErrorState({ message, onRetry }: { message?: string; onRetry: () => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-rose-500/30 bg-[#0B1F3A]/90 px-6 py-10 text-center backdrop-blur-md">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-500/20 text-rose-400">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <div>
        <p className="font-display text-lg font-bold text-[#F1F5F9]">Algo salió mal</p>
        <p className="mt-1 text-sm text-[#94A3B8]">
          {message ?? 'No pudimos conectar con el inventario. Revisa tu conexión e intenta de nuevo.'}
        </p>
      </div>
      <button type="button" onClick={onRetry} className="btn btn-primary px-4 py-2.5">
        <RefreshCw className="h-4 w-4" /> Reintentar
      </button>
    </div>
  )
}

export function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-2xl border border-sky-400/20 bg-[#0B1F3A]/80 px-6 py-10 text-center backdrop-blur-md">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-500/20 text-sky-400">
        <PackageSearch className="h-6 w-6" />
      </span>
      <div>
        <p className="font-display text-lg font-bold text-[#F1F5F9]">Sin resultados</p>
        <p className="mt-1 text-sm text-[#94A3B8]">
          No encontramos productos con esos filtros. Prueba otra búsqueda o límpialos.
        </p>
      </div>
      <button type="button" onClick={onClear} className="btn btn-outline px-4 py-2.5">
        Limpiar filtros
      </button>
    </div>
  )
}