"use client"

import { useEffect, useRef, useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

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

const faqs = [
  {
    question: "How does NexusFlow integrate with my existing tools?",
    answer:
      "NexusFlow offers native integrations with 200+ popular tools including Slack, GitHub, Jira, Notion, Linear, and Figma. Our API also allows custom integrations with any tool that supports webhooks or REST APIs. Setup takes less than 2 minutes per integration.",
  },
  {
    question: "Is there a free plan available?",
    answer:
      "Yes! Our free plan includes up to 5 team members, 10 automated workflows, and access to core features. No credit card required. You can upgrade to Pro or Enterprise at any time as your team scales.",
  },
  {
    question: "How secure is my data on NexusFlow?",
    answer:
      "Security is our top priority. We use AES-256 encryption at rest, TLS 1.3 in transit, and maintain SOC 2 Type II certification. All data is stored in ISO 27001 certified data centers with 99.99% uptime SLA.",
  },
  {
    question: "Can I customize workflows for my specific team needs?",
    answer:
      "Absolutely. Our visual workflow builder lets you create custom automation with conditional logic, branching, loops, and triggers. You can also use our template library with 500+ pre-built workflows as starting points.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "All plans include community support and documentation. Pro plans include priority email support with 4-hour response times. Enterprise plans include a dedicated success manager, custom onboarding, and 24/7 phone support.",
  },
  {
    question: "How does the AI-powered analytics work?",
    answer:
      "Our AI analyzes your team's workflow patterns, identifying bottlenecks, predicting delays, and suggesting optimizations. It learns from your team's unique working style and provides personalized insights to improve productivity over time.",
  },
]

function GlowingQuestionMark() {
  return (
    <div className="relative hidden items-center justify-center lg:flex">
      <div className="relative">
        <div
          className="absolute -inset-12 rounded-full animate-pulse-glow"
          style={{
            background:
              "radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-primary/20 bg-primary/5">
          <span
            className="glow-text text-8xl font-bold"
            style={{
              background: "linear-gradient(135deg, #00FF88, #00E0FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            ?
          </span>
        </div>
        <div className="absolute -left-3 -top-3 h-2 w-2 rounded-full bg-primary animate-node-pulse" />
        <div className="absolute -bottom-2 -right-4 h-1.5 w-1.5 rounded-full bg-accent animate-node-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute right-1/2 -top-6 h-1 w-1 rounded-full bg-primary/60 animate-node-pulse" style={{ animationDelay: "1s" }} />
      </div>
    </div>
  )
}

export function FAQSection() {
  const header = useReveal()
  const content = useReveal(0.05)

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(0,224,255,0.04) 0%, transparent 70%)",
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
            FAQ
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
        </div>

        <div
          ref={content.ref}
          className="mx-auto flex max-w-5xl items-start gap-16"
          style={{
            opacity: content.visible ? 1 : 0,
            transform: content.visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}
        >
          <div className="flex-1">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="gradient-border overflow-hidden rounded-xl border-0 bg-card/50 px-5 transition-all duration-300 data-[state=open]:bg-card/70 data-[state=open]:shadow-[0_0_30px_rgba(0,255,136,0.04)]"
                >
                  <AccordionTrigger className="py-4 text-left text-sm font-medium text-foreground hover:no-underline hover:text-primary sm:text-base [&[data-state=open]]:text-primary">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <GlowingQuestionMark />
        </div>
      </div>
    </section>
  )
}
