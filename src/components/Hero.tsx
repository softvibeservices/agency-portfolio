// src/components/Hero.tsx



"use client"

const projects = [
  {
    title: "Hotel Management",
    href: "https://hotel-management-1hflsskiz-amars-projects-fbd95eb7.vercel.app",
  },
  {
    title: "Restaurant Website",
    href: "https://restaurant-website-fjrqhuclw-amars-projects-fbd95eb7.vercel.app",
  },
  {
    title: "Ice Cream Inventory",
    href: "https://icecream-inventory-8iyzqwpj1-amars-projects-fbd95eb7.vercel.app/",
  },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-20 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-slide-in-up">
            <div className="inline-flex items-center gap-2 bg-card border border-primary/30 rounded-full px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Premium Software Solutions
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-foreground">Scale Your Business with</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer">
                Expert Software
              </span>
            </h1>

            <p className="text-lg text-foreground/70 max-w-xl leading-relaxed">
              We build scalable, production-ready digital products. From MVPs to enterprise systems, we combine clean
              engineering with stunning design to help your business grow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#portfolio"
                className="px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-bold text-center hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                View Portfolio
              </a>
              <a
                href="#cta"
                className="px-8 py-3 rounded-lg border border-primary/50 text-primary font-bold text-center hover:bg-primary/10 transition-all duration-300 backdrop-blur-sm"
              >
                Get Consultation
              </a>
            </div>

          
          </div>

          {/* Right - Projects showcase */}
          <div className="relative animate-fade-in-scale" style={{ animationDelay: "0.3s" }}>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl" />
            <div className="relative bg-card/50 backdrop-blur-xl border border-primary/30 rounded-2xl p-8 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground">Featured Projects</h3>
                  <p className="text-sm text-foreground/60 mt-1">Live demos & case studies</p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-background font-bold">
                  ✨
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {projects.map((project, i) => (
                  <a
                    key={project.href}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block p-4 rounded-xl bg-background/50 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
                    style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-foreground font-semibold group-hover:text-primary transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-xs text-foreground/50 mt-1">Live Demo →</p>
                      </div>
                      <div className="text-primary opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-2">
                        ↗
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <p className="text-xs text-foreground/40 pt-4 border-t border-border/50">
                Click any project to see live demo
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
