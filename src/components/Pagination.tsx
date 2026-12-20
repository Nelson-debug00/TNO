import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cx } from '../lib/utils'

function pageList(current: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b)
  const out: (number | '…')[] = []
  let prev = 0
  for (const p of pages) {
    if (p - prev > 1) out.push('…')
    out.push(p)
    prev = p
  }
  return out
}

export default function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number
  totalPages: number
  onChange: (page: number) => void
}) {
  return (
    <nav className="flex items-center justify-center gap-1.5" aria-label="Paginación del catálogo">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/20 bg-[#0B1F3A]/70 text-[#94A3B8] transition hover:border-sky-400/50 hover:bg-[#0E2A4E] hover:text-white disabled:pointer-events-none disabled:opacity-40"
        aria-label="Página anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {pageList(page, totalPages).map((p, i) =>
        p === '…' ? (
          <span key={`e${i}`} className="px-1 text-[#94A3B8]">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={cx(
              'h-10 min-w-10 rounded-xl px-3 text-sm font-semibold tabular-nums transition',
              p === page
                ? 'bg-gradient-to-r from-[#0284C7] to-[#0EA5E9] text-white shadow-lg shadow-sky-500/25'
                : 'border border-sky-400/20 bg-[#0B1F3A]/70 text-[#94A3B8] hover:border-sky-400/50 hover:bg-[#0E2A4E] hover:text-white',
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
        className="grid h-10 w-10 place-items-center rounded-xl border border-sky-400/20 bg-[#0B1F3A]/70 text-[#94A3B8] transition hover:border-sky-400/50 hover:bg-[#0E2A4E] hover:text-white disabled:pointer-events-none disabled:opacity-40"
        aria-label="Página siguiente"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  )
}