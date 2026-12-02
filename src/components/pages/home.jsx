import { Hero } from '../home/hero'
import { HomeShowcase } from '../home/showcase'
import { FeeCalculator } from '../home/fee-calculator'
import { Faq } from '../home/faq'
import { SourcingSteps } from '../home/sourcing-steps'

export default function HomePage() {
  return (
    <>
      <Hero />
      <SourcingSteps compact />
      <HomeShowcase />
      <FeeCalculator />
      <Faq />
    </>
  )
}