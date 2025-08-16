import { Users, Target, Trophy } from 'lucide-react'

export default function ExtraCurricular() {
  return (
    <section id="activities" className="section">
      <div className="container-max">
        <h2 className="section-title">Extra-Curricular Activities</h2>
        <p className="text-neutral-300 mb-8 italic">
          "Beyond academics, I strongly believe in shaping myself through experiences that build character, discipline,
          and leadership. These activities have not only enriched my journey but also prepared me to face challenges
          with confidence and responsibility."
        </p>

        <div className="card p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-lg bg-emerald-600/20 p-3 flex-shrink-0">
              <Users className="h-6 w-6 text-emerald-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xl font-semibold">National Cadet Corps (NCC)</h3>
                <span className="badge">3 Years</span>
              </div>

              <div className="mb-4">
                <p className="text-neutral-300 mb-3">
                  Dedicated three years as an NCC cadet, where I embraced the motto of{" "}
                  <strong>"Unity and Discipline"</strong>. This journey helped me cultivate essential life skills such
                  as time management, initiative, leadership, and decision-making.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 mb-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <Target className="h-5 w-5 text-blue-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Discipline</p>
                    <p className="text-xs text-neutral-400">Time management & structure</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <Users className="h-5 w-5 text-green-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Teamwork</p>
                    <p className="text-xs text-neutral-400">Collaboration & unity</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <Trophy className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">Leadership</p>
                    <p className="text-xs text-neutral-400">Initiative & decision-making</p>
                  </div>
                </div>
              </div>

              <div className="border-l-2 border-emerald-500/30 pl-4">
                <p className="text-neutral-300 italic">
                  "Through NCC, I learned the true value of discipline and teamwork, shaping me into a more responsible
                  and confident individual. The experience continues to inspire me to take initiative, lead with
                  integrity, and stay committed to continuous growth."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}