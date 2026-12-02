import { Link } from 'react-router-dom'

import { Logo } from '../shared/logo'

const whatsapp =
  'https://wa.me/233535702336?text=Hi%20FieDirect%2C%20I%27m%20looking%20for%20a%20place%20in%20Spintex.'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="page-wrap grid gap-8 py-10 md:grid-cols-[1.5fr_1fr_1fr]">

        {/* Brand and description */}

        <div className="flex max-w-sm flex-col gap-4">
          <Logo inverted className="h-12" />

          <p className="text-sm leading-relaxed text-ink-foreground/70">
            A personalised apartment sourcing service for Spintex.
            Tell us what you need and we'll find it. We visit,
            verify and share the details before you travel.
          </p>
        </div>

        {/* Navigation */}

        <nav
          aria-label="Get started"
          className="flex flex-col gap-3 text-sm"
        >
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-signal">
            Get started
          </h2>

          <Link
            to="/#request"
            className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
          >
            Request a place
          </Link>

          <Link
            to="/how-it-works"
            className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
          >
            How it works
          </Link>

          <Link
            to="/#fees"
            className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
          >
            Sourcing fees and terms
          </Link>

          <Link
            to="/#faq"
            className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
          >
            Frequently asked questions
          </Link>
        </nav>

        {/* Contact information */}

        <div className="flex flex-col gap-3 text-sm">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-signal">
            Talk to us
          </h2>

          <a
            href={whatsapp}
            className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
          >
            WhatsApp the team
          </a>

          <a
            href="mailto:hello@fiedirect.com"
            className="text-ink-foreground/80 transition-colors hover:text-ink-foreground"
          >
            hello@fiedirect.com
          </a>

          <p className="text-ink-foreground/60">
            Mon–Sat, 8am–7pm GMT
          </p>
        </div>
      </div>

      {/* Copyright */}

      <div className="border-t border-ink-foreground/10">
        <p className="page-wrap py-5 text-xs text-ink-foreground/50">
          © {new Date().getFullYear()} FieDirect, Accra.
          Fie means home.
        </p>
      </div>
    </footer>
  )
}