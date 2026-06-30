import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    
    setTimeout(() => {
      setStatus('sent')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    }, 1500)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'WhatsApp',
      value: '+54 9 263 455 6989',
      action: 'https://wa.me/542634556989'
    },
    {
      icon: MapPin,
      title: 'Ubicación',
      value: 'Zona Este, Mendoza',
      action: '#map'
    },
    {
      icon: Clock,
      title: 'Horario',
      value: '24 horas con cita previa',
      action: '#'
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'op.veoveo@gmail.com',
      action: 'mailto:op.veoveo@gmail.com'
    }
  ]

  return (
    <section id="contact" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-gold/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-olive-700/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-olive-700 mb-4">
            Contactanos
          </h2>
          <p className="text-lg text-olive-700/70 font-inter max-w-2xl mx-auto">
            Estamos aquí para resolver tus dudas y ofrecerte la mejor atención personalizada
          </p>
        </div>

        {/* Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <a
                  key={index}
                  href={info.action}
                  target={info.action.startsWith('http') ? '_blank' : undefined}
                  rel={info.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-4 p-6 bg-ivory/50 rounded-lg hover:bg-ivory hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-gold group-hover:text-white transition-all">
                    <Icon size={24} className="text-gold group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-cormorant font-bold text-olive-700 text-lg">
                      {info.title}
                    </h4>
                    <p className="text-olive-700/70 font-inter text-sm mt-1">
                      {info.value}
                    </p>
                  </div>
                </a>
              )
            })}

            {/* Social Media */}
            <div className="pt-6 border-t border-olive-700/10">
              <h4 className="font-cormorant font-bold text-olive-700 mb-4">Síguenos en redes</h4>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/optica_veo_veo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-olive-700 text-ivory rounded-lg flex items-center justify-center hover:bg-gold transition-colors font-semibold"
                  title="Instagram"
                >
                  📸
                </a>
                <a
                  href="https://facebook.com/opticaveoveo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-olive-700 text-ivory rounded-lg flex items-center justify-center hover:bg-gold transition-colors font-semibold"
                  title="Facebook"
                >
                  f
                </a>
                <a
                  href="https://wa.me/542634556989"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-olive-700 text-ivory rounded-lg flex items-center justify-center hover:bg-gold transition-colors font-semibold"
                  title="WhatsApp"
                >
                  💬
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-ivory/50 p-8 rounded-lg border border-ivory">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Nombre"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-olive-700/20 rounded-lg font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-olive-700/20 rounded-lg font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Teléfono"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-olive-700/20 rounded-lg font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                />
                <input
                  type="text"
                  name="subject"
                  placeholder="Asunto"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-olive-700/20 rounded-lg font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
                />
              </div>

              <textarea
                name="message"
                placeholder="Mensaje"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                className="w-full px-4 py-3 bg-white border border-olive-700/20 rounded-lg font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all resize-none mb-6"
              ></textarea>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span>{status === 'sending' ? 'Enviando...' : status === 'sent' ? '✓ Enviado' : 'Enviar Mensaje'}</span>
                {status !== 'sending' && <Send size={18} />}
              </button>

              {status === 'sent' && (
                <p className="text-green-600 text-center mt-4 font-inter">
                  ¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}