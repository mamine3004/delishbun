import Header from './components/Header'
import HeroSection from './sections/HeroSection'
import OfferSection from './sections/OfferSection'
import MenuSection from './sections/MenuSection'
import FooterSection from './sections/FooterSection'

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <HeroSection />
        <OfferSection />
        <MenuSection />
      </main>
      <FooterSection />
    </div>
  )
}
