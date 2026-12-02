import { useEffect, useId, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react'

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
  const reduceMotion = useReducedMotion()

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

  // Section entrance animations

  const entrance = {
    initial: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 20,
    },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.15,
    },
  }

  return (
    <section
      id="maths"
      aria-labelledby="fee-calculator-heading"
      className="page-wrap scroll-mt-20 py-8 sm:py-10"
    >
      <div className="border-t pt-7">

        {/* Section heading */}

        <motion.div
          {...entrance}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
          }}
          className="mb-7 flex max-w-3xl flex-col gap-2"
        >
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
        </motion.div>

        {/* Calculator layout */}

        <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">

          {/* Calculator controls */}

          <motion.div
            {...entrance}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.1,
            }}
            className="flex min-w-0 flex-col gap-6 rounded-2xl border bg-card p-5 sm:p-7"
          >
            <div>
              <h3 className="text-xl font-bold">
                Your rental budget
              </h3>

              <p className="mt-1 text-sm text-muted-foreground">
                Adjust your monthly rent and advance period
                to estimate your total rental cost.
              </p>
            </div>

            {/* Monthly rent slider */}

            <div className="flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <label
                  htmlFor={rentId}
                  className="text-sm font-semibold"
                >
                  Expected monthly rent
                </label>

                <output
                  htmlFor={rentId}
                  className="font-display text-2xl font-bold tabular sm:text-3xl"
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
                className="h-2 w-full cursor-pointer appearance-none rounded-full accent-primary focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-sm [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary"
                style={{
                  background: `linear-gradient(
                    to right,
                    var(--primary) 0%,
                    var(--primary) ${
                      ((monthlyRent - 500) / 11500) * 100
                    }%,
                    var(--border) ${
                      ((monthlyRent - 500) / 11500) * 100
                    }%,
                    var(--border) 100%
                  )`,
                }}
              />

              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{ghs(500)}</span>
                <span>{ghs(12000)}</span>
              </div>
            </div>

            {/* Rent advance selection */}

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-3 text-sm font-semibold">
                Possible rent advance
              </legend>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {RENT_ADVANCE_OPTIONS.map((months) => (
                  <label
                    key={months}
                    className="relative isolate flex h-12 cursor-pointer items-center justify-center rounded-lg border px-2 text-sm font-semibold transition-colors duration-200 hover:border-primary has-[:checked]:border-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
                  >
                    <input
                      type="radio"
                      name={`${rentId}-advance`}
                      value={months}
                      checked={advanceMonths === months}
                      onChange={() => setAdvanceMonths(months)}
                      className="sr-only"
                    />

                    {advanceMonths === months && (
                      <motion.span
                        layoutId={`${rentId}-selected-advance`}
                        className="absolute inset-0 -z-10 rounded-lg bg-primary"
                        transition={{
                          duration: reduceMotion ? 0 : 0.25,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    )}

                    {durationLabel(months)}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Estimated savings */}

            <div className="mt-auto rounded-xl border border-primary/10 bg-secondary p-5">
              <p className="text-sm font-semibold">
                Estimated savings with FieDirect
              </p>

              <p className="mt-2 font-display text-4xl font-bold text-primary tabular">
                <AnimatedAmount value={estimatedDifference} />
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Estimate assumes an agent charges{' '}
                {Math.round(AGENT_COMMISSION_ESTIMATE * 100)}%
                and {ghs(AGENT_VIEWING_ESTIMATE)} for each of{' '}
                {AGENT_VIEWINGS} viewings. Actual agent fees vary.
              </p>
            </div>

            {/* Request a place */}

            <Link
              to="/#request"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring"
            >
              Request a place

              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* Cost comparison */}

          <motion.div
            {...entrance}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              delay: reduceMotion ? 0 : 0.2,
            }}
            className="flex min-w-0 flex-col gap-5 rounded-2xl bg-secondary p-5 sm:p-7"
          >
            <div>
              <p className="text-sm font-semibold">
                Estimated total cost with FieDirect
              </p>

              <p className="mt-2 font-display text-4xl font-bold tabular">
                <AnimatedAmount value={fieDirectTotalCost} />
              </p>

              <p className="mt-1 text-sm text-muted-foreground">
                Rent advance and all FieDirect service fees.
              </p>
            </div>

            {/* Cost breakdown */}

            <dl className="flex flex-col rounded-xl bg-card px-4 text-sm sm:px-5">
              <Row
                label={`Rent advance · ${durationLabel(advanceMonths)}`}
                value={rentAdvance}
              />

              <Row
                label="Request submission"
                value={0}
              />

              <Row
                label="Sourcing fee · after acceptance"
                value={SOURCING_FEE}
              />

              <Row
                label={`Success commission · ${commissionRate}%`}
                value={successCommission}
              />

              <Row
                label="Agreed shortlist viewing fees"
                value={0}
              />

              <Row
                label="Total FieDirect fees"
                value={fieDirectTotalFees}
                strong
              />
            </dl>

            {/* Traditional agent comparison */}

            <div className="rounded-xl border bg-card p-4 sm:p-5">
              <p className="text-sm font-medium text-muted-foreground">
                Estimated total with traditional agent
              </p>

              <p className="mt-1 font-display text-2xl font-bold tabular">
                <AnimatedAmount value={typicalAgentTotalCost} />
              </p>
            </div>

            {/* Additional cost disclaimer */}

            <p className="mt-auto text-xs leading-relaxed text-muted-foreground">
              Excludes security deposits, utilities and other
              property-specific charges.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Animated monetary values

function AnimatedAmount({ value }) {
  const reduceMotion = useReducedMotion()

  const amount = useMotionValue(value)

  const animatedAmount = useSpring(amount, {
    stiffness: 160,
    damping: 28,
    mass: 0.6,
  })

  const formattedAmount = useTransform(
    animatedAmount,
    (latest) => ghs(Math.round(latest)),
  )

  useEffect(() => {
    amount.set(value)
  }, [amount, value])

  if (reduceMotion) {
    return <span>{ghs(value)}</span>
  }

  return (
    <span>
      <span className="sr-only">
        {ghs(value)}
      </span>

      <motion.span aria-hidden="true">
        {formattedAmount}
      </motion.span>
    </span>
  )
}

// Reusable cost breakdown row

function Row({
  label,
  value,
  strong = false,
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-dashed py-3.5 last:border-0">
      <dt
        className={
          strong ? 'font-semibold' : 'font-medium'
        }
      >
        {label}
      </dt>

      <dd
        className={`shrink-0 font-semibold tabular ${
          strong ? 'text-primary' : ''
        }`}
      >
        <AnimatedAmount value={value} />
      </dd>
    </div>
  )
}