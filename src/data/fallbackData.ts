import type { Branch, Category, Product, ProductWithCategory } from '../lib/supabase'

/* ─── Categorías ─── */
export const fallbackCategories: Category[] = [
  { id: 'cat-tv', name: 'Televisores', slug: 'televisores', icon: 'tv', sort_order: 1 },
  { id: 'cat-ac', name: 'Aires Acondicionados', slug: 'aires-acondicionados', icon: 'air-vent', sort_order: 2 },
  { id: 'cat-lav', name: 'Lavadoras', slug: 'lavadoras', icon: 'washing-machine', sort_order: 3 },
  { id: 'cat-ref', name: 'Refrigeración', slug: 'refrigeracion', icon: 'refrigerator', sort_order: 4 },
  { id: 'cat-tec', name: 'Tecnología', slug: 'tecnologia', icon: 'smartphone', sort_order: 5 },
  { id: 'cat-elec', name: 'Electrodomésticos', slug: 'electrodomesticos', icon: 'microwave', sort_order: 6 },
  { id: 'cat-per', name: 'Perfumería', slug: 'perfumeria', icon: 'spray-can', sort_order: 7 },
  { id: 'cat-hog', name: 'Hogar', slug: 'hogar', icon: 'home', sort_order: 8 },
]

const cat = (slug: string) => fallbackCategories.find((c) => c.slug === slug)!

/* ─── Las 7 sedes reales ─── */
export const fallbackBranches: Branch[] = [
  { id: 'b1', sort_order: 1, city: 'Maturín', address: 'Av. Miranda, Local #25', reference: 'Frente a Tealca', is_main: true },
  { id: 'b2', sort_order: 2, city: 'Maturín', address: 'Calle Monagas', reference: 'Frente a Canguro', is_main: false },
  { id: 'b3', sort_order: 3, city: 'Maturín', address: 'Av. Bicentenario', reference: 'Frente a Joyería Patrik', is_main: false },
  { id: 'b4', sort_order: 4, city: 'Maturín', address: 'Av. Bicentenario', reference: 'Frente al Palacio del Blúmer', is_main: false },
  { id: 'b5', sort_order: 5, city: 'Punta de Mata', address: 'Av. Bolívar', reference: 'Frente a Bripaka', is_main: false },
  { id: 'b6', sort_order: 6, city: 'Punta de Mata', address: 'Punta de Mata', reference: 'Diagonal al Banco de Venezuela', is_main: false },
  { id: 'b7', sort_order: 7, city: 'Maturín', address: 'C.C. La Cascada, local PB-01', reference: 'Nivel Sótano', is_main: false },
]

/* ─── Productos de ejemplo (incluye los 8 destacados AIWA con precios REF reales) ─── */
type RawProduct = Omit<Product, 'category_id'> & { categorySlug: string }

const raw: RawProduct[] = [
  // ★ Destacados (is_featured = true)
  { id: 'p01', sku: 'TV-AIW-43', name: 'Smart TV AIWA 43" 4K UHD', brand: 'AIWA', categorySlug: 'televisores', price_ref: 326, old_price_ref: 360, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-12T14:00:00Z' },
  { id: 'p02', sku: 'AC-SPL-24', name: 'Aire Acondicionado Split AIWA 24.000 BTU', brand: 'AIWA', categorySlug: 'aires-acondicionados', price_ref: 730, old_price_ref: 799, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-11T14:00:00Z' },
  { id: 'p03', sku: 'AC-SPL-12', name: 'Aire Acondicionado Split AIWA 12.000 BTU', brand: 'AIWA', categorySlug: 'aires-acondicionados', price_ref: 392, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-10T14:00:00Z' },
  { id: 'p04', sku: 'AC-VEN-08', name: 'Aire Acondicionado de Ventana AIWA 8.000 BTU', brand: 'AIWA', categorySlug: 'aires-acondicionados', price_ref: 291, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-09T14:00:00Z' },
  { id: 'p05', sku: 'AC-VEN-05', name: 'Aire Acondicionado de Ventana AIWA 5.000 BTU', brand: 'AIWA', categorySlug: 'aires-acondicionados', price_ref: 190, old_price_ref: 210, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-08T14:00:00Z' },
  { id: 'p06', sku: 'LV-SA-11', name: 'Lavadora Semi-Automática AIWA 11 KG', brand: 'AIWA', categorySlug: 'lavadoras', price_ref: 360, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-07T14:00:00Z' },
  { id: 'p07', sku: 'LV-SA-09', name: 'Lavadora Semi-Automática AIWA 9 KG', brand: 'AIWA', categorySlug: 'lavadoras', price_ref: 284, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-06T14:00:00Z' },
  { id: 'p08', sku: 'LV-SA-07', name: 'Lavadora Semi-Automática AIWA 7 KG', brand: 'AIWA', categorySlug: 'lavadoras', price_ref: 243, old_price_ref: 265, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-05T14:00:00Z' },
  // Resto del inventario de muestra (para probar paginación, filtros y orden)
  { id: 'p09', sku: 'XR-X5-128', name: 'Teléfono X-ROOC X5 128GB', brand: 'X-ROOC', categorySlug: 'tecnologia', price_ref: 129, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-04T14:00:00Z' },
  { id: 'p10', sku: 'XR-NP-256', name: 'Teléfono X-ROOC Note Pro 256GB', brand: 'X-ROOC', categorySlug: 'tecnologia', price_ref: 165, old_price_ref: 185, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-03T14:00:00Z' },
  { id: 'p11', sku: 'TV-AIW-32', name: 'Smart TV AIWA 32" HD', brand: 'AIWA', categorySlug: 'televisores', price_ref: 219, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: true, in_stock: true, created_at: '2026-12-02T14:00:00Z' },
  { id: 'p12', sku: 'SP-AIW-08', name: 'Corneta Bluetooth AIWA 8" Recargable', brand: 'AIWA', categorySlug: 'tecnologia', price_ref: 45, old_price_ref: null, image_url: null, is_featured: true, cashea: true, krece: false, in_stock: true, created_at: '2026-12-01T14:00:00Z' },
  { id: 'p13', sku: 'HP-AIW-TWS', name: 'Audífonos Bluetooth AIWA TWS', brand: 'AIWA', categorySlug: 'tecnologia', price_ref: 15, old_price_ref: null, image_url: null, is_featured: false, cashea: false, krece: false, in_stock: true, created_at: '2026-11-28T14:00:00Z' },
  { id: 'p14', sku: 'RF-AIW-320', name: 'Nevera AIWA 2 Puertas 320L', brand: 'AIWA', categorySlug: 'refrigeracion', price_ref: 540, old_price_ref: 599, image_url: null, is_featured: false, cashea: true, krece: true, in_stock: true, created_at: '2026-11-25T14:00:00Z' },
  { id: 'p15', sku: 'MW-AIW-20', name: 'Microondas AIWA 20L', brand: 'AIWA', categorySlug: 'electrodomesticos', price_ref: 98, old_price_ref: null, image_url: null, is_featured: false, cashea: true, krece: false, in_stock: true, created_at: '2026-11-22T14:00:00Z' },
  { id: 'p16', sku: 'AF-AIW-55', name: 'Freidora de Aire AIWA 5.5L', brand: 'AIWA', categorySlug: 'electrodomesticos', price_ref: 62, old_price_ref: 75, image_url: null, is_featured: false, cashea: true, krece: true, in_stock: true, created_at: '2026-11-20T14:00:00Z' },
  { id: 'p17', sku: 'RC-AIW-18', name: 'Olla Arrocera AIWA 1.8L', brand: 'AIWA', categorySlug: 'electrodomesticos', price_ref: 26, old_price_ref: null, image_url: null, is_featured: false, cashea: false, krece: false, in_stock: true, created_at: '2026-11-18T14:00:00Z' },
  { id: 'p18', sku: 'BL-AIW-3V', name: 'Licuadora AIWA 3 Velocidades', brand: 'AIWA', categorySlug: 'electrodomesticos', price_ref: 28, old_price_ref: null, image_url: null, is_featured: false, cashea: false, krece: false, in_stock: true, created_at: '2026-11-15T14:00:00Z' },
  { id: 'p19', sku: 'FN-AIW-16', name: 'Ventilador Recargable AIWA 16"', brand: 'AIWA', categorySlug: 'hogar', price_ref: 32, old_price_ref: null, image_url: null, is_featured: false, cashea: true, krece: false, in_stock: false, created_at: '2026-11-12T14:00:00Z' },
  { id: 'p20', sku: 'LP-LED-REC', name: 'Lámpara Recargable LED de Emergencia', brand: 'AIWA', categorySlug: 'hogar', price_ref: 12, old_price_ref: null, image_url: null, is_featured: false, cashea: false, krece: false, in_stock: true, created_at: '2026-11-10T14:00:00Z' },
  { id: 'p21', sku: 'PL-AIW-VP', name: 'Plancha a Vapor AIWA', brand: 'AIWA', categorySlug: 'hogar', price_ref: 18, old_price_ref: null, image_url: null, is_featured: false, cashea: false, krece: false, in_stock: true, created_at: '2026-11-08T14:00:00Z' },
  { id: 'p22', sku: 'PF-LAT-YAR', name: 'Perfume Lattafa Yara 100ml EDP', brand: 'Lattafa', categorySlug: 'perfumeria', price_ref: 38, old_price_ref: 45, image_url: null, is_featured: false, cashea: true, krece: false, in_stock: true, created_at: '2026-11-05T14:00:00Z' },
  { id: 'p23', sku: 'PF-BHA-KIN', name: 'Perfume Bharara King 100ml EDP', brand: 'Bharara', categorySlug: 'perfumeria', price_ref: 55, old_price_ref: null, image_url: null, is_featured: false, cashea: true, krece: false, in_stock: true, created_at: '2026-11-03T14:00:00Z' },
  { id: 'p24', sku: 'PF-CH-GG', name: 'Perfume Carolina Herrera Good Girl 80ml', brand: 'Carolina Herrera', categorySlug: 'perfumeria', price_ref: 120, old_price_ref: null, image_url: null, is_featured: false, cashea: true, krece: true, in_stock: true, created_at: '2026-11-01T14:00:00Z' },
]

export const fallbackProducts: ProductWithCategory[] = raw.map(({ categorySlug, ...p }) => {
  const c = cat(categorySlug)
  return { ...p, category_id: c.id, categories: { name: c.name, slug: c.slug, icon: c.icon } }
})

export const fallbackBrands: string[] = [...new Set(fallbackProducts.map((p) => p.brand).filter((b): b is string => !!b))].sort()