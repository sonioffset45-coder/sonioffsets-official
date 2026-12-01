'use client'

import { Gem, ShieldCheck, Truck } from 'lucide-react'
import { motion } from 'framer-motion'
import { scrollReveal, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations'

const reasons = [
  {
    icon: Gem,
    title: 'Premium manufacturing',
    text: 'Modern machinery and high-precision processes for every packaging run.',
  },
  {
    icon: ShieldCheck,
    title: 'Tailored solutions',
    text: 'Custom packaging engineered around your product, branding, and market goals.',
  },
  {
    icon: Truck,
    title: 'Reliable delivery',
    text: 'Structured production planning ensures fast, consistent, and dependable output.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          className="relative overflow-hidden rounded-[32px] bg-[oklch(0.17_0.03_20)] p-8 shadow-[0_50px_100px_-50px_oklch(0.4_0.15_18_/_0.7)] sm:p-14"
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          {/* ambient */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 top-0 size-72 rounded-full bg-brand/25 blur-[110px]" />
            <div className="absolute -right-10 bottom-0 size-72 rounded-full bg-gold/15 blur-[110px]" />
            <div className="absolute inset-0 bg-[radial-gradient(oklch(1_0_0_/_0.04)_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-brand-soft uppercase">
              <span className="h-px w-6 bg-brand-soft/60" />
              Why Choose Us
            </span>
            <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-[1.05] font-semibold tracking-tight text-white text-balance sm:text-4xl lg:text-[2.75rem]">
              Precision, reliability, and design-led manufacturing.
            </h2>

            <motion.div
              className="mt-10 grid gap-5 sm:grid-cols-3"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
            >
              {reasons.map((r) => (
                <motion.div
                  key={r.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand/40 hover:bg-white/[0.07]"
                  variants={staggerItem}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-soft to-brand text-brand-foreground shadow-lg">
                    <r.icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
                    {r.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
