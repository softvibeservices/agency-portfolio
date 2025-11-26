// src/app/about/page.tsx


import React from "react";
import Link from "next/link";

const team = [
  {
    name: "Amar Tiwari",
    role: "Co-founder • Tech Consultant • Developer",
    email: "amar.tiwari.8355@gmail.com",
    linkedin: "https://www.linkedin.com/in/amar-tiwari-cs2026",
    github: "https://github.com/Amar5623",
    avatarLabel: "AT",
  },
  {
    name: "Nitrajsinh Solanki",
    role: "Co-founder • Full-Stack Developer",
    email: "nrsolanki2005@gmail.com",
    linkedin: "https://www.linkedin.com/in/nitrajsinh-solanki-647b11293",
    github: "https://github.com/Nitrajsinh-Solanki/",
    portfolio: "https://my-portfolio-ptpl7cc8d-nitrajsinh-solankis-projects.vercel.app",
    avatarLabel: "NS",
  },
];

const tech = [
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "MongoDB",
  "Vercel",
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-700 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
                About SoftVibe Services
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
                We craft reliable software & polished experiences that help businesses scale
              </h1>

              <p className="mt-6 text-slate-600 text-lg max-w-xl">
                SoftVibe Services is a tech agency focused on building production-ready web and cloud software — from MVPs to complex business systems.
              </p>

              <div className="mt-8 flex gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-indigo-700 text-white text-sm font-semibold hover:shadow-lg transition"
                >
                  Work with us
                </Link>

                <a
                  href="/portfolio"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-100 text-sm font-medium text-slate-700 hover:bg-slate-50 transition"
                >
                  See portfolio
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-pink-50 p-6 border border-transparent shadow-sm">
              <div className="bg-white rounded-xl p-6 border border-slate-100">
                <h3 className="text-lg font-semibold text-slate-900">Our mission</h3>
                <p className="mt-3 text-slate-600">
                  To empower businesses by delivering thoughtful, maintainable software — on time and with ownership.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <div className="text-2xl font-bold text-slate-900">50+</div>
                    <div className="text-xs text-slate-500 mt-1">Projects completed</div>
                  </div>
                  <div className="flex flex-col">
                    <div className="text-2xl font-bold text-slate-900">30+</div>
                    <div className="text-xs text-slate-500 mt-1">Satisfied clients</div>
                  </div>
                </div>

                <div className="mt-6 border-t pt-4 text-sm text-slate-500">
                  <strong>Approach:</strong> Small focused teams, fast iterations, and emphasis on testable, documented code.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story / Values */}
      <section className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900">Our story</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              SoftVibe started as a collaboration between engineers who loved building products that solve real customer problems. Over the years we've worked with startups, small businesses and teams inside larger enterprises — delivering everything from simple web apps to integrated backend systems.
            </p>

            <p className="mt-4 text-slate-600 leading-relaxed">
              We believe good software starts with clear requirements, pragmatic architecture, and a user-first mindset. That’s why every project we ship includes clear documentation and a plan to scale.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="px-4 py-3 bg-white shadow-sm border rounded-lg">
                <div className="text-sm text-slate-500">Industries</div>
                <div className="mt-1 text-sm font-medium text-slate-900">Hospitality • F&B • Retail</div>
              </div>
              <div className="px-4 py-3 bg-white shadow-sm border rounded-lg">
                <div className="text-sm text-slate-500">Engagements</div>
                <div className="mt-1 text-sm font-medium text-slate-900">MVPs • Full product dev</div>
              </div>
              <div className="px-4 py-3 bg-white shadow-sm border rounded-lg">
                <div className="text-sm text-slate-500">Delivery</div>
                <div className="mt-1 text-sm font-medium text-slate-900">Sprints • CI/CD</div>
              </div>
            </div>
          </div>

          <aside className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700">What we value</h3>
            <ul className="mt-3 space-y-3 text-slate-600">
              <li>Pragmatic engineering</li>
              <li>Clear communication</li>
              <li>Product thinking</li>
              <li>Long-term maintainability</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Tech stack */}
      <section className="bg-white border-t border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-lg font-semibold text-slate-900">Tech stack & tools</h3>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">We choose battle-tested tools that accelerate development while keeping long-term costs low.</p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {tech.map((t) => (
              <div key={t} className="flex items-center gap-3 bg-slate-50 border border-slate-100 px-3 py-2 rounded-md">
                <div className="w-9 h-9 rounded-md bg-white border flex items-center justify-center text-xs font-semibold text-slate-700">
                  {t.split(" ").map((s) => s[0]).slice(0, 2).join("")}
                </div>
                <div className="text-sm text-slate-700">{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
        <h3 className="text-xl font-semibold text-slate-900">Meet the team</h3>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl">Small, focused team — big impact. Click to view profiles.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {team.map((m) => (
            <article key={m.email} className="bg-white border border-slate-100 rounded-xl p-6 flex items-center gap-4 shadow-sm">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                  {m.avatarLabel}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">{m.name}</h4>
                    <div className="text-sm text-slate-500 mt-1">{m.role}</div>
                  </div>

                  <div className="flex items-center gap-2">
                    <a href={m.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-100 text-xs font-medium hover:bg-slate-50">LinkedIn</a>
                    <a href={m.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-100 text-xs font-medium hover:bg-slate-50">GitHub</a>
                    {m.portfolio && (
                      <a href={m.portfolio} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-100 text-xs font-medium hover:bg-slate-50">Portfolio</a>
                    )}
                  </div>
                </div>

                <div className="mt-3 text-sm text-slate-500">
                  <div>Email: <a className="text-slate-700 underline" href={`mailto:${m.email}`}>{m.email}</a></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-50 to-pink-50 p-6 border border-transparent shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-semibold text-slate-900">Ready to start your project?</h4>
              <p className="mt-1 text-sm text-slate-600">Book a free consultation or send us a message — we typically reply within 12 hours.</p>
            </div>

            <div className="flex gap-3">
              <Link href="/contact" className="inline-flex items-center px-5 py-3 rounded-md bg-indigo-700 text-white font-semibold">Contact us</Link>
              <a href="mailto:amar.tiwari.8355@gmail.com" className="inline-flex items-center px-5 py-3 rounded-md border border-slate-100">Email Amar</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

