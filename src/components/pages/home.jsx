import { Hero } from '../home/hero'
import { HomeShowcase } from '../home/showcase'
import { FeeCalculator } from '../home/fee-calculator'
import { Faq } from '../home/faq'
import { SourcingSteps } from '../home/sourcing-steps'
import { RequestForm } from '../home/request-form'

export default function HomePage() {
  return (
    <>
      <Hero />
      <RequestForm />
      <SourcingSteps compact />
      <HomeShowcase />
      <FeeCalculator />
      <Faq />
    </>
  )
}