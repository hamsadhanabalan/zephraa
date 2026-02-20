"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { ArrowRight, Sparkles } from "lucide-react"

/* ------------------------------------------------------------------ */
/*  Vertical Energy Beam Canvas                                       */
/* ------------------------------------------------------------------ */
function EnergyBeamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationId: number
    let time = 0

    // Persistent particles
    const PARTICLE_COUNT = 120
    interface Particle {
      x: number
      y: number
      speed: number
      size: number
      drift: number
      phase: number
      opacity: number
      hue: number // 0 = green, 1 = cyan blend
    }
    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: 0,
      y: Math.random(),
      speed: 0.15 + Math.random() * 0.6,
      size: 0.5 + Math.random() * 2.5,
      drift: (Math.random() - 0.5) * 0.8,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.2 + Math.random() * 0.6,
      hue: Math.random(),
    }))

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2

      /* --- Wide ambient glow behind beam --- */
      const ambientGrad = ctx.createRadialGradient(cx, h * 0.5, 0, cx, h * 0.5, w * 0.45)
      ambientGrad.addColorStop(0, "rgba(0, 255, 136, 0.04)")
      ambientGrad.addColorStop(0.5, "rgba(0, 224, 255, 0.015)")
      ambientGrad.addColorStop(1, "transparent")
      ctx.fillStyle = ambientGrad
      ctx.fillRect(0, 0, w, h)

      /* --- Outer soft glow column --- */
      const outerWidth = 180 + Math.sin(time * 0.5) * 20
      const outerGrad = ctx.createLinearGradient(cx - outerWidth / 2, 0, cx + outerWidth / 2, 0)
      outerGrad.addColorStop(0, "transparent")
      outerGrad.addColorStop(0.2, "rgba(0, 255, 136, 0.02)")
      outerGrad.addColorStop(0.5, "rgba(0, 255, 136, 0.06)")
      outerGrad.addColorStop(0.8, "rgba(0, 255, 136, 0.02)")
      outerGrad.addColorStop(1, "transparent")
      ctx.fillStyle = outerGrad
      ctx.fillRect(cx - outerWidth / 2, 0, outerWidth, h)

      /* --- Mid glow column --- */
      const midWidth = 60 + Math.sin(time * 0.8 + 1) * 12
      const midGrad = ctx.createLinearGradient(cx - midWidth / 2, 0, cx + midWidth / 2, 0)
      midGrad.addColorStop(0, "transparent")
      midGrad.addColorStop(0.3, "rgba(0, 255, 136, 0.06)")
      midGrad.addColorStop(0.5, "rgba(0, 224, 255, 0.1)")
      midGrad.addColorStop(0.7, "rgba(0, 255, 136, 0.06)")
      midGrad.addColorStop(1, "transparent")
      ctx.fillStyle = midGrad
      ctx.fillRect(cx - midWidth / 2, 0, midWidth, h)

      /* --- Bright core beam --- */
      const coreWidth = 4 + Math.sin(time * 1.5) * 1.5
      ctx.save()
      ctx.shadowColor = "rgba(0, 255, 136, 0.8)"
      ctx.shadowBlur = 30
      const coreGrad = ctx.createLinearGradient(0, 0, 0, h)
      coreGrad.addColorStop(0, "rgba(0, 255, 136, 0.0)")
      coreGrad.addColorStop(0.1, "rgba(0, 255, 136, 0.7)")
      coreGrad.addColorStop(0.5, "rgba(0, 224, 255, 0.9)")
      coreGrad.addColorStop(0.9, "rgba(0, 255, 136, 0.7)")
      coreGrad.addColorStop(1, "rgba(0, 255, 136, 0.0)")
      ctx.fillStyle = coreGrad
      ctx.fillRect(cx - coreWidth / 2, 0, coreWidth, h)
      ctx.restore()

      /* --- Energy wave pulses traveling down beam --- */
      for (let i = 0; i < 5; i++) {
        const waveY = ((time * 0.4 + i * 0.2) % 1) * (h + 80) - 40
        const waveAlpha = 0.12 + Math.sin(time * 2 + i) * 0.05
        const waveWidth = 80 + Math.sin(time + i * 1.5) * 20
        const waveGrad = ctx.createRadialGradient(cx, waveY, 0, cx, waveY, waveWidth)
        waveGrad.addColorStop(0, `rgba(0, 255, 136, ${waveAlpha * 1.5})`)
        waveGrad.addColorStop(0.4, `rgba(0, 224, 255, ${waveAlpha * 0.6})`)
        waveGrad.addColorStop(1, "transparent")
        ctx.fillStyle = waveGrad
        ctx.fillRect(cx - waveWidth, waveY - waveWidth, waveWidth * 2, waveWidth * 2)
      }

      /* --- Light threads / plasma wisps --- */
      ctx.save()
      for (let t = 0; t < 6; t++) {
        ctx.beginPath()
        const threadAlpha = 0.08 + Math.sin(time * 0.7 + t * 2) * 0.04
        const threadOffset = Math.sin(time * 0.4 + t * 1.3) * 30
        ctx.strokeStyle =
          t % 2 === 0
            ? `rgba(0, 255, 136, ${threadAlpha})`
            : `rgba(0, 224, 255, ${threadAlpha})`
        ctx.lineWidth = 1
        ctx.shadowColor = t % 2 === 0 ? "rgba(0,255,136,0.3)" : "rgba(0,224,255,0.3)"
        ctx.shadowBlur = 8
        for (let y = 0; y < h; y += 3) {
          const xOff =
            cx +
            threadOffset +
            Math.sin(y * 0.012 + time * 1.2 + t * 0.8) * (12 + t * 4) +
            Math.sin(y * 0.025 + time * 0.8 + t) * 6
          if (y === 0) ctx.moveTo(xOff, y)
          else ctx.lineTo(xOff, y)
        }
        ctx.stroke()
      }
      ctx.restore()

      /* --- Particles --- */
      ctx.save()
      for (const p of particles) {
        p.y -= (p.speed * 0.003)
        if (p.y < -0.05) {
          p.y = 1.05
          p.x = 0
        }

        const py = p.y * h
        const turbulence =
          Math.sin(py * 0.01 + time * 1.2 + p.phase) * (25 + p.drift * 20) +
          Math.sin(py * 0.025 + time * 0.6 + p.phase * 2) * 8
        const px = cx + turbulence

        const flicker = 0.5 + Math.sin(time * 3 + p.phase * 5) * 0.5
        const alpha = p.opacity * flicker * 0.6

        // Distance from center → fade
        const dist = Math.abs(px - cx)
        const distFade = Math.max(0, 1 - dist / 120)

        const r = p.size * (0.8 + flicker * 0.4)

        ctx.beginPath()
        ctx.arc(px, py, r, 0, Math.PI * 2)
        const col =
          p.hue > 0.5
            ? `rgba(0, 224, 255, ${alpha * distFade})`
            : `rgba(0, 255, 136, ${alpha * distFade})`
        ctx.fillStyle = col
        ctx.shadowColor = col
        ctx.shadowBlur = 6
        ctx.fill()
      }
      ctx.restore()

      time += 0.012
      animationId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      style={{ opacity: 0.85 }}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  3D Tilt Dashboard Card                                            */
/* ------------------------------------------------------------------ */
function DashboardPreview() {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState("")
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 })
  const [isHovering, setIsHovering] = useState(false)
  const rafRef = useRef<number>(0)
  const targetRef = useRef({ rotateX: 0, rotateY: 0, x: 50, y: 50 })
  const currentRef = useRef({ rotateX: 0, rotateY: 0, x: 50, y: 50 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateX = (y - 0.5) * -20
    const rotateY = (x - 0.5) * 20
    targetRef.current = { rotateX, rotateY, x: x * 100, y: y * 100 }
  }, [])

  const handleMouseEnter = useCallback(() => setIsHovering(true), [])
  const handleMouseLeave = useCallback(() => {
    setIsHovering(false)
    targetRef.current = { rotateX: 0, rotateY: 0, x: 50, y: 50 }
  }, [])

  useEffect(() => {
    const animate = () => {
      const lerp = 0.08
      const cur = currentRef.current
      const tgt = targetRef.current

      cur.rotateX += (tgt.rotateX - cur.rotateX) * lerp
      cur.rotateY += (tgt.rotateY - cur.rotateY) * lerp
      cur.x += (tgt.x - cur.x) * lerp
      cur.y += (tgt.y - cur.y) * lerp

      setTransform(
        `perspective(800px) rotateX(${cur.rotateX}deg) rotateY(${cur.rotateY}deg) scale3d(${isHovering ? 1.03 : 1}, ${isHovering ? 1.03 : 1}, 1)`
      )
      setGlarePos({ x: cur.x, y: cur.y })
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafRef.current)
  }, [isHovering])

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative cursor-default select-none"
      style={{
        transform,
        transformStyle: "preserve-3d",
        transition: isHovering ? "none" : "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        willChange: "transform",
      }}
    >
      {/* Holographic glare overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovering ? 0.5 : 0,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(0,255,136,0.15) 0%, rgba(0,224,255,0.08) 30%, transparent 70%)`,
        }}
      />

      {/* Dynamic shadow */}
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl transition-all duration-500"
        style={{
          opacity: isHovering ? 1 : 0.4,
          background: `radial-gradient(ellipse at ${glarePos.x}% ${glarePos.y}%, rgba(0,255,136,0.12) 0%, transparent 60%)`,
          filter: "blur(30px)",
        }}
      />

      <div className="glass-card overflow-hidden rounded-2xl p-1 glow-green-sm">
        <div className="rounded-xl bg-card p-4">
          {/* Top bar */}
          <div className="mb-4 flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary/40" />
              <div className="h-2 w-20 rounded-full bg-muted" />
            </div>
            <div className="flex gap-1.5">
              <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
              <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
            </div>
          </div>

          {/* Stats row — parallax layer */}
          <div className="mb-4 grid grid-cols-3 gap-2" style={{ transform: "translateZ(40px)" }}>
            {[
              { label: "Active Flows", value: "2,847", change: "+12.5%" },
              { label: "Focus Score", value: "94.2%", change: "+3.1%" },
              { label: "Tasks Done", value: "1,204", change: "+28%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-border/50 bg-secondary/30 p-2.5"
              >
                <p className="text-[10px] text-muted-foreground">{stat.label}</p>
                <p className="text-sm font-semibold text-foreground">{stat.value}</p>
                <p className="text-[10px] text-primary">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* Chart area — deeper parallax */}
          <div className="rounded-lg border border-border/50 bg-secondary/20 p-3" style={{ transform: "translateZ(50px)" }}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">Workflow Activity</span>
              <span className="text-[10px] text-primary">Live</span>
            </div>
            <div className="flex items-end gap-1" style={{ height: 48 }}>
              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background: "linear-gradient(180deg, rgba(0,255,136,0.6) 0%, rgba(0,255,136,0.1) 100%)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Task list — deepest layer */}
          <div className="mt-3 space-y-1.5" style={{ transform: "translateZ(20px)" }}>
            {["Design system audit", "API integration", "Sprint planning"].map(
              (task, i) => (
                <div
                  key={task}
                  className="flex items-center gap-2 rounded-md border border-border/30 bg-secondary/20 px-2.5 py-1.5"
                >
                  <div
                    className={`h-1.5 w-1.5 rounded-full ${
                      i === 0
                        ? "bg-primary"
                        : i === 1
                          ? "bg-accent"
                          : "bg-muted-foreground/40"
                    }`}
                  />
                  <span className="text-[10px] text-muted-foreground">{task}</span>
                  <span className="ml-auto text-[9px] text-muted-foreground/60">
                    {i === 0 ? "In Progress" : i === 1 ? "Review" : "Queued"}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Animated Reveal Wrapper                                           */
/* ------------------------------------------------------------------ */
function AnimateIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: "up" | "left" | "right" | "scale"
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          obs.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const baseTransform = {
    up: "translateY(40px)",
    left: "translateX(-40px)",
    right: "translateX(40px)",
    scale: "scale(0.92)",
  }[direction]

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0) translateX(0) scale(1)" : baseTransform,
        transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero Section                                                      */
/* ------------------------------------------------------------------ */
export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid" />
      <EnergyBeamCanvas />

      {/* Top & bottom edge fade */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          background: "linear-gradient(to bottom, hsl(150 10% 4%), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
        style={{
          background: "linear-gradient(to top, hsl(150 10% 4%), transparent)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 py-20 lg:flex-row lg:items-center lg:gap-16 lg:py-28">
        {/* Left content */}
        <div className="flex-1 text-center lg:text-left">
          <AnimateIn delay={0.1}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-medium text-primary">
                Now in Public Beta
              </span>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.25}>
            <h1 className="mb-6 text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
              Workflows Unified.{" "}
              <span className="glow-text bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Infinite Focus.
              </span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.4}>
            <p className="mx-auto mb-8 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
              Streamline every workflow into a single, intelligent workspace.
              Automate the mundane, focus on what matters, and achieve deep
              productivity like never before.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.55}>
            <div className="flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#"
                className="group inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 glow-green cta-glow"
                style={{
                  background: "linear-gradient(135deg, #00FF88, #00FFA3)",
                }}
              >
                Start Building Free
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-6 py-3 text-sm font-semibold text-primary transition-all hover:border-primary/50 hover:bg-primary/10"
              >
                Watch Demo
              </a>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.7}>
            <div className="mt-10 flex items-center justify-center gap-6 lg:justify-start">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-background text-[10px] font-bold text-primary-foreground"
                    style={{
                      background: `linear-gradient(135deg, hsl(${152 + i * 15}, 60%, ${30 + i * 8}%), hsl(${152 + i * 15}, 80%, ${20 + i * 5}%))`,
                    }}
                  >
                    {["AK", "MJ", "SR", "TN"][i]}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Trusted by 12,000+ teams
                </p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-3 w-3 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="ml-1 text-xs text-muted-foreground">4.9/5</span>
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Right dashboard preview with 3D tilt */}
        <AnimateIn delay={0.5} direction="scale" className="w-full max-w-md flex-shrink-0 lg:max-w-lg">
          <DashboardPreview />
        </AnimateIn>
      </div>
    </section>
  )
}
