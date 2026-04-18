import { useState, useEffect } from 'react'
import { getOrders, type Order } from '../api/orders'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { Link, useNavigate } from 'react-router-dom'

function Orders() {
  const { user, isLoggedIn } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {

    console.log('user'  , user);
    console.log('userId'  , user?.id);
    
    if (!isLoggedIn || !user) {
      navigate('/login')
      return
    }
      getOrders(user.id)
    

    const params = new URLSearchParams(window.location.search)
    if (params.get('success')) {
      alert('Payment successful! Your order has been placed.')
    } else if (params.get('canceled')) {
      alert('Payment canceled. You can try again from your cart.')
    }
    getOrders(user.id)
      .then((data) => setOrders(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false))
  }, [isLoggedIn, user])

  return (
    <div>
      <Navbar />
      {new URLSearchParams(window.location.search).get('success') === 'true' && (
        <div className="bg-green-900 border border-green-700 text-green-300 text-sm px-6 py-4 text-center">
          ✅ Payment successful! Your order has been placed.
        </div>
    )}  
      <div className="px-10 py-16 min-h-screen">

        {/* Title */}
        <div className="mb-10">
          <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Your</p>
          <h1 className="text-4xl font-bold">Orders</h1>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <p className="text-gray-500 tracking-widest uppercase text-sm">Loading orders...</p>
          </div>

        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <span className="text-7xl">📦</span>
            <p className="text-gray-500 text-lg">No orders yet</p>
            <Link to="/shop">
              <button className="bg-white text-black px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition">
                Start Shopping
              </button>
            </Link>
          </div>

        ) : (
          <div className="flex flex-col gap-6">
            {orders.map((order: Order) => (
              <div
                key={order.id}
                className="bg-gray-900 border border-gray-800 rounded-lg p-6"
              >
                {/* Order Header */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Order ID</p>
                    <p className="text-sm font-mono">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Date</p>
                    <p className="text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Status</p>
                    <span className={`text-xs px-3 py-1 font-semibold uppercase tracking-widest
                      ${order.status === 'pending' ? 'bg-yellow-900 text-yellow-300' : ''}
                      ${order.status === 'shipped' ? 'bg-blue-900 text-blue-300' : ''}
                      ${order.status === 'delivered' ? 'bg-green-900 text-green-300' : ''}
                    `}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total</p>
                    <p className="text-lg font-bold">${order.totalPrice}</p>
                  </div>
                </div>

                {/* Order Items */}
                <div className="border-t border-gray-800 pt-4 flex flex-col gap-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-2xl">{item.productImage}</span>
                        <div>
                          <p className="text-sm font-semibold">{item.productName}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400">${item.price * item.quantity}</p>
                    </div>
                  ))}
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

export default Orders