import { useState, useEffect } from 'react'
import { Heart, ShoppingBag } from 'lucide-react'

export default function Catalog() {
  const [catalog, setCatalog] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [filteredProducts, setFilteredProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const catalogData = [
      {
        id: 1,
        name: 'Lentes Graduados Aviador',
        category: 'lentes-receta',
        price: '$2,500',
        image: '👓',
        description: 'Diseño clásico aviador con montura de titanio.',
        brand: 'VEO VEO Premium'
      },
      {
        id: 2,
        name: 'Lentes de Sol Polarizados',
        category: 'lentes-sol',
        price: '$3,200',
        image: '😎',
        description: 'Protección UV 100% con filtro polarizado.',
        brand: 'VEO VEO Collection'
      },
      {
        id: 3,
        name: 'Lentes de Contacto Diarias',
        category: 'lentes-contacto',
        price: '$1,800',
        image: '✨',
        description: 'Comodidad máxima por 30 pares.',
        brand: 'Premium Comfort'
      },
      {
        id: 4,
        name: 'Estuche Premium',
        category: 'accesorios',
        price: '$450',
        image: '📦',
        description: 'Protección completa para tus lentes.',
        brand: 'VEO VEO'
      },
      {
        id: 5,
        name: 'Lentes Cat Eye',
        category: 'lentes-receta',
        price: '$2,800',
        image: '👓',
        description: 'Estilo retro con montura acetato.',
        brand: 'VEO VEO Premium'
      },
      {
        id: 6,
        name: 'Lentes de Sol Espejo',
        category: 'lentes-sol',
        price: '$3,500',
        image: '😎',
        description: 'Lentes con cristal espejo deportivo.',
        brand: 'VEO VEO Sport'
      },
      {
        id: 7,
        name: 'Pack Soluciones',
        category: 'accesorios',
        price: '$350',
        image: '💧',
        description: 'Kit completo de cuidado para lentes.',
        brand: 'VEO VEO Care'
      },
      {
        id: 8,
        name: 'Lentes de Contacto Mensuales',
        category: 'lentes-contacto',
        price: '$2,100',
        image: '✨',
        description: 'Comodidad y claridad todo el mes.',
        brand: 'Premium Vision'
      },
      {
        id: 9,
        name: 'Lentes Ovalados',
        category: 'lentes-receta',
        price: '$2,400',
        image: '👓',
        description: 'Forma versátil que combina con todos.',
        brand: 'VEO VEO Classic'
      },
      {
        id: 10,
        name: 'Lentes Deportivos',
        category: 'lentes-sol',
        price: '$4,000',
        image: '⛹️',
        description: 'Resistentes y seguras para actividades.',
        brand: 'VEO VEO Sport'
      },
      {
        id: 11,
        name: 'Paño de Microfibra',
        category: 'accesorios',
        price: '$120',
        image: '🧣',
        description: 'Limpieza sin rayar tus lentes.',
        brand: 'VEO VEO'
      },
      {
        id: 12,
        name: 'Lentes de Contacto Tóricos',
        category: 'lentes-contacto',
        price: '$2,400',
        image: '✨',
        description: 'Especiales para astigmatismo.',
        brand: 'Premium Toric'
      }
    ]

    setCatalog(catalogData)
    setFilteredProducts(catalogData)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (selectedCategory === 'todos') {
      setFilteredProducts(catalog)
    } else {
      setFilteredProducts(catalog.filter(product => product.category === selectedCategory))
    }
  }, [selectedCategory, catalog])

  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'lentes-receta', name: 'Lentes de Receta' },
    { id: 'lentes-sol', name: 'Lentes de Sol' },
    { id: 'lentes-contacto', name: 'Lentes de Contacto' },
    { id: 'accesorios', name: 'Accesorios' }
  ]

  return (
    <section id="catalog" className="py-20 md:py-32 bg-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-olive-700 mb-4">
            Nuestro Catálogo
          </h2>
          <p className="text-lg text-olive-700/70 font-inter max-w-2xl mx-auto">
            Descubrí nuestra colección premium de lentes y accesorios, seleccionados especialmente para vos
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12 md:mb-16">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-inter font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-olive-700 text-ivory'
                  : 'bg-white text-olive-700 border-2 border-olive-700/20 hover:border-olive-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-olive-700 font-inter">Cargando catálogo...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 card-hover group"
                style={{ animation: `slideUp 0.5s ease-out ${index * 50}ms both` }}
              >
                {/* Image Area */}
                <div className="relative h-64 bg-gradient-to-br from-ivory to-ivory/80 flex items-center justify-center overflow-hidden">
                  <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
                    {product.image}
                  </div>
                  
                  {/* Heart Button */}
                  <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-md hover:bg-gold hover:text-white transition-all flex items-center justify-center">
                    <Heart size={20} className="hover:fill-current" />
                  </button>

                  {/* Brand Badge */}
                  <div className="absolute top-4 left-4 bg-gold/90 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {product.brand}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p className="text-xs text-gold font-semibold uppercase tracking-wider mb-2">
                    {categories.find(c => c.id === product.category)?.name}
                  </p>

                  <h3 className="font-cormorant text-lg font-bold text-olive-700 mb-2 line-clamp-2">
                    {product.name}
                  </h3>

                  <p className="text-sm text-olive-700/70 font-inter mb-4">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between pt-4 border-t border-ivory">
                    <span className="font-cormorant text-2xl font-bold text-gold">
                      {product.price}
                    </span>
                    <a
                      href={`https://wa.me/542634556989?text=Hola,%20me%20interesa%20${encodeURIComponent(product.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-olive-700 text-ivory rounded-lg flex items-center justify-center hover:bg-gold transition-colors"
                    >
                      <ShoppingBag size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* No results */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-olive-700 font-inter text-lg">
              No hay productos en esta categoría
            </p>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-olive-700/70 font-inter mb-6">
            ¿No encontraste lo que buscas? Consultanos por productos especiales
          </p>
          <a
            href="https://wa.me/542634556989"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Realizar Consulta
          </a>
        </div>
      </div>
    </section>
  )
}
