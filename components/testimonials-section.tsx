"use client"

import { useEffect, useRef, useState } from "react"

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

const testimonials = [
  {
    quote:
      "NexusFlow completely transformed how our team operates. We cut our meeting time by 60% and shipped 3x more features last quarter.",
    name: "Sarah Chen",
    role: "VP of Engineering, Meridian Labs",
    initials: "SC",
    color: "from-[#00FF88] to-[#00E0FF]",
  },
  {
    quote:
      "The automation capabilities are next-level. What used to take our ops team hours now happens in minutes, automatically.",
    name: "Marcus Rivera",
    role: "COO, Pulse Commerce",
    initials: "MR",
    color: "from-[#00E0FF] to-[#00FFA3]",
  },
  {
    quote:
      "I finally found a tool that respects deep work. The focus mode and intelligent scheduling are game-changers for remote teams.",
    name: "Aisha Patel",
    role: "Product Lead, Vektor Studio",
    initials: "AP",
    color: "from-[#00FFA3] to-[#00FF88]",
  },
  {
    quote:
      "Switching from five separate tools to NexusFlow saved us $200K annually. The unified workspace just makes everything click.",
    name: "Tom Lindqvist",
    role: "CTO, NordScale",
    initials: "TL",
    color: "from-[#00FF88] to-[#00E0FF]",
  },
]

export function TestimonialsSection() {
  const header = useReveal()

  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,255,136,0.03) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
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
            TESTIMONIALS
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Loved by{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              forward-thinking teams
            </span>
          </h2>
          <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {testimonials.map((t, idx) => (
            <TestimonialCard key={t.name} testimonial={t} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  testimonial: t,
  index,
}: {
  testimonial: (typeof testimonials)[number]
  index: number
}) {
  const card = useReveal(0.1)
  return (
    <div
      ref={card.ref}
      className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/20"
      style={{
        opacity: card.visible ? 1 : 0,
        transform: card.visible ? "translateY(0) scale(1)" : "translateY(24px) scale(0.97)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.1}s, border-color 0.3s`,
      }}
    >
      {/* Glass overlay on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,255,136,0.02) 0%, transparent 50%)",
        }}
      />

      {/* Glow edge on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: "inset 0 1px 0 rgba(0,255,136,0.1), 0 0 30px rgba(0,255,136,0.04)",
        }}
      />

      <div className="relative z-10">
        {/* Stars */}
        <div className="mb-4 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="h-4 w-4 text-primary/80"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          &ldquo;{t.quote}&rdquo;
        </p>

        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-xs font-bold text-background`}
          >
            {t.initials}
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              {t.name}
            </p>
            <p className="text-xs text-muted-foreground">{t.role}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
