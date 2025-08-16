import Background from "./components/background.jsx"
import Navbar from "./components/navbar.jsx" 
import Hero from "./components/hero.jsx"
import Banner from "./components/banner.jsx"
import About from "./components/about.jsx"
import Experience from "./components/experience.jsx"
import Education from "./components/education.jsx"
import Certifications from "./components/certifications.jsx"  
import ExtraCurricular from "./components/extra-curricular.jsx"  
import Projects from "./components/projects.jsx"
import Research from "./components/research.jsx"
import Contact from "./components/contact.jsx"
import Footer from "./components/footer.jsx"

export default function App() {
  return (
    <div className="body-gradient noise-overlay min-h-dvh">
      <Background />
      <Navbar /> 
      <main>
        <Hero />
        <Banner />
        <About />
        <Experience />
        <Education />
        <Certifications />  
        <ExtraCurricular />  
        <Projects />
        <Research />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}