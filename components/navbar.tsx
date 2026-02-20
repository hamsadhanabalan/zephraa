"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 glow-green-sm">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M9 1L16 5V13L9 17L2 13V5L9 1Z"
                stroke="hsl(152, 100%, 50%)"
                strokeWidth="1.5"
                fill="rgba(0,255,136,0.1)"
              />
              <circle cx="9" cy="9" r="3" fill="hsl(152, 100%, 50%)" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            Nexus<span className="text-primary">Flow</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="rounded-lg px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Log in
          </a>
          <a
            href="#"
            className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:brightness-110 glow-green-sm"
          >
            Get Started
          </a>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-muted-foreground md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border/50 pt-3">
              <a
                href="#"
                className="rounded-lg px-3 py-2 text-center text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Log in
              </a>
              <a
                href="#"
                className="rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
