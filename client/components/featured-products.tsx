'use client'

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { ProductCard } from '@/components/product-card'
import { SectionHeading } from '@/components/section-heading'
import { featuredProducts } from '@/lib/products'
import { scrollReveal, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations'

export function FeaturedProducts() {
  return (
    <section id="products" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <motion.div
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
          >
            <SectionHeading
              eyebrow="Featured Products"
              title="Packaging that blends protection with premium appeal."
            />
          </motion.div>
          <motion.div
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
            >
              View all products
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          transition={{ delayChildren: 0.1, staggerChildren: 0.08 }}
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.slug} variants={staggerItem}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
