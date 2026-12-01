'use client'

import { ArrowRight, BadgeCheck, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'

import type { Product } from '@/lib/products'
import { cn } from '@/lib/utils'
import { cardHover, imageHover, buttonHover, arrowHover } from '@/lib/animations'

const categoryTone: Record<string, string> = {
  Packaging: 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
  Fashion: 'bg-rose-500/12 text-rose-700 dark:text-rose-300',
  Food: 'bg-orange-500/12 text-orange-700 dark:text-orange-300',
  Beauty: 'bg-pink-500/12 text-pink-700 dark:text-pink-300',
  Healthcare: 'bg-teal-500/12 text-teal-700 dark:text-teal-300',
  Stationery: 'bg-violet-500/12 text-violet-700 dark:text-violet-300',
}

export function ProductCard({
  product,
  variant = 'featured',
}: {
  product: Product
  variant?: 'featured' | 'detailed'
}) {
  return (
    <motion.article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_2px_20px_-12px_oklch(0.4_0.12_18_/_0.25)] transition-all duration-300 hover:border-brand/30 hover:shadow-[0_30px_60px_-30px_oklch(0.5_0.15_18_/_0.45)]"
      variants={cardHover}
      whileHover="whileHover"
      transition={{ duration: 0.2 }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.div
          className="w-full h-full"
          variants={imageHover}
          whileHover="whileHover"
          transition={{ duration: 0.4 }}
        >
          <Image
            src={product.image || '/placeholder.svg'}
            alt={`${product.name} by Soni Offsets`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />
        <span
          className={cn(
            'absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md',
            categoryTone[product.category] ?? 'bg-background/70 text-foreground',
          )}
        >
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold text-foreground">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        {variant === 'detailed' ? (
          <div className="mt-5 space-y-4">
            <TagGroup label="Printing options" items={product.printing} muted />
            <TagGroup label="Finishing options" items={product.finishing} />
            <div className="mt-2 flex items-center justify-between gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand">
                <Sparkles className="size-3.5" /> Premium offering
              </span>
              <motion.a
                href="#quote"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-br from-brand-soft to-brand px-4 py-2 text-xs font-semibold text-brand-foreground transition-transform"
                variants={buttonHover}
                whileHover="whileHover"
                whileTap="whileTap"
                transition={{ duration: 0.2 }}
              >
                Request Quote
                <motion.div
                  className="inline-block"
                  variants={arrowHover}
                  whileHover="whileHover"
                  transition={{ duration: 0.2 }}
                >
                  <ArrowRight className="size-3.5" />
                </motion.div>
              </motion.a>
            </div>
          </div>
        ) : (
          <div className="mt-auto flex items-center gap-2 border-t border-border/60 pt-4 text-sm font-medium text-brand">
            <BadgeCheck className="size-4" />
            Custom finishes and premium print support
          </div>
        )}
      </div>
    </motion.article>
  )
}

function TagGroup({
  label,
  items,
  muted = false,
}: {
  label: string
  items: string[]
  muted?: boolean
}) {
  return (
    <div>
      <p className="mb-2 text-xs font-semibold text-foreground/80">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <span
            key={item}
            className={cn(
              'rounded-full px-2.5 py-1 text-[11px] font-medium',
              muted
                ? 'bg-secondary text-secondary-foreground'
                : 'border border-brand/25 bg-brand/5 text-brand',
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
