import { Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    empresa: [
      { name: 'Sobre Nosotros', href: '#' },
      { name: 'Servicios', href: '#services' },
      { name: 'Catálogo', href: '#catalog' },
      { name: 'Blog', href: '#' }
    ],
    legal: [
      { name: 'Términos y Condiciones', href: '#' },
      { name: 'Política de Privacidad', href: '#' },
      { name: 'Política de Cambios', href: '#' }
    ],
    contacto: [
      { name: 'WhatsApp', href: 'https://wa.me/542634556989' },
      { name: 'Email', href: 'mailto:info@opticaveoveo.com' },
      { name: 'Instagram', href: 'https://instagram.com/optica_veo_veo' },
      { name: 'Facebook', href: 'https://facebook.com/opticaveoveo' }
    ]
  }

  return (
    <footer className="bg-olive-700 text-ivory">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
                <span className="text-olive-700 font-cormorant text-2xl font-bold">V</span>
              </div>
              <div className="flex flex-col">
                <span className="font-cormorant text-lg font-bold">VEO VEO</span>
                <span className="text-xs text-gold font-semibold">Tu Óptica Móvil</span>
              </div>
            </div>
            <p className="text-ivory/70 font-inter text-sm leading-relaxed mt-4">
              Ver bien es tener las mismas oportunidades. Cuidamos tu visión con los mejores productos y servicios.
            </p>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-cormorant font-bold text-lg mb-6 text-gold">Empresa</h4>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-ivory/70 hover:text-gold transition-colors font-inter text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-cormorant font-bold text-lg mb-6 text-gold">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-ivory/70 hover:text-gold transition-colors font-inter text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="lg:col-span-2">
            <h4 className="font-cormorant font-bold text-lg mb-6 text-gold">Contacto</h4>
            <div className="space-y-3">
              <div>
                <p className="text-ivory/70 font-inter text-sm">📍 Zona Este, Mendoza</p>
              </div>
              <div>
                <p className="text-ivory/70 font-inter text-sm">🕐 Atención 24 horas con cita previa</p>
              </div>
              <div className="space-y-2 pt-4">
                {footerLinks.contacto.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-block text-gold hover:text-ivory transition-colors font-inter text-sm mr-4"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent mb-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-ivory/70 font-inter text-sm">
            © {currentYear} Óptica VEO VEO. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-1 mt-4 md:mt-0 text-ivory/70 font-inter text-sm">
            Hecho con <Heart size={16} className="text-gold fill-gold" /> en Mendoza, Argentina
          </div>

          {/* Tech Stack */}
          <div className="text-ivory/50 font-inter text-xs mt-4 md:mt-0">
            React + Vite + Tailwind CSS
          </div>
        </div>
      </div>
    </footer>
  )
}
