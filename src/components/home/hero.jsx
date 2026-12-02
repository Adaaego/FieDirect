import { Link } from 'react-router-dom'

import {
  ArrowDown,
  CheckCircle2,
  Clock3,
  Home,
} from 'lucide-react'

const delay = (ms) => ({
  '--delay': `${ms}ms`,
})

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[540px] items-center overflow-hidden bg-ink md:min-h-[580px] lg:min-h-[640px]">

      <div className="page-wrap grid w-full gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">

        {/* Hero content */}

        <div className="flex max-w-3xl flex-col gap-5 text-ink-foreground">
          <p
            className="eyebrow animate-rise text-signal"
            style={delay(0)}
          >
            Spintex apartment sourcing
          </p>

          <h1
            className="animate-rise text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            style={delay(80)}
          >
            Tell us what you need in Spintex.
            <br />
            <span className="text-[#A9D8B6]">
              We&apos;ll find it.
            </span>
          </h1>

          <p
            className="animate-rise max-w-xl text-base leading-relaxed text-ink-foreground/75 sm:text-lg"
            style={delay(160)}
          >
            A local team searches, visits and verifies suitable
            homes, then shares a private shortlist before you travel.
          </p>

          <p
            className="animate-rise text-sm font-semibold text-ink-foreground"
            style={delay(220)}
          >
            Every place we recommend, we&apos;ve visited.
          </p>

          {/* Request a place */}

          <Link
            to="/#request"
            className="animate-rise mt-3 inline-flex h-14 w-fit items-center justify-center gap-3 rounded-lg bg-primary px-8 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring"
            style={delay(280)}
          >
            Request a place

            <ArrowDown
              className="size-5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Sourcing service highlights */}

        <SourcingCard />
      </div>
    </section>
  )
}

function SourcingCard() {
  return (
    <aside
      className="animate-rise w-full max-w-md rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 p-6 text-ink-foreground sm:p-8 lg:justify-self-center"
      style={delay(360)}
      aria-label="Spintex sourcing timeline"
    >
      <p className="eyebrow text-[#A9D8B6]">
        One active search at a time
      </p>

      <div className="mt-6 flex flex-col divide-y divide-ink-foreground/10">

        {/* Sourcing timeline */}

        <div className="flex items-center gap-4 pb-6">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#A9D8B6]/10">
            <Clock3
              className="size-6 text-[#A9D8B6]"
              aria-hidden="true"
            />
          </div>

          <div>
            <p className="text-base font-semibold sm:text-lg">
              Up to 14 working days
            </p>

            <p className="mt-1 text-sm text-ink-foreground/60">
              Progress every 2 working days
            </p>
          </div>
        </div>

        {/* Verified properties */}

        <div className="flex items-center gap-4 py-6">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#A9D8B6]/10">
            <Home
              className="size-6 text-[#A9D8B6]"
              aria-hidden="true"
            />
          </div>

          <div>
            <p className="text-base font-semibold sm:text-lg">
              2–3 verified options
            </p>

            <p className="mt-1 text-sm text-ink-foreground/60">
              At least 2 suitable homes targeted
            </p>
          </div>
        </div>

        {/* Service coverage */}

        <div className="flex items-center gap-4 pt-6">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#A9D8B6]/10">
            <CheckCircle2
              className="size-6 text-[#A9D8B6]"
              aria-hidden="true"
            />
          </div>

          <div>
            <p className="text-base font-semibold sm:text-lg">
              Spintex pilot
            </p>

            <p className="mt-1 text-sm text-ink-foreground/60">
              Spintex Road and Baatsona
            </p>
          </div>
        </div>

      </div>
    </aside>
  )
}