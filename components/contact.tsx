"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Phone, Twitter, Instagram } from "lucide-react"
import { site } from "@/data/site"

export default function Contact() {
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") || "")
    const email = String(data.get("email") || "")
    const message = String(data.get("message") || "")

    const subject = `Portfolio Contact: ${name}`
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n")
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="scroll-mt-24 py-8">
      <div>
        <h2 className="mb-4 text-2xl font-semibold">Connect With Me</h2>
        <p className="mb-6 italic text-white/80">
          {'"Great things in software are never built alone — they’re built together."'}
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle>Contact Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {site.email && (
                <p className="flex items-center gap-2 text-white/80">
                  <Mail className="h-4 w-4 text-emerald-400" />
                  <a href={`mailto:${site.email}`} className="hover:underline">
                    {site.email}
                  </a>
                </p>
              )}
              {site.phone && (
                <p className="flex items-center gap-2 text-white/80">
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>{site.phone}</span>
                </p>
              )}
              {site.social.linkedin && (
                <p className="flex items-center gap-2 text-white/80">
                  <Linkedin className="h-4 w-4 text-emerald-400" />
                  <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                    {site.social.linkedin.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
              {site.social.github && (
                <p className="flex items-center gap-2 text-white/80">
                  <Github className="h-4 w-4 text-emerald-400" />
                  <a href={site.social.github} target="_blank" rel="noreferrer" className="hover:underline">
                    {site.social.github.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
              {site.social.twitter && (
                <p className="flex items-center gap-2 text-white/80">
                  <Twitter className="h-4 w-4 text-emerald-400" />
                  <a href={site.social.twitter} target="_blank" rel="noreferrer" className="hover:underline">
                    {site.social.twitter.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
              {site.social.instagram && (
                <p className="flex items-center gap-2 text-white/80">
                  <Instagram className="h-4 w-4 text-emerald-400" />
                  <a href={site.social.instagram} target="_blank" rel="noreferrer" className="hover:underline">
                    {site.social.instagram.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle>Reach Out Directly</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-4" aria-label="Contact form">
                <div className="grid gap-2">
                  <label htmlFor="name" className="text-sm text-white/80">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    required
                    className="border-white/10 bg-white/10 text-white placeholder:text-white/40"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="email" className="text-sm text-white/80">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@domain.com"
                    required
                    className="border-white/10 bg-white/10 text-white placeholder:text-white/40"
                  />
                </div>
                <div className="grid gap-2">
                  <label htmlFor="message" className="text-sm text-white/80">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="How can I help you?"
                    rows={5}
                    required
                    className="border-white/10 bg-white/10 text-white placeholder:text-white/40"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500">
                    Send Email
                  </Button>
                  <span className="text-xs text-white/60">This opens your email client.</span>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
