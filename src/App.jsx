import { useRef, useState } from 'react'
import AuthDialog from './components/auth/AuthDialog'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import CursorGlow from './components/ui/CursorGlow'
import { HIGHLIGHTS } from './data/content'
import Cta from './sections/Cta/Cta'
import Destinations from './sections/Destinations/Destinations'
import Features from './sections/Features/Features'
import Hero from './sections/Hero/Hero'
import { EMPTY_QUERY } from './sections/Hero/search/searchQuery'
import HowItWorks from './sections/HowItWorks/HowItWorks'
import Marquee from './sections/Marquee/Marquee'
import Specs from './sections/Specs/Specs'
import Transparency from './sections/Transparency/Transparency'

export default function App() {
  const [query, setQuery] = useState(EMPTY_QUERY)
  const [authMode, setAuthMode] = useState(/** @type {'login' | 'register' | null} */ (null))
  const searchRef = useRef(/** @type {{ focusDestination: () => void, focusDates: () => void } | null} */ (null))

  const scrollToSearch = (then) => {
    document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
    // focus after the scroll starts; preventScroll is implied by the smooth scroll above
    requestAnimationFrame(() => then(searchRef.current))
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <CursorGlow />
      <Header onAuth={setAuthMode} />

      <main id="main">
        <Hero searchRef={searchRef} query={query} onQueryChange={setQuery} />
        <Marquee items={HIGHLIGHTS} label="What you can do with TravelMate search" />
        <Features />
        <HowItWorks />
        <Destinations
          onPick={(d) => {
            setQuery((q) => ({ ...q, destination: { id: d.id, label: d.city } }))
            scrollToSearch((form) => form?.focusDates())
          }}
        />
        <Specs />
        <Transparency />
        <Cta onStart={() => scrollToSearch((form) => form?.focusDestination())} />
      </main>

      <Footer />
      <AuthDialog mode={authMode} onModeChange={setAuthMode} />
    </>
  )
}
