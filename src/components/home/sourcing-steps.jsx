import {
    Check,
    ClipboardList,
    KeyRound,
    Search,
    UserRoundCheck,
  } from 'lucide-react'
  
  import { Reveal } from '../shared/reveal'
  
  const steps = [
    {
      icon: ClipboardList,
      title: 'Tell us what you need',
      body: 'Share your preferred Spintex area, home type, budget and move-in date. We qualify the request with you before anything is charged.',
    },
    {
      icon: Search,
      title: 'We search and visit',
      body: 'Once you accept the sourcing terms and pay GH₵150, we search for up to 14 working days and target 2–3 homes we have physically verified.',
    },
    {
      icon: UserRoundCheck,
      title: 'You view with someone on your side',
      body: 'We arrange the agreed shortlist viewings, meet you at the gate, and give you one real person to call. No extra viewing fees for that shortlist.',
    },
    {
      icon: KeyRound,
      title: 'You agree and move in',
      body: 'See the full rent, deposit, utilities and landlord requirements before deciding. The 7% success commission is due only if you secure the home.',
    },
  ]
  
  export function SourcingSteps({ compact = false }) {
    return (
      <section
        aria-labelledby="sourcing-steps-heading"
        className="page-wrap py-8 sm:py-10"
      >
  
        {/* Section heading */}
  
        <div className="flex flex-col gap-2 border-t pt-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">
              Four clear steps
            </p>
  
            <h2
              id="sourcing-steps-heading"
              className="mt-1 text-2xl font-bold text-balance sm:text-3xl"
            >
              From request to keys—with someone on your side.
            </h2>
          </div>
  
          {compact && (
            <p className="text-sm text-muted-foreground">
              We do the searching, verification and coordination.
            </p>
          )}
        </div>
  
        {/* Sourcing process */}
  
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map(({ icon: Icon, title, body }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 70}
              className="flex h-full flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5"
            >
  
              {/* Step icon and number */}
  
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-full bg-secondary text-primary">
                  <Icon
                    className="size-5"
                    aria-hidden="true"
                  />
                </span>
  
                <span className="text-xs font-semibold tracking-widest text-muted-foreground">
                  0{index + 1}
                </span>
              </div>
  
              {/* Step description */}
  
              <h3 className="text-lg font-bold leading-snug">
                {title}
              </h3>
  
              <p className="text-sm leading-relaxed text-muted-foreground">
                {body}
              </p>
  
              {/* Search progress updates */}
  
              {index === 1 && (
                <p className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <Check
                    className="size-3.5"
                    aria-hidden="true"
                  />
  
                  Updates every 2 working days
                </p>
              )}
            </Reveal>
          ))}
        </ol>
      </section>
    )
  }