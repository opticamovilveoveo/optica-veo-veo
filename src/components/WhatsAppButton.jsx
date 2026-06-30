import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/542634556989?text=Hola%20VEO%20VEO,%20necesito%20ayuda"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      title="Contactar por WhatsApp"
    >
      <MessageCircle size={24} />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-olive-700 text-white px-4 py-2 rounded-lg text-sm font-inter whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Contactanos por WhatsApp
      </span>

      {/* Pulse animation */}
      <span className="absolute inset-0 bg-green-500 rounded-full animate-pulse opacity-75"></span>
    </a>
  )
}
