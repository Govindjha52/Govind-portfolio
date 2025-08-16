"use client";

import { useState } from "react";
import { Menu, X, Github, Linkedin } from "lucide-react";
import { site } from "../data/site.js";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#about", label:"About"},
    { href: "#experience", label: "Experience" },
    { href: "#education", label: "Education" },
    { href: "#certifications", label: "Certifications" },
    { href: "#activities", label: "Activities" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/80 backdrop-blur-md">
      <div className="container-max flex h-16 items-center justify-between">
        {/* Logo */}
        <a href="#" className="text-lg font-semibold tracking-tight">
          <span className="bg-gradient-to-r from-emerald-400 to-rose-400 bg-clip-text text-transparent">
            {site.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-300 transition hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}

          {/* Social Icons */}
          <div className="flex items-center gap-2 ml-4">
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-neutral-400 transition hover:text-white"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={site.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 text-neutral-400 transition hover:text-white"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-neutral-300 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-white/10 bg-neutral-950/95 backdrop-blur-md md:hidden">
          <nav className="container-max flex flex-col py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-3 text-sm text-neutral-300 transition hover:text-white"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}

            {/* Mobile Social Icons */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10 mt-2">
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-neutral-400 transition hover:text-white"
              >
                <Github size={16} />
                GitHub
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
