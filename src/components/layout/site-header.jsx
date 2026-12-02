import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, MessageCircle, X } from 'lucide-react'

import { Logo } from '../shared/logo'
import { cn } from '../../lib/utils'

const whatsapp =
  'https://wa.me/233535702336?text=Hi%20FieDirect%2C%20I%27m%20looking%20for%20a%20place%20in%20Spintex.'

export function SiteHeader() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  const requestHref =
    pathname === '/' ? '#request' : '/#request'

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="page-wrap flex h-16 items-center justify-between gap-4">

        {/* Brand logo */}

        <Logo className="h-10" />

        {/* Navigation and header actions */}

        <div className="flex items-center gap-2 sm:gap-3 lg:gap-5">

          {/* Desktop navigation */}

          <nav
            aria-label="Main"
            className="hidden items-center lg:flex"
          >
            <Link
              to="/how-it-works"
              aria-current={
                pathname === '/how-it-works'
                  ? 'page'
                  : undefined
              }
              className={cn(
                'rounded-md px-3 py-2 text-[15px] font-medium text-foreground/80 transition-colors hover:text-primary',
                pathname === '/how-it-works' && 'text-primary',
              )}
            >
              How it works
            </Link>
          </nav>

          {/* WhatsApp contact */}

          <a
            href={whatsapp}
            className="hidden h-10 items-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium transition-colors hover:border-primary hover:text-primary lg:inline-flex"
          >
            <MessageCircle
              className="size-4"
              aria-hidden="true"
            />

            Talk to the team
          </a>

          {/* Primary call to action */}

          <a
            href={requestHref}
            onClick={() => setOpen(false)}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:px-5"
          >
            Request a place
          </a>

          {/* Mobile menu toggle */}

          <button
            type="button"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-md transition-colors hover:bg-muted lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((previous) => !previous)}
          >
            {open ? (
              <X
                className="size-5"
                aria-hidden="true"
              />
            ) : (
              <Menu
                className="size-5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="animate-in fade-in slide-in-from-top-2 border-t bg-card lg:hidden"
        >
          <ul className="page-wrap flex flex-col py-2">
            <li className="border-b">
              <Link
                to="/how-it-works"
                onClick={() => setOpen(false)}
                aria-current={
                  pathname === '/how-it-works'
                    ? 'page'
                    : undefined
                }
                className={cn(
                  'flex h-12 items-center text-base font-medium transition-colors hover:text-primary',
                  pathname === '/how-it-works' && 'text-primary',
                )}
              >
                How it works
              </Link>
            </li>

            <li>
              <a
                href={whatsapp}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center gap-2 text-base font-medium text-primary"
              >
                <MessageCircle
                  className="size-4"
                  aria-hidden="true"
                />

                Talk to the team on WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}