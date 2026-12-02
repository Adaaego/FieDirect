import { Plus } from 'lucide-react'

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

// Frequently asked questions

const faqs = [
  {
    q: 'Do I have to pay before you start searching?',
    a: `Submitting a request is completely free. We review your requirements and confirm whether we can help. You only pay the GH₵${SOURCING_FEE} sourcing fee after we accept your request and you agree to the sourcing terms.`,
  },
  {
    q: `What does the GH₵${SOURCING_FEE} sourcing fee cover?`,
    a: `A personalised apartment search, physical property verification, genuine photos and videos, rental-cost breakdowns and arranged viewings. We target ${SHORTLIST_TARGET} suitable homes, with at least ${SHORTLIST_MIN} shortlisted. There are no extra viewing fees for your agreed shortlist.`,
  },
  {
    q: `When do I pay the ${commissionRate}% success commission?`,
    a: 'Only when you successfully secure a home through FieDirect. The commission is calculated on your agreed total rent advance. No successful transaction, no commission.',
  },
  {
    q: 'What if I don’t find a home I like?',
    a: 'If you reject suitable shortlisted homes or withdraw after the search begins, the sourcing fee is retained. If we fail to complete the agreed work, the sourcing fee is refunded. If no suitable home is found despite completing the search, the agreed sourcing terms apply. No success commission is due.',
  },
  {
    q: 'How long will my search take?',
    a: `Up to ${SOURCING_WORKING_DAYS} working days from payment of the sourcing fee, with progress updates every ${UPDATE_EVERY_WORKING_DAYS} working days.`,
  },
  {
    q: 'Which areas do you currently cover?',
    a: 'We currently source apartments along Spintex Road and in Baatsona. We plan to expand to more areas as we grow.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="page-wrap scroll-mt-20 py-8 md:py-10"
    >
      <div className="grid gap-6 border-t pt-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">

        {/* Section heading */}

        <div className="flex flex-col gap-2">
          <p className="eyebrow">
            Questions
          </p>

          <h2
            id="faq-heading"
            className="text-3xl font-bold text-balance sm:text-4xl"
          >
            Before you request a place.
          </h2>

          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Clear answers and transparent terms before
            any sourcing work begins.
          </p>
        </div>

        {/* Frequently asked questions */}

        <div className="flex flex-col">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className="faq-item group border-b first:border-t"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 text-base font-semibold transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-ring sm:text-lg [&::-webkit-details-marker]:hidden">
                {q}

                <Plus
                  className="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>

              <div className="faq-answer">
                <div className="faq-answer-inner">
                  <p className="max-w-2xl pb-4 leading-relaxed text-muted-foreground">
                    {a}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}