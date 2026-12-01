'use client'

import { ArrowRight, Boxes, Factory, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  heroBadgeEntrance,
  heroHeadingEntrance,
  heroParagraphEntrance,
  heroButtonEntrance,
  heroImageEntrance,
  staggerContainer,
  staggerItem,
} from '@/lib/animations'

const stats = [
  { value: '25+', label: 'Years of expertise' },
  { value: '10k+', label: 'Monthly orders' },
  { value: '98%', label: 'On-time delivery' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-40">
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 size-[420px] rounded-full bg-brand/15 blur-[120px]" />
        <div className="absolute right-0 top-40 size-[380px] rounded-full bg-gold/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(oklch(0.52_0.19_15_/_0.05)_1px,transparent_1px)] [background-size:22px_22px] opacity-60" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-background/60 px-4 py-1.5 text-sm font-medium text-brand backdrop-blur-sm"
            variants={heroBadgeEntrance}
            initial="initial"
            animate="animate"
          >
            <Sparkles className="size-4" />
            Premium B2B packaging manufacturer since 2000
          </motion.span>

          <motion.h1
            className="mt-6 font-serif text-5xl leading-[0.98] font-semibold tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl"
            variants={heroHeadingEntrance}
            initial="initial"
            animate="animate"
          >
            We make luxury packaging feel{' '}
            <span className="relative inline-block text-brand">
              irresistible
              <svg
                className="absolute -bottom-2 left-0 w-full text-brand/40"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C60 3 120 3 150 5c40 2 100 2 148-3"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            .
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            variants={heroParagraphEntrance}
            initial="initial"
            animate="animate"
          >
            Elegant boxes, premium labels, and refined print finishes crafted
            for brands that want packaging to feel as desirable as the product
            inside.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <motion.a
              href="#quote"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-brand-soft to-brand px-6 py-3.5 text-sm font-semibold text-brand-foreground shadow-[0_18px_40px_-15px_oklch(0.52_0.19_15_/_0.7)] transition-all hover:-translate-y-0.5"
              variants={staggerItem}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-full" />
              Request a Quote
              <motion.div
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                <ArrowRight className="size-4" />
              </motion.div>
            </motion.a>
            <motion.a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-brand/40 hover:text-brand"
              variants={staggerItem}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Explore Products
            </motion.a>
          </motion.div>

          <motion.dl
            className="mt-10 grid max-w-lg grid-cols-3 gap-3"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            transition={{ delayChildren: 0.3, staggerChildren: 0.08 }}
          >
            {stats.map((s) => (
              <motion.div
                key={s.label}
                className="rounded-2xl border border-border/60 bg-card/60 p-4 backdrop-blur-sm transition-colors hover:border-brand/30"
                variants={staggerItem}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <dt className="font-serif text-2xl font-semibold text-foreground">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>

        {/* Visual */}
        <motion.div
          className="relative"
          variants={heroImageEntrance}
          initial="initial"
          animate="animate"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-border/60 bg-card shadow-[0_50px_100px_-40px_oklch(0.4_0.12_18_/_0.55)]">
            <motion.div
              className="relative w-full h-full"
              whileHover={{ scale: 1.025 }}
              transition={{ duration: 0.4 }}
            >
              <Image
                src="/hero-packaging.png"
                alt="A curated arrangement of premium packaging boxes with foil and emboss finishes"
                width={720}
                height={720}
                priority
                className="aspect-[4/3] w-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          </div>

          <motion.div
            className="mt-4 grid grid-cols-2 gap-4"
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            transition={{ delayChildren: 0.5, staggerChildren: 0.08 }}
          >
            <motion.div variants={staggerItem}>
              <FeatureCard
                icon={<Factory className="size-5" />}
                title="Modern Machinery"
                text="High-speed production lines and accurate finishing systems."
              />
            </motion.div>
            <motion.div variants={staggerItem}>
              <FeatureCard
                icon={<Boxes className="size-5" />}
                title="Bulk Capacity"
                text="Reliable output for large-scale packaging orders and campaigns."
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode
  title: string
  text: string
}) {
  return (
    <motion.div
      className="rounded-2xl border border-border/60 bg-card/70 p-5 backdrop-blur-sm transition-all hover:border-brand/30 hover:shadow-lg"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-brand/15 text-brand">
        {icon}
      </span>
      <h3 className="mt-3 text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        {text}
      </p>
    </motion.div>
  )
}

