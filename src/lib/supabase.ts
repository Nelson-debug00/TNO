import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/* ─── Tipos de las tablas (espejo de supabase/schema.sql) ─── */

export interface Category {
  id: string
  name: string
  slug: string
  icon: string | null
  sort_order: number | null
}

export interface Product {
  id: string
  sku: string | null
  name: string
  brand: string | null
  category_id: string | null
  price_ref: number
  old_price_ref: number | null
  image_url: string | null // URL pública de Supabase Storage (WebP)
  is_featured: boolean
  cashea: boolean
  krece: boolean
  in_stock: boolean
  created_at: string
}

/** Producto con la categoría embebida vía FK: select('*, categories(name, slug, icon)') */
export type ProductWithCategory = Product & {
  categories: Pick<Category, 'name' | 'slug' | 'icon'> | null
}

export interface Branch {
  id: string
  sort_order: number
  city: string
  address: string
  reference: string | null
  is_main: boolean | null
}

/* ─── Cliente tolerante a .env vacío (modo demo) ─── */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey && /^https?:\/\//.test(supabaseUrl)
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null

export const isSupabaseConfigured = supabase !== null