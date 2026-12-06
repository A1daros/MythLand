import { Benefits } from './components/Benefits'
import { ContactSection } from './components/ContactSection'
import { Hero } from './components/Hero'
import { Pantheons } from './components/Pantheons'
import { PopularFigurines } from './components/PopularFigurines'
import { StorySection } from './components/StorySection'

export const HomePage = () => (
  <>
    <Hero />
    <Pantheons />
    <PopularFigurines />
    <StorySection />
    <Benefits />
    <ContactSection />
  </>
)
