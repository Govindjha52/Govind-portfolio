import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    title: "Proxy Management System (PMS)",
    description:
      "A web-based solution for managing lecture substitutions in educational institutions. Faculty raise notes, get approvals, and other faculty accept and conduct lectures.",
    href: "https://github.com/Govindjha52/pms-project",
    repo: "https://github.com/Govindjha52/pms-project",
    imageSrc: "/education-proxy-dashboard.png",
    highlights: ["Responsive UI", "Role-based Access", "Real-time Tracking"],
    tech: ["React.js"],
  },
  {
    title: "E-Learning Platform for CSE Students",
    description:
      "A dedicated platform offering both theory and practical learning resources for Computer Science students.",
    href: "https://github.com/Govindjha52/learning-platform",
    repo: "https://github.com/Govindjha52/learning-platform",
    imageSrc: "/computer-science-elearning-ui.png",
    highlights: [
      "Theory: chapters, assignments, videos, previous papers",
      "Practical: lists with code, videos, manuals",
      "Structured Navigation",
    ],
    tech: ["React.js", "Responsive Design"],
  },
  {
    title: "ATM Simulator (Java)",
    description: "A Java-based ATM simulation enabling withdrawals, deposits, and balance inquiries.",
    imageSrc: "/atm-simulator-java-console.png",
    tech: ["Core Java", "OOP Concepts"],
  },
  {
    title: "Calculator using Kivy Framework",
    description: "A simple yet functional calculator application built using Python’s Kivy framework.",
    imageSrc: "/kivy-calculator-ui.png",
    tech: ["Python", "Kivy"],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 py-8">
      <div>
        <h2 className="mb-4 text-2xl font-semibold">Projects</h2>
        <p className="mb-6 italic text-white/80">
          {'"Every project is not just code — it’s a step toward becoming a better creator."'}
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <Card key={p.title} className="border-white/10 bg-white/5 text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-3">
                  <span>{p.title}</span>
                  <span className="flex items-center gap-2">
                    {p.repo && (
                      <Link
                        href={p.repo}
                        target="_blank"
                        className="text-white/80 hover:text-white"
                        aria-label="GitHub repository"
                      >
                        <Github className="h-5 w-5" />
                      </Link>
                    )}
                    {p.href && (
                      <Link
                        href={p.href}
                        target="_blank"
                        className="text-white/80 hover:text-white"
                        aria-label="Project link"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </Link>
                    )}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4 overflow-hidden rounded-lg border border-white/10">
                  <div className="relative aspect-[16/9] w-full">
                    <Image
                      src={p.imageSrc || "/placeholder.svg?height=720&width=1280&query=project%20preview%20image"}
                      alt={`${p.title} preview`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <p className="mb-3 text-white/80">{p.description}</p>
                {p.highlights && p.highlights.length > 0 && (
                  <ul className="mb-3 list-inside list-disc text-white/70">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {p.tech && (
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center rounded-md border border-white/10 bg-white/10 px-2 py-1 text-xs text-white/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
