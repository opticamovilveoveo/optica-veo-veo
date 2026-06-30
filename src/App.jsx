import { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Catalog from './components/Catalog'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="h-12 w-12 rounded-full border-4 border-gold border-t-olive-700"></div>
          </div>
          <p className="mt-4 text-olive-700 font-cormorant text-lg">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>Óptica VEO VEO | Tu Óptica Móvil de Confianza</title>
        <meta name="description" content="Óptica VEO VEO - Tu Óptica Móvil de Confianza en la Zona Este de Mendoza. Lentes de receta, sol, contacto y accesorios. Atención 24 horas con cita previa." />
        <meta name="keywords" content="óptica, lentes, receta, sol, contacto, Mendoza, móvil" />
      </Helmet>

      <div className="min-h-screen bg-ivory">
        <Navbar />
        <Hero />
        <Services />
        <Catalog />
        <Contact />
        <Footer />
        <WhatsAppButton />
      </div>
    </>
  )
}
