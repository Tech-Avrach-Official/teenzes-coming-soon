import CountdownComponent from './Components/CountdownComponent'
import HeroSection from './Components/Hero'
import TeezinesAbout from './Components/TeezinesAbout'

function Home() {
  return (
    <div>
      <HeroSection />
      <CountdownComponent />
      <TeezinesAbout />
    </div>
  )
}

export default Home