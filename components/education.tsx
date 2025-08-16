import { GraduationCap } from "lucide-react"

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-8">
      <div>
        <h2 className="mb-4 text-2xl font-semibold">Education</h2>
        <ul className="grid gap-4">
          <li className="rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="mb-2 flex items-start gap-3">
              <div className="rounded-lg bg-emerald-600/20 p-2">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/70">{"📅 2021 – 2025"}</p>
                <p className="font-medium">{"B.Tech – Computer Science & Engineering"}</p>
                <p className="text-sm text-white/80">{"Parul University — CGPA 7.01"}</p>
              </div>
            </div>
            <p className="text-white/80">
              {
                "Gained a strong foundation in software development, problem-solving, and emerging technologies, preparing to dive deeper into the software development field."
              }
            </p>
          </li>

          <li className="rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="mb-2 flex items-start gap-3">
              <div className="rounded-lg bg-emerald-600/20 p-2">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/70">{"📅 2019 – 2021"}</p>
                <p className="font-medium">{"Senior Secondary (Class 12)"}</p>
                <p className="text-sm text-white/80">{"Marwari College, Darbhanga, Bihar — 67%"}</p>
              </div>
            </div>
            <p className="text-white/80">
              {"Built analytical thinking, logical reasoning, and discipline that shaped my passion for technology."}
            </p>
          </li>

          <li className="rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="mb-2 flex items-start gap-3">
              <div className="rounded-lg bg-emerald-600/20 p-2">
                <GraduationCap className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/70">{"📅 2019"}</p>
                <p className="font-medium">{"Secondary (Class 10)"}</p>
                <p className="text-sm text-white/80">{"+2 Jayanand High School, Bahera — 61.2%"}</p>
              </div>
            </div>
            <p className="text-white/80">
              {"Developed curiosity and a learning mindset, laying the first brick in my tech journey."}
            </p>
          </li>
        </ul>
      </div>
    </section>
  )
}
