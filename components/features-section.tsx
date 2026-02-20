"use client"

import { useEffect, useRef, useState } from "react"
import { Zap, Shield, Layers, BarChart3 } from "lucide-react"

function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el) } },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

const features = [
  {
    icon: Zap,
    title: "Instant Automation",
    description:
      "Connect workflows across tools in seconds. No code required, just point, click, and let intelligent automation handle the rest.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Bank-grade encryption with SOC 2 compliance. Your data stays protected with zero-trust architecture at every layer.",
  },
  {
    icon: Layers,
    title: "Unified Workspace",
    description:
      "All your projects, tasks, and communications in one place. No more context-switching between dozens of apps.",
  },
  {
    icon: BarChart3,
    title: "Smart Analytics",
    description:
      "AI-powered insights that surface what matters. Track team performance and identify bottlenecks before they happen.",
  },
]

export function FeaturesSection() {
  const header = useReveal()

  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,224,255,0.04) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div
          ref={header.ref}
          className="mx-auto mb-16 max-w-2xl text-center"
          style={{
            opacity: header.visible ? 1 : 0,
            transform: header.visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-wider text-primary">
            FEATURES
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ship faster
            </span>
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Powerful features designed to eliminate distractions and keep your
            team in a state of deep focus.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return <FeatureCard key={feature.title} feature={feature} Icon={Icon} index={idx} />
          })}
        </div>
      </div>
    </section>
  )
}

function FeatureCard({
  feature,
  Icon,
  index,
}: {
  feature: (typeof features)[number]
  Icon: (typeof features)[number]["icon"]
  index: number
}) {
  const card = useReveal(0.1)
  return (
    <div
      ref={card.ref}
      className="group relative rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:bg-card/80"
      style={{
        opacity: card.visible ? 1 : 0,
        transform: card.visible ? "translateY(0) scale(1)" : "translateY(30px) scale(0.97)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s, border-color 0.3s, background-color 0.3s`,
      }}
    >
      {/* Hover glow effect */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: "inset 0 0 40px rgba(0,255,136,0.03), 0 0 30px rgba(0,255,136,0.05)",
        }}
      />

      <div className="relative z-10">
        <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 transition-shadow duration-300 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.15)]">
          <Icon size={22} className="text-primary" />
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground">
          {feature.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {feature.description}
        </p>
      </div>
    </div>
  )
}
