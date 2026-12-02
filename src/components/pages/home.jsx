import { Hero } from '../home/hero'
import { FeeCalculator } from '../home/fee-calculator'
import { Faq } from '../home/faq'
import { SourcingSteps } from '../home/sourcing-steps'
import { RequestForm } from '../home/request-form'
import { SourcingChecks } from '../home/sourcing-checks'


export default function HomePage() {
  return (
    <>
      <Hero />
      <RequestForm />
      <SourcingSteps compact />
      <SourcingChecks />
      <FeeCalculator />
      <Faq />
    </>
  )
}