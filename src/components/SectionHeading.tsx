import type { ReactNode } from 'react'
import { cx } from '../lib/utils'

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  onDark = false,
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: string
  align?: 'left' | 'center'
  dark?: boolean
  /** Texto claro para secciones sobre fondos oscuros. */
  onDark?: boolean
}) {
  return (
    <div className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && (
        <span className={cx('text-xs font-extrabold uppercase tracking-[0.25em]', dark ? 'text-yellow-600' : 'text-[#00B4FF]')}>
          {eyebrow}
        </span>
      )}
      <h2 className={cx('mt-2 text-balance font-display text-3xl font-extrabold tracking-tight sm:text-4xl', onDark ? 'text-white' : 'text-slate-900')}>
        {title}
      </h2>
      {subtitle && <p className={cx('mt-3 text-base', onDark ? 'text-slate-300' : 'text-slate-600')}>{subtitle}</p>}
    </div>
  )
}