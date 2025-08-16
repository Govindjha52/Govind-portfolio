"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Twitter, Instagram } from "lucide-react"
import { site } from "@/data/site"

export default function Hero() {
  return (
    <section id="home" className="relative pt-16 md:pt-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <p className="mb-3 text-sm uppercase tracking-widest text-white/60">Portfolio</p>
          <h1 className="mb-3 text-3xl font-semibold leading-tight md:text-5xl">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-rose-400 bg-clip-text text-transparent">
              {site.name}
            </span>
          </h1>
          <p className="mb-6 text-lg text-white/80">
            {'"Software is the language of tomorrow, and every line you write is a word in that future."'}
          </p>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Button asChild className="bg-emerald-600 hover:bg-emerald-500">
              <Link href="#projects">View Projects</Link>
            </Button>
            <Button asChild variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>
          <div className="flex items-center gap-4">
            {site.social.github && (
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-white/80 transition hover:text-white"
              >
                <Github />
              </a>
            )}
            {site.social.linkedin && (
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-white/80 transition hover:text-white"
              >
                <Linkedin />
              </a>
            )}
            {site.social.twitter && (
              <a
                href={site.social.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter / X"
                className="text-white/80 transition hover:text-white"
              >
                <Twitter />
              </a>
            )}
            {site.social.instagram && (
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-white/80 transition hover:text-white"
              >
                <Instagram />
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`} aria-label="Email" className="text-white/80 transition hover:text-white">
                <Mail />
              </a>
            )}
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl md:w-80">
            <Image
              src={site.photo || "/placeholder.svg?height=320&width=320&query=portrait%20photo%20Govind%20Kumar%20Jha"}
              alt="Portrait of Govind Kumar Jha"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 16rem, 20rem"
              priority
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        </div>
      </div>
    </section>
  )
}
