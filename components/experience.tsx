import { Briefcase } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-8">
      <div>
        <h2 className="mb-4 text-2xl font-semibold">Work Experience</h2>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-600/20 p-2">
              <Briefcase className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="font-medium">Software Developer Intern</p>
              <p className="text-sm text-white/70">Webmyne Systems Pvt. Ltd. — 6 Months</p>
            </div>
          </div>
          <p className="mb-3 italic text-white/80">
            {'"In the world of code, every day is a chance to learn, build, and improve."'}
          </p>
          <p className="text-white/80">
            {
              "During my internship, I contributed to responsive, high-performance web applications using technologies like HTML, CSS, JavaScript, Bootstrap, React.js, Tailwind CSS, and interactive UI elements such as carousels. I focused on creating visually appealing, user-friendly, and optimized interfaces that worked seamlessly across devices. This role not only strengthened my technical skills but also fueled my drive to explore emerging tools, embrace challenges, and keep learning something new every single day."
            }
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["HTML", "CSS", "JavaScript", "Bootstrap", "React.js", "Tailwind CSS"].map((t) => (
              <Badge key={t} variant="secondary" className="border-white/10 bg-white/10 text-white">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
