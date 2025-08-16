import { Github, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Proxy Management System (PMS)",
    desc: "Web-based solution for managing lecture substitutions. Faculty raise requests, approvals flow to authorities, and substitutes can accept and conduct the lecture.",
    href: "https://github.com/Govindjha52/pms-project",
    image: "/images/pms.png",
    tech: ["React.js", "Responsive UI", "Role-based Access", "Real-time Tracking"],
  },
  {
    title: "E-Learning Platform for CSE Students",
    desc: "Dedicated platform offering theory and practical resources for Computer Science students.",
    href: "https://github.com/Govindjha52/learning-platform",
    image: "/images/elearn.png",
    tech: ["React.js", "Structured Content Navigation", "Responsive Design"],
  },
  {
    title: "ATM Simulator (Java)",
    desc: "Java-based ATM simulation supporting withdrawals, deposits, and balance inquiries.",
    href: "#",
    image: "/images/atm.png",
    tech: ["Core Java", "OOP Concepts"],
  },
  {
    title: "Calculator using Kivy",
    desc: "Functional calculator app built using Python’s Kivy framework.",
    href: "#",
    image: "/images/kivy.png",
    tech: ["Python", "Kivy"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-max">
        <h2 className="section-title">Projects</h2>
        <p className="text-neutral-300 mb-6">
          "Every project is not just code — it’s a step toward becoming a better creator."
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article key={p.title} className="card card-hover overflow-hidden">
              <img
                src={p.image || "/placeholder.svg"}
                alt={`${p.title} preview`}
                className="h-40 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-neutral-300">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  <a href={p.href} target="_blank" rel="noreferrer" className="btn btn-primary inline-flex gap-2">
                    <Github size={16} /> View Repo
                  </a>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn border border-white/15 hover:bg-white/10 inline-flex gap-2"
                  >
                    <ExternalLink size={16} /> Open
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
