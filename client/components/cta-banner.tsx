'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { ctaReveal, buttonHover, arrowHover, viewportConfig } from '@/lib/animations'

export function CtaBanner() {
  return (
    <section id="quote" className="scroll-mt-28 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-brand via-brand-soft to-gold px-6 py-16 text-center shadow-[0_50px_100px_-45px_oklch(0.5_0.18_18_/_0.7)] sm:px-12 sm:py-20"
          variants={ctaReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-10 top-0 size-64 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute -right-10 bottom-0 size-64 rounded-full bg-black/10 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(oklch(1_0_0_/_0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-serif text-3xl leading-tight font-semibold text-white text-balance sm:text-4xl lg:text-5xl">
              Ready to elevate your packaging?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Let&apos;s discuss your custom box, label, and offset printing
              needs with a team that understands premium manufacturing.
            </p>
            <motion.a
              href="mailto:soni.offsets45@gmail.com"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background shadow-xl"
              variants={buttonHover}
              whileHover="whileHover"
              whileTap="whileTap"
              transition={{ duration: 0.2 }}
            >
              Request a Quote
              <motion.div
                className="inline-block"
                variants={arrowHover}
                whileHover="whileHover"
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="size-4" />
              </motion.div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
