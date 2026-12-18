import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Experiences from './components/Experiences'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/navbar'
import Projects from './components/Projects'
import Skills from './components/skills'

function App() {

  return (
    <>
    <Navbar />
    <Hero />
    <About/>
    <Skills/>
    <Projects/>
    <Experiences/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default App
