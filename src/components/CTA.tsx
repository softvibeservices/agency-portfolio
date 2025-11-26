"use client"

export default function CTA() {
  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=softvibeservices@gmail.com&su=Project Inquiry&body=Hi SoftVibe Services Agency,%0A%0AI would like to discuss a new project.%0A`;

  return (
    <section id="cta" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <div className="relative overflow-hidden rounded-2xl border border-primary/50 p-12 lg:p-16 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm animate-fade-in-scale">
          
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          />

          <div className="relative z-10 text-center space-y-6">
            <h2 className="text-4xl sm:text-5xl font-bold">
              <span className="text-foreground">Ready to</span>
              <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Build Something Great?
              </span>
            </h2>

            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Let's talk about your project. We'll help you build scalable, beautiful software that grows with your
              business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <a
                href={gmailLink}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-background font-bold text-center hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
              >
                Start a Project
              </a>

              <a
                href="https://www.linkedin.com/in/amar-tiwari-cs2026"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-lg border border-primary/50 text-primary font-bold text-center hover:bg-primary/10 transition-all duration-300 backdrop-blur-sm"
              >
                Connect on LinkedIn
              </a>
            </div>

            <p className="text-sm text-foreground/50 pt-4">
              Or reach out directly:{" "}
              <span className="text-primary font-semibold">amar.tiwari.8355@gmail.com</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
