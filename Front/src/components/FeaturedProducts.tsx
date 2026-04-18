import { useState, useEffect } from 'react'
import { getAllProducts } from '../api/products'
import type { Product } from '../data/products'
import { useCart } from '../context/CartContext'

function ProductCard({ id, name, price, image, category, isNew }: Product) {
  const { addToCart } = useCart()

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-500 transition cursor-pointer">
      <div className="flex items-center justify-center bg-gray-800 h-48 text-7xl">
        {image}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-500 uppercase tracking-widest">{category}</span>
          {isNew && (
            <span className="text-xs bg-white text-black px-2 py-1 font-semibold">NEW</span>
          )}
        </div>
        <h3 className="text-sm font-semibold mb-1">{name}</h3>
        <p className="text-gray-400">${price}</p>
        <button
          onClick={() => addToCart({ id, name, price, image, category, isNew })}
          className="mt-4 w-full border border-gray-700 text-sm py-2 hover:bg-white hover:text-black transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts()
        setProducts(data.slice(0, 4))
      } catch (error) {
        console.error('Failed to fetch products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  return (
    <section className="px-10 py-20 border-b border-gray-800">
      <div className="text-center mb-12">
        <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Hand Picked</p>
        <h2 className="text-4xl font-bold">Featured Products</h2>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <p className="text-gray-500 tracking-widest uppercase text-sm">Loading...</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default FeaturedProducts