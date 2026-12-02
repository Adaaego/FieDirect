import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, CheckCircle2, Clock3, MessageCircle, ShieldCheck, X } from 'lucide-react'
import {
  ACCOMMODATION_TYPES,
  AMENITY_OPTIONS,
  getMinimumMonthlyBudget,
  RENT_ADVANCE_OPTIONS,
  SHORTLIST_MIN,
  SHORTLIST_TARGET,
  SOURCING_FEE,
  SOURCING_WORKING_DAYS,
  SUPPORTED_SPINTEX_AREAS,
  UPDATE_EVERY_WORKING_DAYS,
} from '../../lib/data/sourcing-config'
import { durationLabel, ghs } from '../../lib/format'

const initialForm = {
  name: '',
  whatsapp: '',
  area: SUPPORTED_SPINTEX_AREAS[0].value,
  accommodationType: ACCOMMODATION_TYPES[0].value,
  budgetMin: String(getMinimumMonthlyBudget(SUPPORTED_SPINTEX_AREAS[0].value, ACCOMMODATION_TYPES[0].value)),
  budgetMax: '',
  moveInDate: '',
  advanceMonths: '6',
  occupants: '1',
  occupation: '',
  email: '',
  requirements: '',
}

export function RequestForm() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  // Animate both card states in normal document flow
  const cardVariants = {
    collapsed: {
      height: 0,
      opacity: 0,
      transition: {
        height: { duration: reduceMotion ? 0 : 0.5, ease: [0.4, 0, 0.2, 1] },
        opacity: { duration: reduceMotion ? 0 : 0.2 },
      },
    },
    expanded: {
      height: 'auto',
      opacity: 1,
      transition: {
        height: { duration: reduceMotion ? 0 : 0.6, ease: [0.4, 0, 0.2, 1] },
        opacity: { duration: reduceMotion ? 0 : 0.35 },
      },
    },
  }
  const [form, setForm] = useState(initialForm)
  const [amenities, setAmenities] = useState([])
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const minimum = getMinimumMonthlyBudget(form.area, form.accommodationType)

  // Open the form when a request link is selected

  useEffect(() => {
    if (location.hash === '#request') setIsOpen(true)
  }, [location.hash, location.key])

  function openForm() {
    setSubmitted(false)
    setErrors({})
    setIsOpen(true)
  }

  function closeForm() {
    setIsOpen(false)
    setSubmitted(false)
    setErrors({})
    if (location.hash === '#request') {
      navigate(
        { pathname: location.pathname, search: location.search, hash: '' },
        { replace: true, state: location.state },
      )
    }
  }

  function updateField(event) {
    const { name, value } = event.currentTarget
    setForm((current) => {
      const next = { ...current, [name]: value }
      if (name === 'area' || name === 'accommodationType') {
        const nextMinimum = getMinimumMonthlyBudget(next.area, next.accommodationType)
        next.budgetMin = String(nextMinimum)
        if (Number(next.budgetMax) < nextMinimum) next.budgetMax = ''
      }
      return next
    })
    setErrors((current) => ({
      ...current,
      [name]: undefined,
      ...(name === 'area' || name === 'accommodationType' ? { budgetMin: undefined, budgetMax: undefined } : {}),
    }))
  }

  function toggleAmenity(amenity) {
    setAmenities((current) =>
      current.includes(amenity) ? current.filter((item) => item !== amenity) : [...current, amenity],
    )
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    const phone = form.whatsapp.replace(/[\s-]/g, '')
    const low = Number(form.budgetMin)
    const high = Number(form.budgetMax)

    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name so the sourcing team knows who to contact.'
    if (!/^(?:\+?233|0)[235]\d{8}$/.test(phone))
      nextErrors.whatsapp = 'Enter a Ghana WhatsApp number, e.g. 024 123 4567.'
    if (!Number.isFinite(low) || low < minimum) {
      nextErrors.budgetMin = `The minimum for this home type is ${ghs(minimum)} per month. Choose a smaller type or raise your range.`
    }
    if (!Number.isFinite(high) || high < low)
      nextErrors.budgetMax = `Your maximum must be at least ${ghs(minimum)} for this type. Choose a smaller home type if that does not fit.`
    if (!form.moveInDate) nextErrors.moveInDate = 'Choose when you would like to move.'

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    setSubmitted(true)
    setForm(initialForm)
    setAmenities([])
  }

  return (
    <section id="request" className="page-wrap scroll-mt-20 py-5 sm:py-7">
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            key="expanded-request"
            variants={cardVariants}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            className="overflow-hidden"
          >
            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.65fr)] lg:gap-8">
              <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b pb-4">
                  <div className="flex flex-col gap-2">
                    <p className="eyebrow">Spintex pilot · request-led, not a listing directory</p>
                    <h2 className="text-2xl font-bold sm:text-3xl">Tell us what you need.</h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Share the essentials. We&apos;ll confirm your needs before sourcing begins.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeForm}
                    aria-label="Close request form"
                    className="grid size-9 shrink-0 place-items-center rounded-full border hover:bg-muted"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                {submitted ? (
                  <div className="flex min-h-64 flex-col items-start justify-center gap-3" role="status">
                    <CheckCircle2 className="size-9 text-primary" aria-hidden="true" />
                    <p className="eyebrow">Request preview ready</p>
                    <h3 className="text-2xl font-bold">Your search starts with a conversation.</h3>
                    <p className="max-w-2xl leading-relaxed text-muted-foreground">
                      This preview has not sent or stored your details. In the live service, the team would qualify your
                      request and confirm the scope before asking you to accept terms or pay the GH₵{SOURCING_FEE} sourcing
                      fee.
                    </p>
                    <button
                      type="button"
                      onClick={openForm}
                      className="mt-2 inline-flex h-10 items-center gap-2 rounded-lg border px-4 text-sm font-semibold hover:border-primary hover:text-primary"
                    >
                      Start another request <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field
                        label="Your name"
                        name="name"
                        value={form.name}
                        onChange={updateField}
                        error={errors.name}
                        autoComplete="name"
                        required
                      />
                      <Field
                        label="WhatsApp number"
                        name="whatsapp"
                        value={form.whatsapp}
                        onChange={updateField}
                        error={errors.whatsapp}
                        type="tel"
                        inputMode="tel"
                        placeholder="024 123 4567"
                        autoComplete="tel"
                        required
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <SelectField
                        label="Part of Spintex"
                        name="area"
                        value={form.area}
                        onChange={updateField}
                        options={SUPPORTED_SPINTEX_AREAS}
                      />
                      <SelectField
                        label="Type of place"
                        name="accommodationType"
                        value={form.accommodationType}
                        onChange={updateField}
                        options={ACCOMMODATION_TYPES}
                      />
                    </div>

                    <fieldset className="flex flex-col gap-2">
                      <legend className="text-sm font-semibold">Monthly budget range</legend>
                      <p className="text-xs text-muted-foreground">
                        Minimum for this type in the selected area: {ghs(minimum)} / month.
                      </p>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Field
                          label="From (GH₵)"
                          name="budgetMin"
                          value={form.budgetMin}
                          onChange={updateField}
                          error={errors.budgetMin}
                          type="number"
                          min={minimum}
                          step="100"
                          inputMode="numeric"
                          required
                        />
                        <Field
                          label="Up to (GH₵)"
                          name="budgetMax"
                          value={form.budgetMax}
                          onChange={updateField}
                          error={errors.budgetMax}
                          type="number"
                          min={minimum}
                          step="100"
                          inputMode="numeric"
                          placeholder="Your maximum"
                          required
                        />
                      </div>
                      <p className="text-[11px] leading-relaxed text-muted-foreground">
                        Pilot minimums are indicative and must be checked against live Spintex inventory before launch; the
                        3-bedroom threshold is a placeholder.
                      </p>
                    </fieldset>

                    <Field
                      label="When would you like to move?"
                      name="moveInDate"
                      value={form.moveInDate}
                      onChange={updateField}
                      error={errors.moveInDate}
                      type="date"
                      required
                    />

                    <details className="group rounded-lg border bg-secondary/40 px-4 py-3">
                      <summary className="cursor-pointer text-sm font-semibold">
                        Help us find the right fit (optional)
                      </summary>
                      <div className="mt-4 flex flex-col gap-4">
                        <div className="grid gap-4 sm:grid-cols-3">
                          <SelectField
                            label="Rent advance you can pay"
                            name="advanceMonths"
                            value={form.advanceMonths}
                            onChange={updateField}
                            options={RENT_ADVANCE_OPTIONS.map((months) => ({
                              value: String(months),
                              label: durationLabel(months),
                            }))}
                          />
                          <Field
                            label="Number of occupants"
                            name="occupants"
                            value={form.occupants}
                            onChange={updateField}
                            type="number"
                            min="1"
                            step="1"
                          />
                          <Field
                            label="Work / occupation"
                            name="occupation"
                            value={form.occupation}
                            onChange={updateField}
                            placeholder="Optional"
                          />
                        </div>
                        <fieldset className="flex flex-col gap-2">
                          <legend className="text-sm font-semibold">Amenities that matter</legend>
                          <div className="flex flex-wrap gap-2">
                            {AMENITY_OPTIONS.map((amenity) => (
                              <label
                                key={amenity}
                                className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border bg-card px-3 text-xs has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                              >
                                <input
                                  type="checkbox"
                                  checked={amenities.includes(amenity)}
                                  onChange={() => toggleAmenity(amenity)}
                                  className="accent-primary"
                                />
                                {amenity}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                        <Field
                          label="Anything else we should know?"
                          name="requirements"
                          value={form.requirements}
                          onChange={updateField}
                          as="textarea"
                          rows="3"
                          placeholder="Optional preferences or requirements"
                        />
                        <Field
                          label="Email address"
                          name="email"
                          value={form.email}
                          onChange={updateField}
                          type="email"
                          autoComplete="email"
                          placeholder="Optional"
                        />
                      </div>
                    </details>

                    <div className="rounded-lg bg-secondary/70 p-3 text-sm leading-relaxed">
                      <p className="font-semibold">Requesting is free. We accept one active sourcing brief at a time.</p>
                      <p className="mt-1 text-muted-foreground">
                        If the team is at capacity, we&apos;ll offer a place on the waitlist. No sourcing fee is due until
                        we accept your request and you accept the sourcing terms.
                      </p>
                    </div>
                    {Object.values(errors).some(Boolean) && (
                      <p className="sr-only" role="alert">
                        Please correct the highlighted fields.
                      </p>
                    )}
                    <button
                      type="submit"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Request a place <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Prototype only: this form does not transmit or store personal information. Connect your own backend to
                      receive real requests.
                    </p>
                  </form>
                )}
              </div>

              <aside className="flex flex-col gap-4">
                <div className="rounded-2xl bg-ink p-5 text-ink-foreground sm:p-6">
                  <p className="eyebrow text-signal">Your sourcing timeline</p>
                  <h3 className="mt-2 text-xl font-bold">Clear updates, start to finish.</h3>
                  <ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-foreground/80">
                    <li className="flex gap-3">
                      <Clock3 className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                      Up to {SOURCING_WORKING_DAYS} working days of sourcing after terms are accepted and the fee is paid.
                    </li>
                    <li className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                      At least {SHORTLIST_MIN}, targeting {SHORTLIST_TARGET}, personally verified options.
                    </li>
                    <li className="flex gap-3">
                      <MessageCircle className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                      Progress updates every {UPDATE_EVERY_WORKING_DAYS} working days.
                    </li>
                  </ul>
                </div>
                <div className="rounded-2xl border bg-card p-5 sm:p-6">
                  <p className="eyebrow">Simple, transparent pricing</p>
                  <p className="mt-3 font-display text-3xl font-bold text-primary">GH₵{SOURCING_FEE}</p>
                  <p className="text-sm font-semibold">One-time sourcing fee</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Charged only after we accept your request and you accept the sourcing terms. It covers the agreed search
                    and coordination.
                  </p>
                  <div className="mt-4 border-t pt-4">
                    <p className="font-display text-2xl font-bold text-primary">7%</p>
                    <p className="text-sm font-semibold">Success commission</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Only payable if you secure an apartment through FieDirect.
                    </p>
                  </div>
                  <p className="mt-4 flex items-start gap-2 border-t pt-4 text-xs leading-relaxed text-muted-foreground">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" /> No fee to submit a
                    request. No extra viewing fees for the agreed shortlist.
                  </p>
                </div>
              </aside>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="compact-request"
            variants={cardVariants}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            className="overflow-hidden"
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.65fr)] lg:gap-8">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-5 sm:flex-row sm:items-center sm:p-6">
                <div>
                  <p className="eyebrow">Start with a request</p>
                  <h2 className="mt-1 text-2xl font-bold">Tell us what you need.</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    No charge to ask. We confirm the requirements and terms before sourcing begins.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openForm}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Request a place <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
              <aside className="flex flex-col justify-center gap-2 rounded-2xl bg-ink p-5 text-ink-foreground sm:p-6">
                <p className="eyebrow text-signal">What happens next</p>
                <p className="font-semibold">Up to 14 working days · 2–3 verified options</p>
                <p className="text-sm leading-relaxed text-ink-foreground/70">
                  A GH₵150 sourcing fee is only due after we accept your request and you accept the written terms.
                </p>
              </aside>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function Field({ label, name, value, onChange, error, as = 'input', ...props }) {
  const Control = as
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <Control
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`min-h-11 rounded-lg border bg-background px-3 py-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring ${error ? 'border-destructive' : ''}`}
        {...props}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  )
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="h-11 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
