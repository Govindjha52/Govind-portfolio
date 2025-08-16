import { Github, Linkedin, Mail } from 'lucide-react'
import { site } from "../data/site.js"

export default function Hero() {
  return (
    <section id="home" className="section">
      <div className="container-max">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <p className="mb-3 text-sm uppercase tracking-widest text-white/60">Portfolio</p>
            <h1 className="mb-3 text-3xl font-semibold leading-tight md:text-5xl">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-rose-400 bg-clip-text text-transparent">
                {site.name}
              </span>
            </h1>
            <p className="mb-6 text-lg text-white/80">
              {site.heroQuote}
            </p>
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10">
                Contact Me
              </a>
            </div>
            <div className="flex items-center gap-4">
              {site.socials.github && (
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="text-white/80 transition hover:text-white"
                >
                  <Github size={24} />
                </a>
              )}
              {site.socials.linkedin && (
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/80 transition hover:text-white"
                >
                  <Linkedin size={24} />
                </a>
              )}
              {site.email && (
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Email"
                  className="text-white/80 transition hover:text-white"
                >
                  <Mail size={24} />
                </a>
              )}
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl md:w-80">
              <img
                src={site.photo || "/placeholder.svg?height=320&width=320&query=portrait%20photo%20Govind%20Kumar%20Jha"}
                alt="Portrait of Govind Kumar Jha"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}