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
