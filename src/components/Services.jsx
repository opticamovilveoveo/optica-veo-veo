import { Eye, Sun, Zap, Sparkles } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Eye,
      title: 'Lentes de Receta',
      description: 'Graduación exacta con los mejores materiales. Diseños exclusivos y modernos para todos los estilos.',
      color: 'olive-700'
    },
    {
      icon: Sun,
      title: 'Lentes de Sol',
      description: 'Protección UV 100% con diseños premium. Cristales polarizados para máxima comodidad visual.',
      color: 'gold'
    },
    {
      icon: Sparkles,
      title: 'Lentes de Contacto',
      description: 'Amplia variedad de marcas de calidad. Asesoramiento personalizado para el mejor ajuste y confort.',
      color: 'olive-700'
    },
    {
      icon: Zap,
      title: 'Accesorios Premium',
      description: 'Estuches exclusivos, soluciones especializadas y limpadores profesionales. Todo para cuidar tus lentes.',
      color: 'gold'
    }
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-olive-700 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-lg text-olive-700/70 font-inter max-w-2xl mx-auto">
            Ofrecemos una amplia variedad de productos y servicios para cuidar tu visión con los mejores estándares de calidad y profesionalismo
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-ivory/50 p-8 rounded-lg hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-gold/20 animate-slideUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-14 h-14 bg-${service.color}/10 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon size={28} className={`text-${service.color}`} />
                </div>

                <h3 className="font-cormorant text-xl font-bold text-olive-700 mb-3">
                  {service.title}
                </h3>

                <p className="text-olive-700/70 font-inter text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 pt-6 border-t border-olive-700/10">
                  <a href="#contact" className="text-gold font-semibold text-sm hover:text-olive-700 transition-colors inline-flex items-center group/link">
                    Más información
                    <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-20 bg-gradient-to-r from-olive-700 to-olive-700/80 rounded-2xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-gold/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <h3 className="font-cormorant text-3xl md:text-4xl font-bold text-ivory mb-4 relative z-10">
            ¿Necesitás asesoramiento profesional?
          </h3>
          
          <p className="text-ivory/80 font-inter text-lg mb-8 max-w-2xl mx-auto relative z-10">
            Nuestro equipo especializado está listo para ayudarte a encontrar la solución perfecta para tu visión.
          </p>

          <a
            href="https://wa.me/542634556989?text=Hola%20VEO%20VEO,%20necesito%20asesoramiento%20profesional"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-gold text-olive-700 font-semibold rounded-lg hover:bg-ivory transition-all relative z-10"
          >
            Contactar Ahora
          </a>
        </div>
      </div>
    </section>
  )
}