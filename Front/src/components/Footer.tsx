function Footer() {
  return (
    <footer className="px-10 py-16 border-t border-gray-800">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <div>
          <h2 className="text-2xl font-bold tracking-widest uppercase mb-4">Noir</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Modern fashion for those who dare to stand out. Quality meets minimalism.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Shop</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            <li className="hover:text-white cursor-pointer transition">Men's Wear</li>
            <li className="hover:text-white cursor-pointer transition">Women's Wear</li>
            <li className="hover:text-white cursor-pointer transition">Accessories</li>
            <li className="hover:text-white cursor-pointer transition">Footwear</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Help</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-500">
            <li className="hover:text-white cursor-pointer transition">FAQ</li>
            <li className="hover:text-white cursor-pointer transition">Shipping Policy</li>
            <li className="hover:text-white cursor-pointer transition">Returns</li>
            <li className="hover:text-white cursor-pointer transition">Contact Us</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Newsletter</h3>
          <p className="text-gray-500 text-sm mb-4">Get the latest drops and offers.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="your@email.com"
              className="bg-gray-900 border border-gray-700 text-sm text-white px-4 py-2 w-full outline-none focus:border-gray-400"
            />
            <button className="bg-white text-black px-4 py-2 text-sm font-semibold hover:bg-gray-200 transition">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <p>© 2026 Noir. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-600 uppercase tracking-widest mr-2">We Accept</span>
          <div className="flex gap-2">
            {['VISA', 'MC', 'AMEX', 'PayPal'].map((method) => (
            <span
              key={method}
              className="border border-gray-700 text-gray-500 text-xs px-2 py-1 rounded"
            >
              {method}
            </span>
            ))}
          </div>
        </div>

        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
        </div>
      </div>
    </footer>
  )
}
export default Footer