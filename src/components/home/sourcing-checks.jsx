import {
    CookingPot,
    Droplets,
    Globe2,
    MapPin,
    ShieldCheck,
    Wifi,
  } from 'lucide-react'
  import { Reveal } from '../shared/reveal'
  
  const checks = [
    {
      icon: MapPin,
      title: 'The way to the gate',
      body: 'Road condition, distance from the main road and the real neighbourhood.',
    },
    {
      icon: CookingPot,
      title: 'Kitchen and toilet',
      body: 'Private or shared, including how many other people share the facilities.',
    },
    {
      icon: Wifi,
      title: 'Internet that works for you',
      body: 'Whether fibre is available and which networks gave a usable signal.',
    },
    {
      icon: Droplets,
      title: 'Water and electricity',
      body: 'Supply, backup arrangements, meters and any monthly service costs.',
    },
    {
      icon: Globe2,
      title: 'Landlord requirements',
      body: 'Occupancy rules, foreigner acceptance and requirements confirmed before a viewing.',
    },
    {
      icon: ShieldCheck,
      title: 'The full cost before you go',
      body: 'Rent advance, security deposit, utilities and the exact move-in amount.',
    },
  ]
  
  export function SourcingChecks() {
    return (
      <section
        aria-labelledby="sourcing-checks-heading"
        className="bg-secondary/60"
      >
        <div className="page-wrap py-8 sm:py-10">
          <div className="grid gap-6 border-t pt-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-10">
  
            {/* Section heading */}
  
            <div>
              <p className="eyebrow">
                Know before you go
              </p>
  
              <h2
                id="sourcing-checks-heading"
                className="mt-1 max-w-xl text-2xl font-bold text-balance sm:text-3xl"
              >
                Every place we recommend, we&apos;ve visited.
              </h2>
  
              <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">
                The details other agents leave out belong in your
                private shortlist before you travel.
              </p>
            </div>
  
            {/* Property verification checks */}
  
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {checks.map(({ icon: Icon, title, body }, index) => (
                <Reveal
                  as="li"
                  key={title}
                  delay={index * 60}
                  className="flex flex-col gap-2 border-t pt-3"
                >
                  <Icon
                    className="size-5 text-primary"
                    aria-hidden="true"
                  />
  
                  <h3 className="text-sm font-semibold">
                    {title}
                  </h3>
  
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    )
  }