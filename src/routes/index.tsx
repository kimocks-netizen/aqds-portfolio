import { createRoute } from '@tanstack/react-router'
import { Route as rootRoute } from './__root'
import { Hero } from '@/components/sections/Hero'
import { CompanyIntro } from '@/components/sections/CompanyIntro'
import { ServicesOverview } from '@/components/sections/ServicesOverview'
import { Capabilities } from '@/components/sections/Capabilities'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { Industries } from '@/components/sections/Industries'
import { Approach } from '@/components/sections/Approach'
import { WhyUs } from '@/components/sections/WhyUs'
import { ContactCTA } from '@/components/sections/ContactCTA'

export const Route = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Index,
})

function Index() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <ServicesOverview />
      <Capabilities />
      <SelectedWork />
      <Industries />
      <Approach />
      <WhyUs />
      <ContactCTA />
    </>
  )
}
