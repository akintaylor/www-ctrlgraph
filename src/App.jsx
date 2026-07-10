import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Layers from './components/Layers.jsx'
import AskCtrlgraph from './components/AskCtrlgraph.jsx'
import Comparison from './components/Comparison.jsx'
import Cost from './components/Cost.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <HowItWorks />
        <Layers />
        <AskCtrlgraph />
        <Comparison />
        <Cost />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
