import { useId, useState } from 'react'
import { ArrowRight } from 'lucide-react'

import { durationLabel, ghs } from '../../lib/format'

import {
  RENT_ADVANCE_OPTIONS,
  SOURCING_FEE,
  SUCCESS_COMMISSION_RATE,
} from '../../lib/data/sourcing-config'

const AGENT_COMMISSION_ESTIMATE = 0.1
const AGENT_VIEWING_ESTIMATE = 200
const AGENT_VIEWINGS = 3

export function FeeCalculator() {
  const [monthlyRent, setMonthlyRent] = useState(2500)
  const [advanceMonths, setAdvanceMonths] = useState(6)

  const rentId = useId()

  // Rent advance

  const rentAdvance = monthlyRent * advanceMonths

  // FieDirect sourcing fees

  const commissionRate = Math.round(
    SUCCESS_COMMISSION_RATE * 100
  )

  const successCommission =
    rentAdvance * SUCCESS_COMMISSION_RATE

  const fieDirectTotalFees =
    SOURCING_FEE + successCommission

  const fieDirectTotalCost =
    rentAdvance + fieDirectTotalFees

  // Traditional agent fee estimates

  const typicalAgentCommission =
    rentAdvance * AGENT_COMMISSION_ESTIMATE

  const typicalAgentViewings =
    AGENT_VIEWINGS * AGENT_VIEWING_ESTIMATE

  const typicalAgentTotalFees =
    typicalAgentCommission + typicalAgentViewings

  const typicalAgentTotalCost =
    rentAdvance + typicalAgentTotalFees

  // Estimated savings

  const estimatedDifference =
    typicalAgentTotalCost - fieDirectTotalCost

  return (
    <section
      id="maths"
      aria-labelledby="fee-calculator-heading"
      className="page-wrap scroll-mt-20 py-8 sm:py-10"
    >
      <div className="grid gap-5 border-t pt-7 lg:grid-cols-2 lg:gap-8">

        {/* Calculator controls */}

        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <p className="eyebrow">
              No surprise maths
            </p>

            <h2
              id="fee-calculator-heading"
              className="text-3xl font-bold text-balance sm:text-4xl"
            >
              Do the maths before the agent does.
            </h2>

            <p className="leading-relaxed text-muted-foreground">
              A request is free. Pay {ghs(SOURCING_FEE)} only
              after we accept your request and you accept the
              sourcing terms. The {commissionRate}% success
              commission is due only if you secure a home.
            </p>
          </div>

          {/* Monthly rent slider */}

          <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-3">
              <label
                htmlFor={rentId}
                className="text-sm font-semibold"
              >
                Expected monthly rent
              </label>

              <output
                htmlFor={rentId}
                className="font-display text-2xl font-bold tabular"
              >
                {ghs(monthlyRent)}
              </output>
            </div>

            <input
              id={rentId}
              type="range"
              min={500}
              max={12000}
              step={100}
              value={monthlyRent}
              aria-valuetext={ghs(monthlyRent)}
              onChange={(event) =>
                setMonthlyRent(Number(event.target.value))
              }
              className="h-2 w-full cursor-pointer accent-primary"
            />

            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{ghs(500)}</span>
              <span>{ghs(12000)}</span>
            </div>
          </div>

          {/* Rent advance selection */}

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-sm font-semibold">
              Possible rent advance
            </legend>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {RENT_ADVANCE_OPTIONS.map((months) => (
                <label
                  key={months}
                  className="flex h-11 cursor-pointer items-center justify-center rounded-lg border bg-card px-2 text-sm font-semibold has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
                >
                  <input
                    type="radio"
                    name={`${rentId}-advance`}
                    value={months}
                    checked={advanceMonths === months}
                    onChange={() => setAdvanceMonths(months)}
                    className="sr-only"
                  />

                  {durationLabel(months)}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Cost comparison */}

        <div className="flex flex-col gap-4 rounded-xl bg-secondary p-5 sm:p-6">
          <div>
            <p className="text-sm font-semibold">
              Estimated total cost with FieDirect
            </p>

            <p className="mt-1 font-display text-3xl font-bold tabular">
              {ghs(fieDirectTotalCost)}
            </p>

            <p className="text-sm text-muted-foreground">
              Rent advance and all FieDirect service fees.
            </p>
          </div>

          {/* Cost breakdown */}

          <dl className="flex flex-col gap-3 rounded-lg bg-card p-4 text-sm">
            <Row
              label={`Rent advance · ${durationLabel(advanceMonths)}`}
              value={ghs(rentAdvance)}
            />

            <Row
              label="Request submission"
              value={ghs(0)}
            />

            <Row
              label="Sourcing fee · after acceptance"
              value={ghs(SOURCING_FEE)}
            />

            <Row
              label={`Success commission · ${commissionRate}%`}
              value={ghs(successCommission)}
            />

            <Row
              label="Agreed shortlist viewing fees"
              value={ghs(0)}
            />

            <Row
              label="Total FieDirect fees"
              value={ghs(fieDirectTotalFees)}
              strong
            />

            <Row
              label="Estimated total with traditional agent"
              value={ghs(typicalAgentTotalCost)}
              muted
            />
          </dl>

          {/* Estimated savings */}

          <div
            className="mt-auto rounded-lg bg-card p-4"
            aria-live="polite"
          >
            <p className="text-xs font-semibold">
              Estimated savings with FieDirect
            </p>

            <p className="mt-1 font-display text-3xl font-bold text-primary tabular">
              {ghs(estimatedDifference)}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Estimate assumes an agent charges{' '}
              {Math.round(AGENT_COMMISSION_ESTIMATE * 100)}%
              and {ghs(AGENT_VIEWING_ESTIMATE)} for each of{' '}
              {AGENT_VIEWINGS} viewings. Actual agent fees vary.
            </p>
          </div>

          {/* Additional cost disclaimer */}

          <p className="text-xs leading-relaxed text-muted-foreground">
            Excludes security deposits, utilities and other
            property-specific charges.
          </p>

          {/* Request a place */}

          <a
            href="#request"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Request a place

            <ArrowRight
              className="size-4"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  )
}

// Reusable cost breakdown row

function Row({
  label,
  value,
  muted = false,
  strong = false,
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-dashed pb-3 last:border-0 last:pb-0">
      <dt
        className={
          muted ? 'text-muted-foreground' : 'font-medium'
        }
      >
        {label}
      </dt>

      <dd
        className={`shrink-0 font-semibold tabular ${
          muted ? 'text-muted-foreground' : ''
        } ${
          strong ? 'text-primary' : ''
        }`}
      >
        {value}
      </dd>
    </div>
  )
}