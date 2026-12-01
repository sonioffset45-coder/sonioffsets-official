import { About } from '@/components/about'
import { CtaBanner } from '@/components/cta-banner'
import { Faq } from '@/components/faq'
import { FeaturedProducts } from '@/components/featured-products'
import { Hero } from '@/components/hero'
import { IndustriesServed } from '@/components/industries-served'
import { Process } from '@/components/process'
import { ScrollProgress } from '@/components/scroll-progress'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Testimonials } from '@/components/testimonials'
import { WhyChooseUs } from '@/components/why-choose-us'

export default function Page() {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-accent/40 via-background to-background">
      <ScrollProgress />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <FeaturedProducts />
        <IndustriesServed />
        <Process />
        <Testimonials />
        <Faq />
        <CtaBanner />
      </main>
      <SiteFooter />
    </div>
  )
}
