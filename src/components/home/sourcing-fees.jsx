import {
    BadgeCheck,
    Check,
    CircleDollarSign,
    ClipboardCheck,
    Clock3,
    RotateCcw,
  } from 'lucide-react'
  
  import { Reveal } from '../shared/reveal'
  
  import {
    SOURCING_FEE,
    SUCCESS_COMMISSION_RATE,
    SOURCING_WORKING_DAYS,
    UPDATE_EVERY_WORKING_DAYS,
    SHORTLIST_MIN,
    SHORTLIST_TARGET,
  } from '../../lib/data/sourcing-config'
  
  const commissionRate = Math.round(
    SUCCESS_COMMISSION_RATE * 100
  )
  
  // Services included in the sourcing fee
  
  const included = [
    'Personalised apartment search in supported Spintex areas',
    'Physical verification, genuine photos and videos',
    'Landlord requirements and full rental-cost breakdown',
    `A target of ${SHORTLIST_TARGET} suitable homes, with at least ${SHORTLIST_MIN} shortlisted`,
    'Viewing arrangements for the agreed shortlist — no extra viewing fees',
    `Progress updates every ${UPDATE_EVERY_WORKING_DAYS} working days and help securing the home`,
  ]
  
  // Payment and refund policies
  
  const policies = [
    {
      icon: ClipboardCheck,
      title: 'Request or rejection',
      body: 'Submitting a request is free. If FieDirect rejects the request, there is no charge.',
    },
    {
      icon: CircleDollarSign,
      title: 'You accept the terms',
      body: `The GH₵${SOURCING_FEE} sourcing fee is charged only after we accept your request and you accept the sourcing terms. Sourcing starts after payment.`,
    },
    {
      icon: BadgeCheck,
      title: 'You secure a home',
      body: `The sourcing fee is retained and a ${commissionRate}% success commission on the total rent advance is due only when you secure an apartment through FieDirect.`,
    },
    {
      icon: RotateCcw,
      title: 'Search outcome',
      body: 'If you withdraw after sourcing starts or reject suitable shortlisted homes, the sourcing fee is retained and no commission is due. If FieDirect fails to do the agreed work, the sourcing fee is refunded. If no suitable home is found, the agreed terms and documented sourcing effort apply.',
    },
  ]
  
  export function SourcingFees() {
    return (
      <section
        id="fees"
        aria-labelledby="sourcing-fees-heading"
        className="page-wrap scroll-mt-20 py-8 sm:py-10"
      >
        <div className="grid gap-6 border-t pt-7 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
  
          {/* Section heading and pricing */}
  
          <div className="flex flex-col gap-3">
            <p className="eyebrow">
              Simple, transparent pricing
            </p>
  
            <h2
              id="sourcing-fees-heading"
              className="text-2xl font-bold text-balance sm:text-3xl"
            >
              Pay for the search. Commission only when you secure.
            </h2>
  
            <p className="leading-relaxed text-muted-foreground">
              No payment to submit a request. We first qualify
              your needs and confirm the sourcing terms with you.
            </p>
  
            {/* Pricing cards */}
  
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-secondary p-4">
                <p className="font-display text-3xl font-bold text-primary">
                  GH₵{SOURCING_FEE}
                </p>
  
                <p className="mt-1 text-sm font-semibold">
                  Sourcing fee
                </p>
  
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  After acceptance, before the search starts.
                </p>
              </div>
  
              <div className="rounded-xl bg-secondary p-4">
                <p className="font-display text-3xl font-bold text-primary">
                  {commissionRate}%
                </p>
  
                <p className="mt-1 text-sm font-semibold">
                  Success commission
                </p>
  
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Of the total rent advance, only when you
                  secure a home.
                </p>
              </div>
            </div>
          </div>
  
          {/* Sourcing inclusions and payment policies */}
  
          <div className="flex flex-col gap-5">
  
            {/* What the sourcing fee covers */}
  
            <div className="rounded-xl border bg-card p-5 sm:p-6">
              <h3 className="text-lg font-bold">
                What the sourcing fee covers
              </h3>
  
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Clock3
                  className="size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
  
                Up to {SOURCING_WORKING_DAYS} working days ·
                updates every {UPDATE_EVERY_WORKING_DAYS} working days
              </p>
  
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {included.map((item, index) => (
                  <Reveal
                    as="li"
                    key={item}
                    delay={index * 40}
                    className="flex items-start gap-2 text-sm leading-relaxed"
                  >
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
  
                    {item}
                  </Reveal>
                ))}
              </ul>
            </div>
  
            {/* Payment and refund policies */}
  
            <div className="rounded-xl border bg-card p-5 sm:p-6">
              <h3 className="text-lg font-bold">
                When is the GH₵{SOURCING_FEE} paid or refunded?
              </h3>
  
              <dl className="mt-3 grid gap-4 sm:grid-cols-2">
                {policies.map(({ icon: Icon, title, body }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 border-t pt-3"
                  >
                    <Icon
                      className="mt-0.5 size-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
  
                    <div>
                      <dt className="text-sm font-semibold">
                        {title}
                      </dt>
  
                      <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {body}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
  
              <p className="mt-4 border-t pt-3 text-xs leading-relaxed text-muted-foreground">
                The exact no-match outcome and sourcing scope
                are agreed in writing before the sourcing fee
                is paid.
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }