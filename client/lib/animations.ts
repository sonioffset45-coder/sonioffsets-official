import { Variants } from 'framer-motion'

/**
 * Premium animation variants for the Soni Offsets website
 * Follow the luxury, smooth, elegant aesthetic
 */

// ============================================
// FADE & OPACITY VARIANTS
// ============================================

export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const fadeUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 20 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

export const fadeDown: Variants = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.98 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

// ============================================
// PAGE LOAD ENTRANCE VARIANTS
// ============================================

export const navbarEntrance: Variants = {
  initial: { opacity: 0, y: -12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' },
}

export const heroBadgeEntrance: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' },
}

export const heroHeadingEntrance: Variants = {
  initial: { opacity: 0, y: 25 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, ease: 'easeOut', delay: 0.1 },
}

export const heroParagraphEntrance: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: 'easeOut', delay: 0.18 },
}

export const heroButtonEntrance: Variants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: 'easeOut', delay: 0.25 },
}

export const heroImageEntrance: Variants = {
  initial: { opacity: 0, scale: 0.97, y: 15 },
  animate: { opacity: 1, scale: 1, y: 0 },
  transition: { duration: 0.8, ease: 'easeOut' },
}

// ============================================
// SCROLL REVEAL VARIANTS
// ============================================

export const scrollReveal: Variants = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

export const scrollRevealStaggerContainer: Variants = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { staggerChildren: 0.08, delayChildren: 0.12 },
}

export const scrollRevealStaggerChild: Variants = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

// ============================================
// HOVER VARIANTS
// ============================================

export const cardHover: Variants = {
  initial: { y: 0 },
  whileHover: { y: -4 },
  transition: { duration: 0.2, ease: 'easeOut' },
}

export const cardHoverDark: Variants = {
  initial: { y: 0 },
  whileHover: { y: -3 },
  transition: { duration: 0.2, ease: 'easeOut' },
}

export const imageHover: Variants = {
  initial: { scale: 1 },
  whileHover: { scale: 1.025 },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const buttonHover: Variants = {
  initial: { y: 0 },
  whileHover: { y: -1 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.2, ease: 'easeOut' },
}

export const arrowHover: Variants = {
  initial: { x: 0 },
  whileHover: { x: 3 },
  transition: { duration: 0.2, ease: 'easeOut' },
}

// ============================================
// DROPDOWN VARIANTS
// ============================================

export const dropdownMenu: Variants = {
  initial: { opacity: 0, y: -5 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -5 },
  transition: { duration: 0.2, ease: 'easeOut' },
}

// ============================================
// FAQ VARIANTS
// ============================================

export const faqContentVariants: Variants = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: 'auto' },
  exit: { opacity: 0, height: 0 },
  transition: { duration: 0.25, ease: 'easeOut' },
}

export const faqChevronVariants: Variants = {
  initial: { rotate: 0 },
  animate: { rotate: 180 },
  transition: { duration: 0.25, ease: 'easeOut' },
}

// ============================================
// STAGGER CONTAINER VARIANTS
// ============================================

export const staggerContainer: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { staggerChildren: 0.08, delayChildren: 0.1 },
}

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

// ============================================
// CTA VARIANTS
// ============================================

export const ctaReveal: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.55, ease: 'easeOut' },
}

// ============================================
// VIEWPORT CONFIG
// ============================================

export const viewportConfig = {
  once: true,
  amount: 0.15 as const,
  margin: '0px 0px -100px 0px' as const,
}

// ============================================
// COMMON EASING CURVES
// ============================================

export const easeOutCubic = [0.22, 1, 0.36, 1]
export const easeOutQuad = [0.25, 0.46, 0.45, 0.94]
export const easeInOutQuad = [0.455, 0.03, 0.515, 0.955]
