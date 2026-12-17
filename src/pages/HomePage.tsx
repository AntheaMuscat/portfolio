import ContactCta from '../features/home/ContactCta'
import FirstGlobalFeature from '../features/home/FirstGlobalFeature'
import HomeHero from '../features/home/HomeHero'
import Marquee from '../features/home/Marquee'
import RecentMakes from '../features/home/RecentMakes'
import { usePageTitle } from '../hooks/usePageTitle'

function HomePage() {
  usePageTitle('Home')

  return (
    <>
      <HomeHero />
      <Marquee />
      <FirstGlobalFeature />
      <RecentMakes />
      <ContactCta />
    </>
  )
}

export default HomePage