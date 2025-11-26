"use client"

import { useEffect, useState } from "react"

const services = [
  {
    icon: "💻",
    title: "Full-Stack Development",
    description: "End-to-end web applications with modern tech stack",
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Beautiful, responsive interfaces that users love",
  },
  {
    icon: "☁️",
    title: "Cloud Architecture",
    description: "Scalable, secure infrastructure on modern platforms",
  },
  {
    icon: "⚡",
    title: "Performance Optimization",
    description: "Fast, efficient applications that convert users",
  },
  {
    icon: "🔒",
    title: "Security First",
    description: "Enterprise-grade security & data protection",
  },
  {
    icon: "🚀",
    title: "MVP to Scale",
    description: "From concept to market-ready product",
  },
]

export default function Services() {
  const [visible, setVisible] = useState<boolean[]>(new Array(services.length).fill(false))

  useEffect(() => {
    services.forEach((_, i) => {
      setTimeout(() => {
        setVisible((prev) => {
          const newVisible = [...prev]
          newVisible[i] = true
          return newVisible
        })
      }, i * 100)
    })
  }, [])

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">What We</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Deliver</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            We specialize in building modern software solutions that solve real business problems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-xl p-8 bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/20 ${
                visible[i] ? "animate-fade-in-scale" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 space-y-4">
                <div className="text-4xl">{service.icon}</div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
                  {service.description}
                </p>
              </div>

              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
