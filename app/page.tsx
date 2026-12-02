import { SiteHeader } from '@/components/giftr/site-header'
import { Hero } from '@/components/giftr/hero'
import { PrivacyNote } from '@/components/giftr/privacy-note'
import { About, GiftIdeas, HowItWorks, SiteFooter } from '@/components/giftr/info-sections'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <PrivacyNote />
        <HowItWorks />
        <GiftIdeas />
        <About />
      </main>
      <SiteFooter />
    </>
  )
}
