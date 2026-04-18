import { useState, useEffect } from 'react'
import type { Product } from '../data/products'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useCart } from '../context/CartContext'
import { getAllProducts } from '../api/products'

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'newest'

function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const { addToCart, openDrawer } = useCart()

  // Filter states
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [showNewOnly, setShowNewOnly] = useState<boolean>(false)
  const [minPrice, setMinPrice] = useState<string>('')
  const [maxPrice, setMaxPrice] = useState<string>('')
  const [search, setSearch] = useState<string>('')
  const [searchInput, setSearchInput] = useState<string>('')
  const [sortBy, setSortBy] = useState<SortOption>('default')
  const [showFilters, setShowFilters] = useState<boolean>(false)

  const categories = ['All', "Men's Wear", "Women's Wear", 'Accessories', 'Footwear']

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const data = await getAllProducts({
        category: activeCategory === 'All' ? undefined : activeCategory,
        isNew: showNewOnly ? true : undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        search: search || undefined,
      })

      // Sort on frontend
      const sorted = [...data].sort((a, b) => {
        const aPrice = (a as any).discountPrice || (a as any).originalPrice
        const bPrice = (b as any).discountPrice || (b as any).originalPrice
        if (sortBy === 'price-asc') return aPrice - bPrice
        if (sortBy === 'price-desc') return bPrice - aPrice
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
        return 0
      })

      setProducts(sorted)
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [activeCategory, showNewOnly, minPrice, maxPrice, search, sortBy])

  const handleSearch = () => {
    setSearch(searchInput)
  }

  const handleResetFilters = () => {
    setActiveCategory('All')
    setShowNewOnly(false)
    setMinPrice('')
    setMaxPrice('')
    setSearch('')
    setSearchInput('')
    setSortBy('default')
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <div className="px-10 py-16">

        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Browse</p>
            <h1 className="text-4xl font-bold">Shop All</h1>
          </div>
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex gap-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Search products..."
                className="bg-gray-900 border border-gray-700 text-white px-4 py-2 text-sm outline-none focus:border-gray-400 rounded w-48"
              />
              <button
                onClick={handleSearch}
                className="bg-white text-black px-4 py-2 text-sm font-semibold hover:bg-gray-200 transition"
              >
                🔍
              </button>
            </div>
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`border px-4 py-2 text-sm uppercase tracking-widest transition
                ${showFilters ? 'bg-white text-black border-white' : 'border-gray-700 text-gray-400 hover:border-white'}`}
            >
              Filters {showFilters ? '▲' : '▼'}
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-8 flex flex-wrap gap-8">

            {/* Category */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-1 text-sm border transition
                      ${activeCategory === cat
                        ? 'bg-white text-black border-white'
                        : 'border-gray-700 text-gray-400 hover:border-gray-400'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Price Range</p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min $"
                  className="bg-gray-800 border border-gray-700 text-white px-3 py-1 text-sm outline-none focus:border-gray-400 rounded w-24"
                />
                <span className="text-gray-600">—</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max $"
                  className="bg-gray-800 border border-gray-700 text-white px-3 py-1 text-sm outline-none focus:border-gray-400 rounded w-24"
                />
              </div>
            </div>

            {/* New Arrivals */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Arrivals</p>
              <button
                onClick={() => setShowNewOnly(!showNewOnly)}
                className={`px-4 py-1 text-sm border transition
                  ${showNewOnly
                    ? 'bg-white text-black border-white'
                    : 'border-gray-700 text-gray-400 hover:border-gray-400'}`}
              >
                New Only
              </button>
            </div>

            {/* Sort */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Sort By</p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-gray-800 border border-gray-700 text-white px-3 py-1 text-sm outline-none focus:border-gray-400 rounded"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">New Arrivals First</option>
              </select>
            </div>

            {/* Reset */}
            <div className="flex items-end">
              <button
                onClick={handleResetFilters}
                className="border border-red-800 text-red-400 px-4 py-1 text-sm hover:bg-red-900 transition"
              >
                Reset Filters
              </button>
            </div>

          </div>
        )}

        {/* Active Filters Summary */}
        {(activeCategory !== 'All' || showNewOnly || minPrice || maxPrice || search) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeCategory !== 'All' && (
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                {activeCategory}
                <button onClick={() => setActiveCategory('All')} className="hover:text-white">✕</button>
              </span>
            )}
            {showNewOnly && (
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                New Only
                <button onClick={() => setShowNewOnly(false)} className="hover:text-white">✕</button>
              </span>
            )}
            {minPrice && (
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                Min ${minPrice}
                <button onClick={() => setMinPrice('')} className="hover:text-white">✕</button>
              </span>
            )}
            {maxPrice && (
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                Max ${maxPrice}
                <button onClick={() => setMaxPrice('')} className="hover:text-white">✕</button>
              </span>
            )}
            {search && (
              <span className="bg-gray-800 text-gray-300 text-xs px-3 py-1 rounded-full flex items-center gap-2">
                "{search}"
                <button onClick={() => { setSearch(''); setSearchInput('') }} className="hover:text-white">✕</button>
              </span>
            )}
          </div>
        )}

        {/* Products */}
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <p className="text-gray-500 tracking-widest uppercase text-sm">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <span className="text-6xl">🔍</span>
            <p className="text-gray-500 text-lg">No products found</p>
            <button
              onClick={handleResetFilters}
              className="border border-gray-700 px-6 py-2 text-sm uppercase tracking-widest hover:border-white transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product: Product) => (
              <div
                key={product.id}
                onClick={async () => {
                  await addToCart(product)
                  openDrawer()
                }}
                className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-500 transition cursor-pointer"
              >
                <div className="flex items-center justify-center bg-gray-800 h-48 text-7xl">
                  {product.image}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 uppercase tracking-widest">{product.category}</span>
                    {product.isNew && (
                      <span className="text-xs bg-white text-black px-2 py-1 font-semibold">NEW</span>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold mb-1">{product.name}</h3>
                  <p className="text-gray-400">
                    {(product as any).discountPrice ? (
                      <>
                        <span className="line-through text-gray-600 mr-2">${(product as any).originalPrice}</span>
                        <span className="text-white">${(product as any).discountPrice}</span>
                      </>
                    ) : (
                      <span>${(product as any).originalPrice}</span>
                    )}
                  </p>
                  <div className="mt-4 w-full border border-gray-700 text-sm py-2 text-center text-gray-400">
                    Add to Cart
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  )
}

export default Shop