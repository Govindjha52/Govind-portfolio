export default function Footer() {
  return (
    <footer className="section pt-0">
      <div className="container-max">
        <div className="card p-6">
          <p className="text-neutral-200">
            "I’m Govind Jha — a developer by passion, a learner by choice, and this portfolio is just the first chapter
            of many more to come."
          </p>
          <p className="text-neutral-300 mt-3">
            "This portfolio is more than a showcase of work — it’s a reflection of my journey, my passion for learning,
            and my commitment to building solutions that matter. The journey doesn’t end here… it only gets more
            exciting from this point forward."
          </p>
          <p className="mt-4 text-sm text-neutral-400">© {new Date().getFullYear()} Govind Kumar Jha</p>
        </div>
      </div>
    </footer>
  )
}
