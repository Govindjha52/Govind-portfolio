export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container-max">
        <h2 className="section-title">Education</h2>

        <div className="grid gap-4">
          <div className="card p-6">
            <p className="italic text-neutral-300">
              "Every step in learning is a step toward building something greater."
            </p>
            <div className="mt-4">
              <p className="text-sm text-neutral-400">📅 2021 – 2025</p>
              <h3 className="font-semibold">B.Tech – Computer Science & Engineering</h3>
              <p>Parul University – CGPA 7.01</p>
              <p className="mt-2 text-neutral-300">
                Gained a strong foundation in software development, problem-solving, and emerging technologies,
                preparing to dive deeper into the software development field.
              </p>
            </div>
          </div>

          <div className="card p-6">
            <div className="mt-1">
              <p className="text-sm text-neutral-400">📅 2019 – 2021</p>
              <h3 className="font-semibold">Senior Secondary (Class 12)</h3>
              <p>Marwari College, Darbhanga, Bihar – 67%</p>
              <p className="mt-2 text-neutral-300">
                Built analytical thinking, logical reasoning, and discipline that shaped my passion for technology.
              </p>
            </div>
          </div>

          <div className="card p-6">
            <div className="mt-1">
              <p className="text-sm text-neutral-400">📅 2019</p>
              <h3 className="font-semibold">Secondary (Class 10)</h3>
              <p>+2 Jayanand High School, Bahera – 61.2%</p>
              <p className="mt-2 text-neutral-300">
                Developed curiosity and a learning mindset, laying the first brick in my tech journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
