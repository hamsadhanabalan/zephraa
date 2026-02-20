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

const nodes = [
  { label: "Input", x: 10, y: 50 },
  { label: "Process", x: 30, y: 25 },
  { label: "Automate", x: 50, y: 50 },
  { label: "Analyze", x: 70, y: 25 },
  { label: "Deploy", x: 90, y: 50 },
]

function WorkflowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animId: number
    let time = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const pts = nodes.map((n) => ({
        x: (n.x / 100) * w,
        y: (n.y / 100) * h,
      }))

      // Draw connections
      for (let i = 0; i < pts.length - 1; i++) {
        const from = pts[i]
        const to = pts[i + 1]
        const mx = (from.x + to.x) / 2

        ctx.beginPath()
        ctx.moveTo(from.x, from.y)
        ctx.bezierCurveTo(mx, from.y, mx, to.y, to.x, to.y)

        const gradient = ctx.createLinearGradient(from.x, from.y, to.x, to.y)
        gradient.addColorStop(0, "rgba(0, 255, 136, 0.4)")
        gradient.addColorStop(0.5, "rgba(0, 224, 255, 0.5)")
        gradient.addColorStop(1, "rgba(0, 255, 163, 0.4)")
        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.shadowColor = "rgba(0, 255, 136, 0.3)"
        ctx.shadowBlur = 12
        ctx.stroke()

        // Animated particle on path
        const t = ((time * 0.4 + i * 0.25) % 1)
        const cx1 = mx
        const cy1 = from.y
        const cx2 = mx
        const cy2 = to.y

        const px =
          Math.pow(1 - t, 3) * from.x +
          3 * Math.pow(1 - t, 2) * t * cx1 +
          3 * (1 - t) * Math.pow(t, 2) * cx2 +
          Math.pow(t, 3) * to.x
        const py =
          Math.pow(1 - t, 3) * from.y +
          3 * Math.pow(1 - t, 2) * t * cy1 +
          3 * (1 - t) * Math.pow(t, 2) * cy2 +
          Math.pow(t, 3) * to.y

        ctx.beginPath()
        ctx.arc(px, py, 3, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0, 255, 136, 0.9)"
        ctx.shadowColor = "rgba(0, 255, 136, 0.6)"
        ctx.shadowBlur = 15
        ctx.fill()
      }

      // Draw nodes
      pts.forEach((pt, i) => {
        const pulse = Math.sin(time * 2 + i * 1.2) * 3 + 14
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, pulse, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0, 255, 136, 0.08)"
        ctx.shadowColor = "rgba(0, 255, 136, 0.3)"
        ctx.shadowBlur = 20
        ctx.fill()

        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0, 255, 136, 0.9)"
        ctx.shadowColor = "rgba(0, 255, 136, 0.6)"
        ctx.shadowBlur = 15
        ctx.fill()
      })

      ctx.shadowBlur = 0
      time += 0.015
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="h-full w-full" />
}

const steps = [
  {
    step: "01",
    title: "Connect Your Tools",
    description:
      "Integrate with 200+ apps in one click. From Slack to GitHub, everything syncs instantly.",
  },
  {
    step: "02",
    title: "Automate Workflows",
    description:
      "Set up intelligent triggers and actions that run on autopilot. No manual intervention needed.",
  },
  {
    step: "03",
    title: "Measure & Optimize",
    description:
      "Get real-time analytics on team performance. AI suggests optimizations to keep you moving faster.",
  },
]

export function WorkflowSection() {
  const header = useReveal()
  const canvas = useReveal(0.05)

  return (
    <section id="workflow" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div
          ref={header.ref}
          className="mx-auto mb-12 max-w-2xl text-center"
          style={{
            opacity: header.visible ? 1 : 0,
            transform: header.visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <span className="mb-3 inline-block text-sm font-medium tracking-wider text-primary">
            WORKFLOW
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Built for Deep Focus.{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Designed for Real Progress.
            </span>
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Our intelligent pipeline connects every step of your process,
            eliminating friction and keeping you in flow state.
          </p>
        </div>

        {/* Workflow visualization */}
        <div
          ref={canvas.ref}
          className="relative mx-auto max-w-4xl"
          style={{
            opacity: canvas.visible ? 1 : 0,
            transform: canvas.visible ? "scale(1)" : "scale(0.95)",
            transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s",
          }}
        >
          <div className="relative h-48 sm:h-56 lg:h-64">
            <WorkflowCanvas />
            {/* Labels overlay */}
            <div className="pointer-events-none absolute inset-0">
              {nodes.map((node) => (
                <div
                  key={node.label}
                  className="absolute -translate-x-1/2 translate-y-6 text-center"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                  }}
                >
                  <span className="text-xs font-medium text-primary sm:text-sm">
                    {node.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Steps detail */}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {steps.map((item, idx) => (
            <StepCard key={item.step} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StepCard({ item, index }: { item: (typeof steps)[number]; index: number }) {
  const card = useReveal(0.1)
  return (
    <div
      ref={card.ref}
      className="group rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-primary/20"
      style={{
        opacity: card.visible ? 1 : 0,
        transform: card.visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${index * 0.12}s, border-color 0.3s`,
      }}
    >
      <span className="mb-3 inline-block font-mono text-sm text-primary">
        {item.step}
      </span>
      <h3 className="mb-2 text-lg font-semibold text-foreground">
        {item.title}
      </h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {item.description}
      </p>
    </div>
  )
}
