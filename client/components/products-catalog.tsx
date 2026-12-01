'use client'

import { PackageX, Search } from 'lucide-react'
import { useMemo, useState } from 'react'

import { ProductCard } from '@/components/product-card'
import { categories, products } from '@/lib/products'
import { cn } from '@/lib/utils'

const filters = ['All', ...categories] as const

export function ProductsCatalog() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState<(typeof filters)[number]>('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const matchesCategory = active === 'All' || p.category === active
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        [...p.printing, ...p.finishing].some((t) =>
          t.toLowerCase().includes(q),
        )
      return matchesCategory && matchesQuery
    })
  }, [query, active])

  return (
    <div>
      <div className="rounded-3xl border border-border/60 bg-card/70 p-4 shadow-sm backdrop-blur-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="flex w-full items-center gap-2.5 rounded-full border border-border/70 bg-background px-4 py-2.5 text-sm transition-colors focus-within:border-brand/50 lg:max-w-xs">
            <Search className="size-4 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products"
              className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-all',
                  active === f
                    ? 'bg-gradient-to-br from-brand-soft to-brand text-brand-foreground shadow-[0_10px_24px_-12px_oklch(0.52_0.19_15_/_0.8)]'
                    : 'border border-border/70 bg-background text-foreground/75 hover:border-brand/40 hover:text-brand',
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              variant="detailed"
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border py-20 text-center">
          <PackageX className="size-10 text-muted-foreground/60" />
          <p className="mt-4 font-serif text-lg font-semibold text-foreground">
            No products match your search
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a different keyword or category filter.
          </p>
        </div>
      )}
    </div>
  )
}
