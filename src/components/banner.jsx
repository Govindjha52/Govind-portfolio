"use client"

import { useEffect, useState } from "react"
import { Sparkles } from 'lucide-react'
import { rotatingQuotes } from "../data/quotes.js"

export default function Banner() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!rotatingQuotes.length) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % rotatingQuotes.length)
    }, 2400)
    return () => clearInterval(id)
  }, [])

  return (
    <section aria-label="Banner" className="relative my-10">
      <div className="container-max">
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-rose-500/10" />
          <div className="flex items-center gap-3 p-4">
            <Sparkles className="h-5 w-5 text-emerald-400" />
            <div className="relative h-6 overflow-hidden">
              <div
                key={index}
                className="origin-bottom text-sm font-medium text-white/90 transition-all duration-300 md:text-base"
              >
                {rotatingQuotes[index] || ""}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}