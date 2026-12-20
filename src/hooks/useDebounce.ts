import { useEffect, useState } from 'react'

/** Retrasa la propagación de un valor (búsqueda → Supabase) para no spamear la API. */
export default function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = window.setTimeout(() => setDebounced(value), delayMs)
    return () => window.clearTimeout(id)
  }, [value, delayMs])

  return debounced
}