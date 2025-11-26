"use client"

const portfolio = [
  {
    title: "Hotel Management System",
    description: "Complete booking, inventory & guest management platform",
    link: "https://hotel-management-1hflsskiz-amars-projects-fbd95eb7.vercel.app",
    tags: ["React", "Node.js", "MongoDB"],
    color: "from-amber-500",
  },
  {
    title: "Restaurant Website",
    description: "Modern dining experience with online ordering system",
    link: "https://restaurant-website-fjrqhuclw-amars-projects-fbd95eb7.vercel.app",
    tags: ["Next.js", "Tailwind", "PostgreSQL"],
    color: "from-rose-500",
  },
  {
    title: "Ice Cream Inventory",
    description: "Smart inventory management for retail operations",
    link: "https://icecream-inventory-8iyzqwpj1-amars-projects-fbd95eb7.vercel.app/",
    tags: ["React", "Express", "Firebase"],
    color: "from-blue-500",
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">Our</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Recent Work
            </span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Take a look at some of our latest projects and see how we solve real-world challenges
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {portfolio.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className={`group relative overflow-hidden rounded-xl border border-border hover:border-primary/50 transition-all duration-500 cursor-pointer animate-fade-in-scale`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Gradient background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10 h-full bg-card/80 backdrop-blur-sm group-hover:bg-card/50 transition-all duration-500 p-8 flex flex-col">
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-foreground/70 group-hover:text-foreground transition-colors flex-grow mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary group-hover:bg-primary/40 transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                  View Live Demo <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>

              {/* Border glow effect */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-lg shadow-primary/20" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
