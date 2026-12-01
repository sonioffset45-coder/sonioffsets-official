'use client'

import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'
import { navbarEntrance, dropdownMenu, buttonHover, arrowHover } from '@/lib/animations'

const packagingLinks = {
  explore: [
    'Corrugated Boxes',
    'Duplex Boxes',
    'Mono Cartons',
    'Sweet Boxes',
    'Garment Boxes',
  ],
  types: [
    'Rigid Boxes',
    'Saree Packaging',
    'Gift Boxes',
    'Labels & Stickers',
    'Custom Packaging',
  ],
  more: [
    'Custom Packaging Design',
    'Offset Printing',
    'UV & Emboss Finishing',
    'Premium Lamination',
    'Packaging Consultation',
  ],
}

const industries = [
  'D2C / E-commerce',
  'Gifting & Luxury',
  'Jewelry',
  'Saree Boutiques',
  'Cosmetics',
  'Food (Non-perishable)',
  'Footwear',
  'Kids',
  'Menswear',
  "Women's Wear",
  'Healthcare',
  'Stationery',
]

export function SiteHeader() {
  const [open, setOpen] = useState<'products' | 'industries' | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function openMenu(menu: 'products' | 'industries') {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpen(menu)
  }
  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(null), 140)
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.header
        onMouseLeave={scheduleClose}
        className={cn(
          'pointer-events-auto relative w-full max-w-6xl rounded-[26px] border transition-all duration-300',
          scrolled || open
            ? 'border-border/70 bg-background/80 shadow-[0_20px_60px_-25px_oklch(0.52_0.19_15_/_0.45)] backdrop-blur-xl'
            : 'border-border/40 bg-background/55 shadow-[0_10px_40px_-30px_oklch(0.4_0.1_20_/_0.5)] backdrop-blur-md',
        )}
        variants={navbarEntrance}
        initial="initial"
        animate="animate"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            <NavTrigger
              label="Products"
              active={open === 'products'}
              onEnter={() => openMenu('products')}
            />
            <NavTrigger
              label="Industries"
              active={open === 'industries'}
              onEnter={() => openMenu('industries')}
            />
          </nav>

          <div className="flex items-center gap-2">
            <label className="group hidden items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3.5 py-2 text-sm text-muted-foreground transition-colors focus-within:border-brand/50 hover:border-brand/40 xl:flex">
              <Search className="size-4 opacity-70" />
              <input
                type="text"
                placeholder="Search packaging"
                className="w-40 bg-transparent text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              />
            </label>

            <ThemeToggle />

            <motion.a
              href="#quote"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-brand-soft to-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-[0_10px_30px_-10px_oklch(0.52_0.19_15_/_0.7)] transition-all hover:shadow-[0_14px_36px_-10px_oklch(0.52_0.19_15_/_0.85)] sm:inline-flex"
              variants={buttonHover}
              whileHover="whileHover"
              whileTap="whileTap"
              transition={{ duration: 0.2 }}
            >
              <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-full" />
              Request Quote
              <motion.div
                className="inline-block"
                variants={arrowHover}
                whileHover="whileHover"
                transition={{ duration: 0.2 }}
              >
                <ArrowRight className="size-4" />
              </motion.div>
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 text-foreground/80 lg:hidden"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {/* Mega menus */}
        <MegaWrap show={open === 'products'} onEnter={() => openMenu('products')} onLeave={scheduleClose}>
          <ProductsMenu />
        </MegaWrap>
        <MegaWrap show={open === 'industries'} onEnter={() => openMenu('industries')} onLeave={scheduleClose}>
          <IndustriesMenu />
        </MegaWrap>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-border/60 px-5 py-5 lg:hidden">
            <MobileSection title="Products" items={[...packagingLinks.explore, ...packagingLinks.types]} />
            <MobileSection title="Industries" items={industries} />
            <a
              href="#quote"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-brand-soft to-brand px-5 py-3 text-sm font-semibold text-brand-foreground"
            >
              Request Quote <ArrowRight className="size-4" />
            </a>
          </div>
        )}
      </motion.header>
    </div>
  )
}

function NavTrigger({
  label,
  active,
  onEnter,
}: {
  label: string
  active: boolean
  onEnter: () => void
}) {
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors',
        active
          ? 'bg-accent text-brand'
          : 'text-foreground/75 hover:bg-accent/60 hover:text-foreground',
      )}
    >
      {label}
      <ChevronDown
        className={cn('size-3.5 transition-transform duration-300', active && 'rotate-180')}
      />
    </button>
  )
}

function MegaWrap({
  show,
  children,
  onEnter,
  onLeave,
}: {
  show: boolean
  children: React.ReactNode
  onEnter: () => void
  onLeave: () => void
}) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="absolute inset-x-2 top-[calc(100%+8px)] origin-top"
    >
      <AnimatePresence mode="wait">
        {show && (
          <motion.div
            variants={dropdownMenu}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="overflow-hidden rounded-[24px] border border-border/70 bg-popover shadow-[0_40px_90px_-40px_oklch(0.4_0.12_18_/_0.55)] backdrop-blur-2xl"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ProductsMenu() {
  return (
    <div className="grid gap-0 lg:grid-cols-[1fr_320px]">
      <div className="p-7">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-brand uppercase">
              Products
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse packaging categories built for every brand and order size.
            </p>
          </div>
          <a
            href="#products"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-brand"
          >
            View all products
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-3">
          <MenuColumn title="Explore Packaging" items={packagingLinks.explore} />
          <MenuColumn title="Packaging Types" items={packagingLinks.types} />
          <MenuColumn title="More from Soni Offsets" items={packagingLinks.more} />
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-4">
          <span className="text-sm text-muted-foreground">Need custom packaging?</span>
          <a
            href="#quote"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:opacity-80"
          >
            Talk to our packaging team
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>

      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-accent/70 to-brand/10 p-7 lg:flex">
        <div className="pointer-events-none absolute -right-8 -top-8 size-40 rounded-full bg-brand/15 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-background/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-brand uppercase">
            <Sparkles className="size-3.5" /> Featured
          </span>
          <h4 className="mt-4 font-serif text-2xl leading-tight font-semibold text-foreground">
            Luxury rigid boxes with foil & emboss
          </h4>
          <p className="mt-2 text-sm text-muted-foreground">
            Soft-touch lamination, precise die-cuts, and finishes that make
            unboxing feel premium.
          </p>
        </div>
        <a
          href="#quote"
          className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
        >
          Start a sample <ArrowUpRight className="size-4" />
        </a>
      </div>
    </div>
  )
}

function IndustriesMenu() {
  return (
    <div className="grid gap-0 lg:grid-cols-[1fr_300px]">
      <div className="p-7">
        <p className="text-[11px] font-semibold tracking-[0.2em] text-brand uppercase">
          Industries
        </p>
        <p className="mt-1 mb-5 text-sm text-muted-foreground">
          Find a cleaner starting mix for your business type.
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {industries.map((name) => (
            <a
              key={name}
              href="#industries"
              className="group flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2.5 transition-colors hover:border-border/70 hover:bg-accent/50"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-brand/15 font-serif text-sm font-semibold text-brand">
                {name.charAt(0)}
              </span>
              <span className="truncate text-sm font-medium text-foreground/85 group-hover:text-foreground">
                {name}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="relative hidden flex-col justify-between bg-gradient-to-br from-brand to-brand-soft p-7 text-brand-foreground lg:flex">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide uppercase">
            <Sparkles className="size-3.5" /> Premium
          </span>
          <h4 className="mt-4 font-serif text-2xl leading-tight font-semibold">
            End-to-end packaging design
          </h4>
          <p className="mt-2 text-sm text-brand-foreground/85">
            From concept to dispatch — premium packaging tailored for modern
            brands.
          </p>
        </div>
        <a
          href="#quote"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-sm font-semibold text-brand transition-transform hover:-translate-y-0.5"
        >
          Request Quote <ArrowRight className="size-4" />
        </a>
      </div>
    </div>
  )
}

function MenuColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="mb-3 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
        {title}
      </p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item}>
            <a
              href="#products"
              className="group flex items-center justify-between rounded-lg py-1.5 text-sm text-foreground/80 transition-colors hover:text-brand"
            >
              {item}
              <ArrowRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MobileSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mb-5">
      <p className="mb-2 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <a
            key={item}
            href="#"
            className="rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-sm text-foreground/80"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  )
}
