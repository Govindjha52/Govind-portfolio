import { site } from "@/data/site"

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/30">
      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="mb-6 space-y-2 text-center">
          <p className="text-white/90">
            {
              '"I’m Govind Jha — a developer by passion, a learner by choice, and this portfolio is just the first chapter of many more to come."'
            }
          </p>
          <p className="text-white/80">
            {
              '"This portfolio is more than a showcase of work — it’s a reflection of my journey, my passion for learning, and my commitment to building solutions that matter. The journey doesn’t end here… it only gets more exciting from this point forward."'
            }
          </p>
        </div>
        <p className="text-center text-xs text-white/50">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
