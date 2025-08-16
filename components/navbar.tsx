"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { site } from "@/data/site"

export default function Navbar() {
  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#education", label: "Education" },
    { href: "#projects", label: "Projects" },
    { href: "#research", label: "Research" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur">
      <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="#home" className="font-semibold tracking-tight">
          <span className="bg-gradient-to-r from-emerald-400 to-rose-400 bg-clip-text text-transparent">
            {site.name}
          </span>
        </Link>

        <nav className="hidden gap-6 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-white/80 transition hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-500">
            <Link href="#contact">Get in touch</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
