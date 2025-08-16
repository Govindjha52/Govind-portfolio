import { FileText } from "lucide-react"

export default function Research() {
  return (
    <section id="research" className="scroll-mt-24 py-8">
      <div>
        <h2 className="mb-4 text-2xl font-semibold">Research Paper</h2>
        <p className="mb-3 italic text-white/80">
          {'"Innovation isn’t just about building something — it’s about sharing it with the world."'}
        </p>
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <div className="mb-2 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-600/20 p-2">
              <FileText className="h-5 w-5 text-emerald-400" />
            </div>
            <p className="font-medium">Proxy Management System – Design, Workflow, and Impact</p>
          </div>
          <p className="text-white/80">
            {
              "Our Proxy Management System was more than just a functional project; it became a subject of deeper study and exploration. We successfully published a research paper detailing its design, workflow, and the potential to streamline academic lecture management. This achievement not only showcased the system’s value but also reflected our dedication to contributing knowledge to the software development community."
            }
          </p>
        </div>
      </div>
    </section>
  )
}
