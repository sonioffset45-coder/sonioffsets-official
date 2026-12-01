'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/section-heading'
import { scrollReveal, staggerContainer, staggerItem, viewportConfig } from '@/lib/animations'

const steps = [
  {
    no: '01',
    title: 'Design consultation and packaging brief',
    text: 'We align on your product, brand, and goals to shape the right structural and print direction.',
  },
  {
    no: '02',
    title: 'Material selection and structural planning',
    text: 'Boards, finishes, and dielines are chosen for durability, presentation, and cost efficiency.',
  },
  {
    no: '03',
    title: 'Precision printing, cutting, and finishing',
    text: 'Offset printing with foiling, lamination, and spot UV executed on modern machinery.',
  },
  {
    no: '04',
    title: 'Quality inspection and dispatch',
    text: 'Every production stage is overseen for quality, consistency, and timely execution.',
  },
]

export function Process() {
  return (
    <section id="process" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          <SectionHeading
            eyebrow="Manufacturing Process"
            title="A disciplined process from concept to dispatch."
            description="A transparent, quality-controlled workflow that keeps every order precise, consistent, and on schedule."
          />
        </motion.div>

        <motion.ol
          className="space-y-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {steps.map((step) => (
            <motion.li
              key={step.no}
              className="group flex gap-5 rounded-2xl border border-border/60 bg-card p-5 transition-all duration-300 hover:border-brand/30 hover:shadow-[0_20px_40px_-25px_oklch(0.5_0.15_18_/_0.4)] sm:p-6"
              variants={staggerItem}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-soft to-brand font-serif text-sm font-semibold text-brand-foreground shadow-md">
                {step.no}
              </span>
              <div>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  )
}
