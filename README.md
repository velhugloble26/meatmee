# MEATME website (Next.js)

Next.js 16 (App Router) + Tailwind CSS v4 + shadcn/ui.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm test
```

## Structure
- `src/app/layout.tsx` – root layout + site metadata
- `src/app/page.tsx` – `/` (server component, SEO metadata) → renders `components/home.tsx`
- `src/components/home.tsx` – interactive page (cart, search, hero slider) – client component
- `src/app/not-found.tsx`, `src/app/error.tsx` – 404 / error pages
- `src/data/products.ts`, `src/lib/cart.ts` – catalog and pure cart logic (unchanged)
