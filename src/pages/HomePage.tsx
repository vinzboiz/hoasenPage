import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { FloatingUi } from '../components/layout/FloatingUi'
import { Hero } from '../components/sections/Hero'
import { NewsSection } from '../components/sections/NewsSection'
import { EventsSection } from '../components/sections/EventsSection'
import { ProgramsCarouselSection } from '../components/sections/ProgramsCarouselSection'
import { ProgramsSection } from '../components/sections/ProgramsSection'
import { StatsSection } from '../components/sections/StatsSection'
import { AccreditationSection } from '../components/sections/AccreditationSection'
import { PartnershipSection } from '../components/sections/PartnershipSection'
import { StudentFeedbackSection } from '../components/sections/StudentFeedbackSection'
import { ExploreBannerSection } from '../components/sections/ExploreBannerSection'
import { GalleryMosaicSection } from '../components/sections/GalleryMosaicSection'
import { ConsultationRegistrationSection } from '../components/sections/ConsultationRegistrationSection'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <NewsSection />
        <EventsSection />
        <ProgramsCarouselSection />
        <StatsSection />
        <ProgramsSection />
        <AccreditationSection />
        <PartnershipSection />
        <StudentFeedbackSection />
        <ExploreBannerSection />
        <GalleryMosaicSection />
        <ConsultationRegistrationSection />
      </main>
      <Footer />
      <FloatingUi />
    </>
  )
}
