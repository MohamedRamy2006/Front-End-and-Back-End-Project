import { useParams, Link } from 'react-router-dom'
import { products, type Product } from '../data/products'
import { useCart } from '../context/CartContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const product: Product | undefined = products.find(
    (p: Product) => p.id === Number(id)
  )
  const { addToCart } = useCart()
  if (!product) {
    return (
      <div>
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-screen gap-6">
          <span className="text-7xl">❌</span>
          <p className="text-gray-500 text-lg">Product not found</p>
          <Link to="/shop">
            <button className="bg-white text-black px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition">
              Back to Shop
            </button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }
  return (
    <div>
      <Navbar />
      <div className="px-10 py-16 min-h-screen">
        <Link to="/shop">
          <button className="text-gray-500 hover:text-white transition text-sm uppercase tracking-widest mb-10 flex items-center gap-2">
            ← Back to Shop
          </button>
        </Link>
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex items-center justify-center bg-gray-900 border border-gray-800 rounded-lg w-full lg:w-1/2 h-96 text-9xl">
            {product.image}
          </div>
          <div className="flex flex-col justify-center flex-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm text-gray-500 uppercase tracking-widest">{product.category}</span>
              {product.isNew && (
                <span className="text-xs bg-white text-black px-2 py-1 font-semibold">NEW</span>
              )}
            </div>
            <h1 className="text-5xl font-bold mb-4">{product.name}</h1>
            <p className="text-3xl text-gray-300 mb-6">${product.price}</p>
            <p className="text-gray-500 leading-relaxed mb-8">
              A premium piece from our latest collection. Crafted with high quality materials
              and designed for those who value both style and comfort. Perfect for any occasion.
            </p>
            <div className="mb-8">
              <p className="text-sm uppercase tracking-widest text-gray-500 mb-3">Select Size</p>
              <div className="flex gap-3">
                {['XS', 'S', 'M', 'L', 'XL'].map((size: string) => (
                  <button
                    key={size}
                    className="border border-gray-700 px-4 py-2 text-sm hover:border-white hover:text-white transition"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-white text-black py-4 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition"
              >
                Add to Cart
              </button>
              <Link to="/cart">
                <button className="border border-gray-700 px-8 py-4 text-sm uppercase tracking-widest hover:border-white transition">
                  View Cart
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
export default ProductDetail