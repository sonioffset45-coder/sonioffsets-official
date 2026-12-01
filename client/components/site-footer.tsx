import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import Link from 'next/link'

const quickLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/#process' },
  { label: 'Gallery', href: '/#products' },
  { label: 'Contact', href: '#quote' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/50">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.24em] text-brand uppercase">
              Soni Offsets & Co.
            </p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground text-balance">
              Premium packaging crafted with precision.
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A trusted B2B packaging and offset printing manufacturer based in
              Varanasi, India, committed to modern production, premium finishes,
              and dependable service.
            </p>
          </div>

          <div>
            <p className="font-serif text-lg font-semibold text-foreground">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-serif text-lg font-semibold text-foreground">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="tel:8318479757"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-brand"
                >
                  <Phone className="size-4 text-brand" />
                  8318479757
                </a>
              </li>
              <li>
                <a
                  href="mailto:soni.offsets45@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-brand"
                >
                  <Mail className="size-4 text-brand" />
                  soni.offsets45@gmail.com
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="size-4 text-brand" />
                Varanasi, Uttar Pradesh, India
              </li>
            </ul>
            <a
              href="#quote"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:opacity-80"
            >
              Start a project <ArrowRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Soni Offsets &amp; Co. All rights
          reserved.
        </div>
      </div>
    </footer>
  )
}
