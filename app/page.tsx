import { Careers } from '@/components/site/careers'
import { Clients } from '@/components/site/clients'
import { ContactCta } from '@/components/site/contact-cta'
import { FloatingCall } from '@/components/site/floating-call'
import { Hero } from '@/components/site/hero'
import { News } from '@/components/site/news'
import { Services } from '@/components/site/services'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { WhyUs } from '@/components/site/why-us'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Clients />
        <Services />
        <WhyUs />
        <Careers />
        <News />
        <ContactCta />
      </main>
      <SiteFooter />
      <FloatingCall />
    </>
  )
}
