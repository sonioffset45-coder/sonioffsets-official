'use client'

import { Quote } from 'lucide-react'
import { motion } from 'framer-motion'

import { SectionHeading } from '@/components/section-heading'
import { scrollReveal, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations'

const highlights = [
  { value: '2000', label: 'Established' },
  { value: 'B2B', label: 'Manufacturing focus' },
  { value: 'Pan-India', label: 'Delivery network' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
          >
            <SectionHeading
              eyebrow="About Soni Offsets"
              title={
                <>
                  A premium manufacturing partner for{' '}
                  <span className="text-brand">visionary brands.</span>
                </>
              }
            />
          </motion.div>

          <motion.div
            className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card to-accent/40 p-8 shadow-[0_30px_70px_-40px_oklch(0.4_0.12_18_/_0.4)] sm:p-10"
            variants={scrollReveal}
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-brand/10 blur-3xl" />
            <Quote className="size-9 text-brand/30" aria-hidden="true" />
            <p className="mt-4 text-lg leading-relaxed text-foreground/90">
              The exciting journey of Soni Offsets commenced in the year 2000
              by the young and dynamic team with a single-color offset printing
              machine. The journey increased experience, excellence, and
              expertise leading to a better product with every milestone.
              <br />
              <br />
              We have been introducing modern contemporary technology because
              we want to deliver printing solutions to our clients that bring
              success, wealth, and happiness to our clients.
              <br />
              <br />
              We have lived by the tradition of changing with the times,
              delivering excellent results, and delighting our clients.
            </p>

            <motion.dl
              className="mt-8 grid grid-cols-3 gap-4 border-t border-border/60 pt-6"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
            >
              {highlights.map((h) => (
                <motion.div key={h.label} variants={staggerItem}>
                  <dt className="font-serif text-xl font-semibold text-brand">
                    {h.value}
                  </dt>
                  <dd className="mt-1 text-xs text-muted-foreground">
                    {h.label}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
