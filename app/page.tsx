import Background from "@/components/background"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Banner from "@/components/banner"
import About from "@/components/about"
import Experience from "@/components/experience"
import Education from "@/components/education"
import Projects from "@/components/projects"
import Research from "@/components/research"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <div className="relative min-h-screen text-white">
      <Background />
      <Navbar />
      <main className="container relative mx-auto max-w-6xl px-4">
        <Hero />
        <Banner />
        <About />
        <Experience />
        <Education />
        <Projects />
        <Research />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
