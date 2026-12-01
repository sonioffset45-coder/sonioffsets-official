'use client'

import { Plus } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'
import { scrollReveal, faqChevronVariants, viewportConfig } from '@/lib/animations'

const faqs = [
  {
    q: 'Can you handle custom packaging orders for small and large batch sizes?',
    a: 'Yes. We support everything from focused short runs to high-volume bulk production, with pricing and lead times tailored to your order size.',
  },
  {
    q: 'Do you provide design support for packaging concepts?',
    a: 'Absolutely. Our team helps with structural dielines, print-ready artwork, and finish recommendations to bring your concept to life.',
  },
  {
    q: 'What finishing options are available?',
    a: 'We offer gloss and matte lamination, spot UV, foiling, embossing, die-cut windows, pearl coating, and more premium finishes.',
  },
  {
    q: 'How quickly can I receive a quotation?',
    a: 'Once we understand your specifications, most quotations are shared within one to two business days.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          <SectionHeading
            eyebrow="FAQ"
            title="Answers for businesses planning their next packaging order."
            description="Still have a question? Our team is happy to walk you through options, timelines, and pricing."
          />
        </motion.div>

        <motion.div
          className="space-y-3"
          variants={scrollReveal}
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
        >
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className={cn(
                  'overflow-hidden rounded-2xl border bg-card transition-colors',
                  isOpen ? 'border-brand/30' : 'border-border/60',
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-medium text-foreground">{item.q}</span>
                  <motion.span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                      isOpen
                        ? 'rotate-45 border-brand bg-brand text-brand-foreground'
                        : 'border-border text-muted-foreground',
                    )}
                    variants={faqChevronVariants}
                    animate={isOpen ? 'animate' : 'initial'}
                    transition={{ duration: 0.25 }}
                  >
                    <Plus className="size-4" />
                  </motion.span>
                </button>
                <AnimatePresence mode="wait">
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
