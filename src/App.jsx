import { useEffect } from 'react'

import PlasmaBackground from './components/PlasmaBackground'
import { SiteHeader } from './components/SiteHeader'
import { Hero } from './components/Hero'
import { Benefits } from './components/Benefits'
import { Drinks } from './components/Drinks'
import { Athletes } from './components/Athletes'
import { Events } from './components/Events'
import { Media } from './components/Media'
import { Footer } from './components/Footer'

function App() {
  // The browser looks for the #anchor before React has rendered the sections,
  // so scroll to it once they exist, and again after fonts change the layout.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const target = id && document.getElementById(id)
    if (!target) return

    const scroll = () => target.scrollIntoView({ behavior: 'instant' })
    scroll()
    document.fonts.ready.then(scroll)
  }, [])

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <PlasmaBackground />
      <SiteHeader />

      <main className="relative">
        <Hero />
        <Benefits />
        <Drinks />
        <Athletes />
        <Events />
        <Media />
      </main>

      <Footer />
    </div>
  )
}

export default App
