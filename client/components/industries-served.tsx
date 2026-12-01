'use client'

import {
  Cookie,
  Gem,
  Pill,
  ShoppingBag,
  Shirt,
  Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { scrollReveal, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations'

const industries = [
  { name: 'Food & Beverage', icon: Cookie },
  { name: 'Pharmaceuticals', icon: Pill },
  { name: 'Cosmetics', icon: Sparkles },
  { name: 'Electronics', icon: Gem },
  { name: 'Fashion & Garments', icon: Shirt },
  { name: 'Retail & E-commerce', icon: ShoppingBag },
]

export function IndustriesServed() {
  return (
    <section id="industries" className="scroll-mt-28 py-10">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-r from-accent/60 via-card to-accent/40 p-8 sm:p-10"
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-brand/10 blur-3xl" />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xs">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-brand uppercase">
                Industries We Serve
              </span>
              <p className="mt-2 text-sm text-muted-foreground">
                Packaging expertise trusted across a wide range of business
                categories.
              </p>
            </div>
            <motion.div
              className="flex flex-wrap gap-2.5"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
            >
              {industries.map((industry) => (
                <motion.span
                  key={industry.name}
                  className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/80 px-4 py-2 text-sm font-medium text-foreground/85 shadow-sm transition-colors hover:border-brand/40 hover:text-brand"
                  variants={staggerItem}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <industry.icon className="size-4 text-brand" />
                  {industry.name}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
