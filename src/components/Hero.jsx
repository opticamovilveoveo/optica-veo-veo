import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-gradient-to-b from-ivory via-ivory to-ivory/95 flex items-center overflow-hidden pt-20">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-olive-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-slideUp">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-gold/10 text-gold font-inter font-semibold text-sm rounded-full">
                ✨ Premium & Confiable
              </span>
            </div>

            <h1 className="font-cormorant text-5xl md:text-6xl lg:text-7xl font-bold text-olive-700 mb-6 leading-tight">
              Ver bien es tener las
              <span className="text-gold"> mismas oportunidades</span>
            </h1>

            <p className="text-lg md:text-xl text-olive-700/80 mb-8 font-inter leading-relaxed max-w-lg">
              Bienvenido a <span className="font-semibold text-olive-700">Óptica VEO VEO</span>, tu óptica móvil de confianza en la Zona Este de Mendoza. Contamos con los mejores productos y profesionales para cuidar tu visión.
            </p>

            <p className="text-base text-gold font-semibold mb-8 font-inter">
              📞 Atención 24 horas con cita previa
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/542634556989?text=Hola%20VEO%20VEO,%20me%20gustaría%20solicitar%20una%20cita"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2 group"
              >
                Agendar Cita
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#catalog"
                className="btn-secondary flex items-center justify-center gap-2"
              >
                Ver Catálogo
              </a>
            </div>

            {/* Datos rápidos */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-12 border-t border-olive-700/10">
              <div>
                <p className="font-cormorant text-3xl font-bold text-gold">100%</p>
                <p className="text-sm text-olive-700 font-inter">Originales</p>
              </div>
              <div>
                <p className="font-cormorant text-3xl font-bold text-gold">24h</p>
                <p className="text-sm text-olive-700 font-inter">Con cita previa</p>
              </div>
              <div>
                <p className="font-cormorant text-3xl font-bold text-gold">4+</p>
                <p className="text-sm text-olive-700 font-inter">Líneas de productos</p>
              </div>
            </div>
          </div>

          {/* Right - Image/Illustration */}
          <div className="relative h-96 md:h-full hidden md:flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Geometric shape background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-olive-700/10 rounded-3xl transform rotate-6"></div>
              
              {/* Main illustration area */}
              <div className="absolute inset-4 bg-white rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-full flex items-center justify-center">
                  {/* Glasses illustration */}
                  <div className="relative">
                    <svg className="w-48 h-48 text-olive-700" viewBox="0 0 200 120" fill="none">
                      {/* Left frame */}
                      <circle cx="50" cy="60" r="35" stroke="currentColor" strokeWidth="3" />
                      {/* Right frame */}
                      <circle cx="150" cy="60" r="35" stroke="currentColor" strokeWidth="3" />
                      {/* Bridge */}
                      <line x1="85" y1="60" x2="115" y2="60" stroke="currentColor" strokeWidth="3" />
                      {/* Left temple */}
                      <path d="M 15 70 Q 10 90 15 100" stroke="currentColor" strokeWidth="3" fill="none" />
                      {/* Right temple */}
                      <path d="M 185 70 Q 190 90 185 100" stroke="currentColor" strokeWidth="3" fill="none" />
                      {/* Shine effects */}
                      <circle cx="40" cy="50" r="8" fill="currentColor" opacity="0.3" />
                      <circle cx="140" cy="50" r="8" fill="currentColor" opacity="0.3" />
                    </svg>
                    
                    <div className="absolute -top-8 -right-8 w-20 h-20 bg-gold/30 rounded-full blur-lg"></div>
                    <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-olive-700/20 rounded-full blur-lg"></div>
                  </div>
                </div>
              </div>

              {/* Accent box */}
              <div className="absolute -bottom-4 -right-4 bg-gold text-white p-4 rounded-lg shadow-lg transform -rotate-3">
                <p className="font-cormorant text-xl font-bold">Premium</p>
                <p className="text-xs font-inter">Diseño Exclusivo</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"></div>
    </section>
  )
}
