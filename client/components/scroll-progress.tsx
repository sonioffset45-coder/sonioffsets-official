'use client'

import { motion, useScroll } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand via-brand-soft to-gold origin-left will-change-transform z-50"
      style={{ scaleX: scrollYProgress }}
      initial={{ scaleX: 0 }}
    />
  )
}
