"use client"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-gradient-to-r from-background via-[#1a2332] to-background border-t border-primary/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-center">
          <p className="text-foreground/70 text-sm">
            Developed by <span className="font-semibold text-primary mx-1">Amar Tiwari</span> &{" "}
            <span className="font-semibold text-primary mx-1">Nitrajsinh Solanki</span>
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary/20 pt-8 flex flex-col sm:flex-row items-center justify-between">
        <p className="text-foreground/50 text-sm">© {currentYear} SoftVibe Services. All rights reserved.</p>
        <div className="flex gap-6 mt-4 sm:mt-0">
          
        </div>
      </div>
    </footer>
  )
}
