"use client"

const team = [
  {
    name: "Amar Tiwari",
    role: "Co-founder • Tech Consultant • Developer",
    initials: "AT",
    email: "amar.tiwari.8355@gmail.com",
    links: {
      linkedin: "https://www.linkedin.com/in/amar-tiwari-cs2026",
      github: "https://github.com/Amar5623",
    },
    gradient: "from-primary to-secondary",
  },
  {
    name: "Nitrajsinh Solanki",
    role: "Co-founder • Full-Stack Developer",
    initials: "NS",
    email: "nrsolanki2005@gmail.com",
    links: {
      linkedin: "https://www.linkedin.com/in/nitrajsinh-solanki-647b11293",
      github: "https://github.com/Nitrajsinh-Solanki/",
      portfolio: "https://my-portfolio-ptpl7cc8d-nitrajsinh-solankis-projects.vercel.app",
    },
    gradient: "from-secondary to-accent",
  },
]

export default function Team() {
  return (
    <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-foreground">Meet Our</span>
            <br />
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Expert Team
            </span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Passionate developers and designers dedicated to building amazing products
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {team.map((member, i) => (
            <div
              key={i}
              className={`group relative overflow-hidden rounded-xl p-8 bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-lg hover:shadow-primary/20 animate-fade-in-scale`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 space-y-4">
                {/* Avatar */}
                <div
                  className={`w-16 h-16 rounded-xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-2xl font-bold text-background group-hover:scale-110 transition-transform duration-500`}
                >
                  {member.initials}
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mt-1">{member.role}</p>
                </div>

                {/* Email */}
                <a
                  href={`mailto:${member.email}`}
                  className="inline-block text-sm text-foreground/60 hover:text-primary transition-colors underline-offset-2 hover:underline"
                >
                  {member.email}
                </a>

                {/* Links */}
                <div className="flex gap-3 pt-4">
                  <a
                    href={member.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                    title="LinkedIn"
                  >
                    in
                  </a>
                  <a
                    href={member.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-all duration-300 hover:scale-110 font-bold"
                    title="GitHub"
                  >
                    {"<>"}
                  </a>
                  {member.links.portfolio && (
                    <a
                      href={member.links.portfolio}
                      target="_blank"
                      rel="noreferrer"
                      className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary flex items-center justify-center transition-all duration-300 hover:scale-110"
                      title="Portfolio"
                    >
                      🌐
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
