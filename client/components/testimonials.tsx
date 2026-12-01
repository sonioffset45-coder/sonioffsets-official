'use client'

import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

import { SectionHeading } from '@/components/section-heading'
import { scrollReveal, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations'

const testimonials = [
  {
    quote:
      'The packaging quality exceeded expectations and helped elevate our product presentation.',
    name: 'Aarav Mehta',
    role: 'Brand Manager, Luxe Foods',
  },
  {
    quote:
      'Their responsiveness, finish quality, and on-time delivery made the entire campaign seamless.',
    name: 'Nisha Verma',
    role: 'Operations Lead, Medisense',
  },
  {
    quote:
      'From concept to bulk production, Soni Offsets delivered with remarkable consistency.',
    name: 'Farhan Qureshi',
    role: 'Founder, Northstar Retail',
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          className="relative overflow-hidden rounded-[32px] border border-border/60 bg-gradient-to-br from-card via-card to-accent/40 p-8 shadow-[0_40px_90px_-50px_oklch(0.4_0.12_18_/_0.5)] sm:p-14"
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          <div className="pointer-events-none absolute -left-10 -top-10 size-52 rounded-full bg-brand/10 blur-3xl" />

          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by businesses that value enduring quality."
          />

          <motion.div
            className="relative mt-12 grid gap-6 md:grid-cols-3"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
          >
            {testimonials.map((t) => (
              <motion.figure
                key={t.name}
                className="flex flex-col rounded-2xl border border-border/60 bg-background/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand/30 hover:shadow-lg"
                variants={staggerItem}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-border/60 pt-4">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="mt-0.5 text-sm text-brand">{t.role}</p>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
