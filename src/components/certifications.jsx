import { Award, TrendingUp, Users, Shield } from 'lucide-react'

const certifications = [
  {
    title: "Python Programming (Basic)",
    description:
      "Gained strong foundational knowledge in Python programming, strengthening my problem-solving and logical thinking skills.",
    icon: <Award className="h-5 w-5 text-emerald-400" />,
    category: "Programming",
  },
  {
    title: "NPTEL – Data Visualization and Data Analytics (DVDA)",
    description:
      "Acquired analytical and visualization skills to interpret and present data effectively, enhancing my ability to work with real-world datasets.",
    icon: <TrendingUp className="h-5 w-5 text-blue-400" />,
    category: "Data Analytics",
  },
  {
    title: "NCC – 'B' Certificate",
    description:
      "Developed discipline, teamwork, and leadership qualities, contributing to both personal and professional growth.",
    icon: <Users className="h-5 w-5 text-orange-400" />,
    category: "Leadership",
  },
  {
    title: "NCC – 'C' Certificate",
    description:
      "Advanced my commitment towards resilience, responsibility, and national values while strengthening my leadership and collaborative abilities.",
    icon: <Shield className="h-5 w-5 text-purple-400" />,
    category: "Leadership",
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-max">
        <h2 className="section-title">Certifications</h2>
        <p className="text-neutral-300 mb-8 italic">
          "These certifications not only represent milestones in my learning journey but also reflect my constant drive
          to explore, adapt, and grow in the field of technology. I believe in learning by doing, and every step forward
          motivates me to achieve more and contribute meaningfully."
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, index) => (
            <div key={index} className="card p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-white/10 p-3 flex-shrink-0">{cert.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="badge text-xs">{cert.category}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                  <p className="text-neutral-300 text-sm leading-relaxed">{cert.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}