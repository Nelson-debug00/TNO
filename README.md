# The Number One Maturín

Sitio web de catálogo para The Number One Maturín, construido con **React + TypeScript + Vite + Tailwind CSS**, con **Supabase** como backend.

## Requisitos

- Node.js 20+ (probado con Node 26)
- npm 10+

## Puesta en marcha

```bash
npm install
cp .env.example .env   # completa tus credenciales
npm run dev
```

La app abre en `http://localhost:5173`.

> Sin `.env` configurado la app funciona igual, usando los datos de respaldo de `src/data/fallbackData.ts`.

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `VITE_SUPABASE_URL` | URL del proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clave anónima (pública) del proyecto |
| `VITE_WHATSAPP_NUMBER` | Número de WhatsApp en formato internacional (sin `+`) |

## Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Type-check + build de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `npm run lint` | Linter (oxlint) |

## Base de datos

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Abre el **SQL Editor** y ejecuta el contenido de `supabase/schema.sql`.
3. Copia la URL y la `anon key` desde *Project Settings → API* a tu `.env`.

## Estructura

```
src/
├── lib/          # cliente Supabase y utilidades
├── data/         # datos de respaldo (fallback)
├── hooks/        # hooks reutilizables
├── components/   # UI
└── pages/        # rutas (Home, Catalog)
```

## Notas

Los archivos marcados con `TODO` son placeholders mínimos y funcionales: reemplázalos con tu implementación definitiva.
