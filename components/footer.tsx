"use client"

import { useEffect, useRef, useState } from "react"
import { Github, Twitter, Linkedin } from "lucide-react"

function useReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold, rootMargin: "0px 0px -30px 0px" }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog", "Roadmap"],
  Company: ["About", "Blog", "Careers", "Press Kit", "Contact"],
  Resources: ["Documentation", "API Reference", "Community", "Templates", "Status"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
]

export function Footer() {
  const footer = useReveal(0.05)

  return (
    <footer className="relative border-t border-border/50">
      {/* Top gradient line */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div
        ref={footer.ref}
        className="mx-auto max-w-7xl px-6 py-16"
        style={{
          opacity: footer.visible ? 1 : 0,
          transform: footer.visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#" className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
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
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Unify your workflows, amplify your focus. The intelligent workspace
              built for teams that ship.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/50 bg-secondary/30 text-muted-foreground transition-all hover:border-primary/30 hover:text-primary hover:shadow-[0_0_15px_rgba(0,255,136,0.1)]"
                    aria-label={social.label}
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-sm font-semibold text-foreground">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            2026 NexusFlow. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Crafted with precision for teams that demand excellence.
          </p>
        </div>
      </div>
    </footer>
  )
}
