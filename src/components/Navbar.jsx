import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Inicio', href: '#hero' },
    { name: 'Servicios', href: '#services' },
    { name: 'Catálogo', href: '#catalog' },
    { name: 'Contacto', href: '#contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md border-b border-olive-700/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-olive-700 to-gold rounded-lg flex items-center justify-center">
                <span className="text-ivory font-cormorant text-2xl font-bold">V</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-cormorant text-olive-700 font-bold text-lg">VEO VEO</span>
                <span className="text-xs text-gold font-inter font-semibold">Tu Óptica Móvil</span>
              </div>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-olive-700 hover:text-gold font-inter font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/542634556989"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Contactar
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-olive-700 hover:text-gold"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 animate-slideUp">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-2 text-olive-700 hover:bg-gold/10 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/542634556989"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-2 btn-primary text-center"
            >
              Contactar
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
