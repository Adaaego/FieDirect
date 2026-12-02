import { Link } from 'react-router-dom'

import {
  ArrowRight,
  Check,
  ClipboardCheck,
  KeyRound,
  MessageCircle,
  Search,
  ShieldCheck,
  WalletCards,
  FileText,
} from 'lucide-react'

import { ghs } from '../../lib/format'

import {
  SOURCING_FEE,
  SUCCESS_COMMISSION_RATE,
  SOURCING_WORKING_DAYS,
  UPDATE_EVERY_WORKING_DAYS,
  SHORTLIST_MIN,
  SHORTLIST_TARGET,
} from '../../lib/data/sourcing-config'

const sourcingFee = ghs(SOURCING_FEE)

const commissionRate = Math.round(
  SUCCESS_COMMISSION_RATE * 100
)

// Apartment sourcing process

const steps = [
  {
    icon: FileText,
    title: 'Tell us what you need',
    detail:
      'Submit a request with your preferred location, apartment type, budget, move-in date and any other requirements. Our team reviews your request and confirms whether we can help.',
    proof: [
      'Free request and initial consultation',
      'Search tailored to your requirements',
      'No payment until you accept the terms',
    ],
  },
  {
    icon: Search,
    title: 'We handle the search',
    detail:
      `Once your request is accepted and you agree to the sourcing terms, pay the ${sourcingFee} sourcing fee. Our team searches for suitable homes and physically verifies them.`,
    proof: [
      `Up to ${SOURCING_WORKING_DAYS} working days`,
      `Progress updates every ${UPDATE_EVERY_WORKING_DAYS} working days`,
      'Physical property verification',
    ],
  },
  {
    icon: ClipboardCheck,
    title: 'Review and visit your shortlist',
    detail:
      'Receive a shortlist of verified apartments with genuine photos, videos, landlord requirements and a full rental-cost breakdown. Choose the homes you would like to visit.',
    proof: [
      `Target of ${SHORTLIST_TARGET} suitable homes`,
      `At least ${SHORTLIST_MIN} shortlisted homes`,
      'No extra viewing fees for the agreed shortlist',
    ],
  },
  {
    icon: KeyRound,
    title: 'Secure your home',
    detail:
      'Once you find a home you are happy with, we help confirm the rental terms, coordinate with the landlord and support you through the process of securing it.',
    proof: [
      'Clear rental terms and costs',
      `${commissionRate}% commission on total rent advance`,
      'Commission only when you secure a home',
    ],
  },
]

// FieDirect service assurances

const assurances = [
  {
    icon: ShieldCheck,
    title: 'We verify before you visit',
    body:
      'Our team physically visits the homes we recommend, captures genuine photos and videos, and checks the practical details that matter to you.',
  },
  {
    icon: WalletCards,
    title: 'You know the full cost',
    body:
      `Rent advance, security deposits, utilities, the ${sourcingFee} sourcing fee and the ${commissionRate}% success commission are clearly explained. No hidden viewing charges for your agreed shortlist.`,
  },
  {
    icon: MessageCircle,
    title: 'You are not on your own',
    body:
      'From your initial request to securing your home, our team keeps you informed, answers your questions and handles the legwork.',
  },
]

export default function HowItWorksPage({
  whatsappNumber = '233535702336',
}) {
  const whatsapp = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        'Hi FieDirect, I have a question about apartment sourcing in Spintex.',
      )}`
    : null

  return (
    <div>

      {/* Page introduction */}

      <section className="bg-secondary">
        <div className="page-wrap py-10 sm:py-14">
          <p className="eyebrow">
            A better way to rent in Spintex
          </p>

          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
            You tell us what you need.
            We handle the search.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Finding a home shouldn't mean endless calls,
            wasted trips and unexpected fees. Tell us what
            you're looking for and let our team find, visit
            and verify suitable apartments for you.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <RequestPlaceLink>
              Request a place
            </RequestPlaceLink>

            <span className="inline-flex h-11 items-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium">
              <Check
                className="size-4 text-primary"
                aria-hidden="true"
              />

              Free to submit a request
            </span>
          </div>
        </div>
      </section>

      {/* Apartment sourcing process */}

      <section
        className="page-wrap py-9 sm:py-12"
        aria-labelledby="steps-heading"
      >
        <div className="flex flex-col gap-2 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">
              Four steps. One team.
            </p>

            <h2
              id="steps-heading"
              className="mt-1 text-2xl font-bold sm:text-3xl"
            >
              From your request to your new home.
            </h2>
          </div>

          <p className="text-sm text-muted-foreground">
            You set the requirements. We handle the legwork.
          </p>
        </div>

        <ol className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, detail, proof }, index) => (
            <li
              key={title}
              className="flex flex-col border-b py-6 sm:py-8 xl:border-b-0 xl:not-first:border-l xl:not-first:pl-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-full bg-secondary text-primary">
                  <Icon
                    className="size-5"
                    aria-hidden="true"
                  />
                </span>

                <span className="font-display text-sm font-semibold tracking-widest text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold sm:text-2xl">
                {title}
              </h3>

              <p className="mt-2 leading-relaxed text-muted-foreground">
                {detail}
              </p>

              <ul className="mt-4 flex flex-col gap-2 text-sm">
                {proof.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />

                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Pricing overview */}

      <section
        className="bg-secondary"
        aria-labelledby="pricing-heading"
      >
        <div className="page-wrap py-9 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.5fr] lg:items-center lg:gap-12">

            <div className="flex flex-col gap-3">
              <p className="eyebrow">
                Simple, transparent pricing
              </p>

              <h2
                id="pricing-heading"
                className="text-2xl font-bold text-balance sm:text-3xl"
              >
                Pay for the search.
                Commission only when you secure.
              </h2>

              <p className="text-sm leading-relaxed text-muted-foreground">
                Submitting a request is free. We confirm your
                requirements and agree on the sourcing terms
                before any payment is made.
              </p>

              <Link
                to="/#fees"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View sourcing fees and terms

                <ArrowRight
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Pricing cards */}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border bg-card p-5 sm:p-6">
                <p className="font-display text-4xl font-bold text-primary">
                  {sourcingFee}
                </p>

                <h3 className="mt-2 font-semibold">
                  One-time sourcing fee
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Paid after your request is accepted and you
                  agree to the sourcing terms, before our
                  team begins the search.
                </p>
              </div>

              <div className="rounded-xl border bg-card p-5 sm:p-6">
                <p className="font-display text-4xl font-bold text-primary">
                  {commissionRate}%
                </p>

                <h3 className="mt-2 font-semibold">
                  Success commission
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Calculated on your total agreed rent advance
                  and payable only when you successfully
                  secure a home through FieDirect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FieDirect service assurances */}

      <section
        className="bg-ink text-ink-foreground"
        aria-labelledby="promise-heading"
      >
        <div className="page-wrap py-9 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.5fr] lg:gap-12">
            <div className="flex flex-col gap-2">
              <p className="eyebrow text-signal">
                The FieDirect difference
              </p>

              <h2
                id="promise-heading"
                className="text-2xl font-bold text-balance sm:text-3xl"
              >
                The little details are the big details.
              </h2>
            </div>

            <ul className="grid gap-6 sm:grid-cols-3">
              {assurances.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  className="flex flex-col gap-2 border-t border-ink-foreground/15 pt-4"
                >
                  <Icon
                    className="size-6 text-signal"
                    aria-hidden="true"
                  />

                  <h3 className="font-semibold">
                    {title}
                  </h3>

                  <p className="text-sm leading-relaxed text-ink-foreground/70">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to action */}

      <section className="page-wrap py-8 sm:py-10">
        <div className="flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow">
              Ready when you are
            </p>

            <h2 className="mt-1 text-2xl font-bold">
              Let's find your place in Spintex.
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Currently sourcing apartments along Spintex
              Road and in Baatsona. Submit a free request
              or ask our team a question.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            <RequestPlaceLink>
              Request a place
            </RequestPlaceLink>

            {whatsapp && (
              <a
                href={whatsapp}
                className="inline-flex h-11 items-center gap-2 rounded-lg border bg-card px-5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <MessageCircle
                  className="size-4"
                  aria-hidden="true"
                />

                Talk to us
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

// Reusable request navigation link

function RequestPlaceLink({ children }) {
  return (
    <Link
      to="/#request"
      className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {children}

      <ArrowRight
        className="size-4"
        aria-hidden="true"
      />
    </Link>
  )
}