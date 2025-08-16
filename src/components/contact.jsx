"use client"

import { useState } from "react"
import { site } from "../data/site.js"

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const mailto = () => {
    const subject = encodeURIComponent("Portfolio Contact")
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section">
      <div className="container-max">
        <h2 className="section-title">Connect With Me</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="card p-6">
            <p className="text-neutral-300">
              "Great things in software are never built alone — they’re built together."
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              <li>
                <span className="text-neutral-400">Email:</span> {site.email}
              </li>
              <li>
                <span className="text-neutral-400">Contact:</span> {site.phone}
              </li>
              <li>
                <span className="text-neutral-400">LinkedIn:</span>{" "}
                <a className="underline" href={site.socials.linkedin} target="_blank" rel="noreferrer">
                  {site.socials.linkedin}
                </a>
              </li>
              <li>
                <span className="text-neutral-400">GitHub:</span>{" "}
                <a className="underline" href={site.socials.github} target="_blank" rel="noreferrer">
                  {site.socials.github}
                </a>
              </li>
            </ul>
          </div>

          <div className="card p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                mailto()
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-sm text-neutral-300">Your Name</label>
                <input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div>
                <label className="text-sm text-neutral-300">Your Email</label>
                <input
                  type="email"
                  className="input mt-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-sm text-neutral-300">Message</label>
                <textarea
                  className="input mt-1 h-28 resize-y"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-full">
                Send Email
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
