import { createFileRoute } from '@tanstack/react-router'

import { CommunityEducation } from '@/components/CommunityEducation'
import { ContactForm } from '@/components/ContactForm'
import { EmailSignup } from '@/components/EmailSignup'
import { Events } from '@/components/Events'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Mission } from '@/components/Mission'
import { Resources } from '@/components/Resources'
import { StandardsAdvocacy } from '@/components/StandardsAdvocacy'
import { WhatWeDo } from '@/components/WhatWeDo'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      {/* <Header /> */}
      <main>
        <Hero />
        <Mission />
        <WhatWeDo />
        <StandardsAdvocacy />
        <CommunityEducation />
        <Events />
        {/* <EmailSignup /> */}
        <ContactForm />
        <Resources />
      </main>
      <Footer />
    </>
  )
}
