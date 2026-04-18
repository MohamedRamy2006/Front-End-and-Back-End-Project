import { useState } from 'react'
import { useCart } from '../context/CartContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createPaymentIntent } from '../api/payment'
import CheckoutModal from '../components/CheckoutModal'
import DeleteConfirmModal from '../components/DeleteConfirmModal'
import Toast from '../components/Toast'

function Cart() {
  const { user, isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const { cartItems, removeFromCart, getTotalPrice, getTotalItems, clearCart, updateQuantity } = useCart()
  const [clientSecret, setClientSecret] = useState<string>('')
  const [showModal, setShowModal] = useState<boolean>(false)
  const [itemToDelete, setItemToDelete] = useState<string | null>(null)
  const [showToast, setShowToast] = useState<boolean>(false)

  const handleCheckout = async () => {
    if (!isLoggedIn || !user) {
      navigate('/login')
      return
    }
    try {
      const secret = await createPaymentIntent(
        user.id,
        cartItems.map((item) => ({
          name: item.product.name,
          image: item.product.image,
          // ✅ CHANGED: use discountPrice if available, otherwise originalPrice
          price: (item.product as any).discountPrice || (item.product as any).originalPrice,
          quantity: item.quantity,
        }))
      )
      setClientSecret(secret)
      setShowModal(true)
    } catch (error: any) {
      console.error('Checkout failed:', error)
    }
  }

  const handlePaymentSuccess = async () => {
    setShowModal(false)
    await clearCart()
    navigate('/orders?success=true')
  }

  return (
    <div>
      <Navbar />

      {new URLSearchParams(window.location.search).get('cancelled') === 'true' && (
        <div className="bg-red-900 border border-red-700 text-red-300 text-sm px-6 py-4 text-center">
          ❌ Payment cancelled. Your cart is still saved.
        </div>
      )}

      <div className="px-10 py-16 min-h-screen">

        {/* Title */}
        <div className="mb-10">
          <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Your</p>
          <h1 className="text-4xl font-bold">Shopping Cart ({getTotalItems()})</h1>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <span className="text-7xl">🛒</span>
            <p className="text-gray-500 text-lg">Your cart is empty</p>
            <Link to="/shop">
              <button className="bg-white text-black px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition">
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-10">

            {/* Cart Items */}
            <div className="flex-1 flex flex-col gap-4">
              {cartItems.map((item) => {
                // ✅ CHANGED: calculate actual price per item
                const actualPrice = (item.product as any).discountPrice || (item.product as any).originalPrice
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-lg p-5"
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex items-center justify-center bg-gray-800 w-16 h-16 rounded-lg text-3xl">
                        {item.product.image}
                      </div>
                      <div>
                        <h3 className="font-semibold">{item.product.name}</h3>
                        <p className="text-sm text-gray-500">{item.product.category}</p>
                        {/* ✅ CHANGED: show both prices if discount exists */}
                        {(item.product as any).discountPrice ? (
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-sm line-through text-gray-600">${(item.product as any).originalPrice}</span>
                            <span className="text-sm text-green-400">${(item.product as any).discountPrice}</span>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-400 mt-1">${(item.product as any).originalPrice}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 border border-gray-700 hover:border-white transition flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="w-6 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 border border-gray-700 hover:border-white transition flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>

                      {/* ✅ CHANGED: use actualPrice instead of item.product.price */}
                      <p className="font-bold text-lg">${actualPrice * item.quantity}</p>

                      <button
                        onClick={() => setItemToDelete(item.id)}
                        className="text-gray-500 hover:text-red-400 transition text-sm uppercase tracking-widest"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-80 bg-gray-900 border border-gray-800 rounded-lg p-6 h-fit">
              <h2 className="text-lg font-bold uppercase tracking-widest mb-6">Order Summary</h2>
              <div className="flex flex-col gap-3 text-sm text-gray-400 mb-6">
                <div className="flex justify-between">
                  <span>Items ({getTotalItems()})</span>
                  <span>${getTotalPrice()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-400">Free</span>
                </div>
                <div className="border-t border-gray-700 pt-3 flex justify-between text-white font-bold text-base">
                  <span>Total</span>
                  <span>${getTotalPrice()}</span>
                </div>
              </div>
              <button
                onClick={handleCheckout}
                className="w-full bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition"
              >
                Checkout
              </button>
              <Link to="/shop">
                <button className="w-full mt-3 border border-gray-700 text-sm py-3 uppercase tracking-widest hover:border-gray-400 transition">
                  Continue Shopping
                </button>
              </Link>
            </div>

          </div>
        )}
      </div>

      {/* Stripe Modal */}
      {showModal && clientSecret && (
        <CheckoutModal
          clientSecret={clientSecret}
          onSuccess={handlePaymentSuccess}
          onClose={() => setShowModal(false)}
          totalPrice={getTotalPrice()}
        />
      )}

      {/* Delete Confirm Modal */}
      {itemToDelete && (
        <DeleteConfirmModal
          onConfirm={async () => {
            await removeFromCart(itemToDelete)
            setItemToDelete(null)
            setShowToast(true)
          }}
          onCancel={() => setItemToDelete(null)}
        />
      )}

      {/* Toast */}
      {showToast && (
        <Toast
          message="Item removed from cart!"
          onClose={() => setShowToast(false)}
        />
      )}

      <Footer />
    </div>
  )
}

export default Cart