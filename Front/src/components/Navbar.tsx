import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { getTotalItems } = useCart()
  const { isLoggedIn, handleLogout, user } = useAuth()

  console.log('user in Navbar:', user, 'isLoggedIn:', isLoggedIn);
  

  return (
    <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">
      {/* Logo */}
      <Link to="/">
        <h1 className="text-2xl font-bold tracking-widest uppercase cursor-pointer">Noir</h1>
      </Link>

      {/* Links */}
      <ul className="flex gap-8 text-sm text-gray-400">
        <li className="hover:text-white transition"><Link to="/home">Home</Link></li>
        <li className="hover:text-white transition"><Link to="/shop">Shop</Link></li>
        <li className="hover:text-white transition"><Link to="/cart">Cart</Link></li>
        {isLoggedIn && (
        <li className="hover:text-white transition">
          <Link to="/orders">Orders</Link>
        </li>
      )}
      {isLoggedIn && user ?.role === 'admin' && (
        <li className="hover:text-white transition">
          <Link to="/admin">Admin</Link>
        </li>
      )}
      </ul>

      {/* Icons */}
      <div className="flex gap-5 text-sm text-gray-400 items-center">
        <span className="hover:text-white cursor-pointer transition">🔍</span>
        <Link to="/cart">
          <span className="hover:text-white cursor-pointer transition">🛒 {getTotalItems()}</span>
        </Link>
        {isLoggedIn ? (
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-xs">{user?.email}</span>
            <button
              onClick={handleLogout}
              className="border border-gray-700 px-3 py-1 text-xs uppercase tracking-widest hover:border-white hover:text-white transition"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login">
            <button className="border border-gray-700 px-3 py-1 text-xs uppercase tracking-widest hover:border-white hover:text-white transition">
              Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar