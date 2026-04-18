import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

function CartDrawer() {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, getTotalItems, closeDrawer } = useCart()
  const navigate = useNavigate()

  const handleViewFullCart = () => {
    closeDrawer()
    navigate('/cart')
  }

  return (
    <div className="fixed top-0 right-0 h-full w-96 bg-gray-900 border-l border-gray-700 z-50 flex flex-col shadow-2xl">

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gray-800">
        <h2 className="text-lg font-bold uppercase tracking-widest">
          Cart ({getTotalItems()})
        </h2>
        <button
          onClick={closeDrawer}
          className="text-gray-500 hover:text-white transition text-xl"
        >
          ✕
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4">
            <span className="text-6xl">🛒</span>
            <p className="text-gray-500 text-sm">Your cart is empty</p>
          </div>
        ) : (
          cartItems.map((item) => {
            const actualPrice = (item.product as any).discountPrice || (item.product as any).originalPrice
            return (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-gray-800 border border-gray-700 rounded-lg p-3"
              >
                <div className="flex items-center justify-center bg-gray-700 w-14 h-14 rounded-lg text-2xl shrink-0">
                  {item.product.image}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold truncate">{item.product.name}</h3>
                  <p className="text-xs text-gray-500">{item.product.category}</p>
                  {(item.product as any).discountPrice ? (
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs line-through text-gray-600">${(item.product as any).originalPrice}</span>
                      <span className="text-xs text-green-400">${(item.product as any).discountPrice}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 mt-1">${(item.product as any).originalPrice}</p>
                  )}
                </div>

                <div className="flex flex-col items-end gap-2">
                  <p className="text-sm font-bold">${actualPrice * item.quantity}</p>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 border border-gray-700 hover:border-white transition text-xs flex items-center justify-center"
                    >
                      −
                    </button>
                    <span className="text-xs w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 border border-gray-700 hover:border-white transition text-xs flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-xs text-gray-600 hover:text-red-400 transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Footer */}
      {cartItems.length > 0 && (
        <div className="px-6 py-5 border-t border-gray-800">
          <div className="flex justify-between text-sm mb-4">
            <span className="text-gray-400 uppercase tracking-widest">Total</span>
            <span className="font-bold text-lg">${getTotalPrice()}</span>
          </div>
          <button
            onClick={handleViewFullCart}
            className="w-full bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition mb-3"
          >
            View Full Cart & Checkout
          </button>
          <button
            onClick={closeDrawer}
            className="w-full border border-gray-700 text-sm py-3 uppercase tracking-widest hover:border-white transition"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  )
}

export default CartDrawer