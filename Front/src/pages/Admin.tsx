import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import {
  adminGetProducts, adminCreateProduct, adminUpdateProduct, adminDeleteProduct,
  adminGetUsers, adminUpdateUserRole, adminDeleteUser,
  adminGetOrders, adminUpdateOrderStatus,
  type AdminUser, type AdminOrder, type CreateProductPayload
} from '../api/admin'
import type { Product } from '../data/products'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import DeleteConfirmModal from '../components/DeleteConfirmModal'
import Toast from '../components/Toast'

type Tab = 'products' | 'orders' | 'users'

const emptyForm: CreateProductPayload = {
  name: '',
  originalPrice: 0,
  discountPrice: 0,
  image: '',
  category: "Men's Wear",
  isNew: false,
}

function Admin() {
  const { user, isLoggedIn } = useAuth()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState<Tab>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [users, setUsers] = useState<AdminUser[]>([])
  const [orders, setOrders] = useState<AdminOrder[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [toastMessage, setToastMessage] = useState<string>('')
  const [showToast, setShowToast] = useState<boolean>(false)
  const [itemToDelete, setItemToDelete] = useState<{ id: string, type: 'product' | 'user' } | null>(null)

  // Product Form
  const [showForm, setShowForm] = useState<boolean>(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form, setForm] = useState<CreateProductPayload>(emptyForm)

  const categories = ["Men's Wear", "Women's Wear", "Accessories", "Footwear"]
  const orderStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

  // Redirect if not admin
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }
    if (user?.role !== 'admin') {
        navigate('/')
        return
    }
    fetchAll()
  }, [isLoggedIn])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [p, u, o] = await Promise.all([
        adminGetProducts(),
        adminGetUsers(),
        adminGetOrders(),
      ])
      console.log('products:', p, 'users:', u, 'orders:', o)
      setProducts(p)
      setUsers(u)
      setOrders(o)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const showToastMessage = (message: string) => {
    setToastMessage(message)
    setShowToast(true)
  }

  // ── PRODUCT HANDLERS ────────────────────

  const handleOpenCreate = () => {
    setEditingProduct(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product)
    setForm({
      name: product.name,
      originalPrice: (product as any).originalPrice,
      discountPrice: (product as any).discountPrice,
      image: product.image,
      category: product.category,
      isNew: product.isNew,
    })
    setShowForm(true)
  }

  const handleSubmitProduct = async () => {
    try {
      if (editingProduct) {
        await adminUpdateProduct(editingProduct.id, form)
        showToastMessage('Product updated successfully!')
      } else {
        await adminCreateProduct(form)
        showToastMessage('Product created successfully!')
      }
      setShowForm(false)
      fetchAll()
    } catch (error) {
      console.error(error)
    }
  }

  const handleDeleteConfirm = async () => {
    if (!itemToDelete) return
    try {
      if (itemToDelete.type === 'product') {
        await adminDeleteProduct(itemToDelete.id)
        showToastMessage('Product deleted!')
      } else {
        await adminDeleteUser(itemToDelete.id)
        showToastMessage('User deleted!')
      }
      setItemToDelete(null)
      fetchAll()
    } catch (error) {
      console.error(error)
    }
  }

  const handleOrderStatus = async (orderId: string, status: string) => {
    try {
      await adminUpdateOrderStatus(orderId, status)
      showToastMessage('Order status updated!')
      fetchAll()
    } catch (error) {
      console.error(error)
    }
  }

  const handleUserRole = async (userId: string, role: string) => {
    try {
      await adminUpdateUserRole(userId, role)
      showToastMessage('User role updated!')
      fetchAll()
    } catch (error) {
      console.error(error)
    }
  }

  if (loading) {
    return (
      <div>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-gray-500 tracking-widest uppercase text-sm">Loading admin panel...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="px-10 py-16 min-h-screen">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Dashboard</p>
            <h1 className="text-4xl font-bold">Admin Panel</h1>
          </div>
          <div className="flex gap-4 text-sm text-gray-400">
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-center">
              <p className="text-2xl font-bold text-white">{products.length}</p>
              <p className="uppercase tracking-widest text-xs mt-1">Products</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-center">
              <p className="text-2xl font-bold text-white">{orders.length}</p>
              <p className="uppercase tracking-widest text-xs mt-1">Orders</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-center">
              <p className="text-2xl font-bold text-white">{users.length}</p>
              <p className="uppercase tracking-widest text-xs mt-1">Users</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-10 border-b border-gray-800 pb-4">
          {(['products', 'orders', 'users'] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 text-sm uppercase tracking-widest transition
                ${activeTab === tab
                  ? 'bg-white text-black'
                  : 'border border-gray-700 text-gray-400 hover:border-white hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ── PRODUCTS TAB ─────────────────── */}
        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Products ({products.length})</h2>
              <button
                onClick={handleOpenCreate}
                className="bg-white text-black px-6 py-2 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition"
              >
                + Add Product
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-lg p-4"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{product.image}</span>
                    <div>
                      <h3 className="font-semibold">{product.name}</h3>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">{product.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm text-gray-500 line-through">${(product as any).originalPrice}</p>
                      {(product as any).discountPrice && (
                        <p className="text-green-400 font-bold">${(product as any).discountPrice}</p>
                      )}
                    </div>
                    {product.isNew && (
                      <span className="text-xs bg-white text-black px-2 py-1 font-semibold">NEW</span>
                    )}
                    <button
                      onClick={() => handleOpenEdit(product)}
                      className="border border-gray-700 text-sm px-4 py-2 hover:border-white hover:text-white transition uppercase tracking-widest"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setItemToDelete({ id: product.id, type: 'product' })}
                      className="border border-red-800 text-red-400 text-sm px-4 py-2 hover:bg-red-900 transition uppercase tracking-widest"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── ORDERS TAB ───────────────────── */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Orders ({orders.length})</h2>
            <div className="flex flex-col gap-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-gray-900 border border-gray-800 rounded-lg p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Order ID</p>
                      <p className="text-sm font-mono">{order.id}</p>
                      <p className="text-xs text-gray-500 mt-1">{order.user?.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Date</p>
                      <p className="text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Status</p>
                      <select
                        value={order.status}
                        onChange={(e) => handleOrderStatus(order.id, e.target.value)}
                        className="bg-gray-800 border border-gray-700 text-white text-sm px-3 py-1 rounded outline-none"
                      >
                        {orderStatuses.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase tracking-widest">Total</p>
                      <p className="text-lg font-bold">${order.totalPrice}</p>
                    </div>
                  </div>
                  <div className="border-t border-gray-800 pt-3 flex flex-wrap gap-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 bg-gray-800 rounded px-3 py-2">
                        <span>{item.productImage}</span>
                        <span className="text-sm">{item.productName}</span>
                        <span className="text-xs text-gray-500">×{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── USERS TAB ────────────────────── */}
        {activeTab === 'users' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Users ({users.length})</h2>
            <div className="flex flex-col gap-3">
              {users.map((u) => (
                <div
                  key={u.id}
                  className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-lg p-4"
                >
                  <div>
                    <p className="font-semibold">{u.email}</p>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{u.id}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <select
                      value={u.role}
                      onChange={(e) => handleUserRole(u.id, e.target.value)}
                      className="bg-gray-800 border border-gray-700 text-white text-sm px-3 py-1 rounded outline-none"
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                    <button
                      onClick={() => setItemToDelete({ id: u.id, type: 'user' })}
                      className="border border-red-800 text-red-400 text-sm px-4 py-2 hover:bg-red-900 transition uppercase tracking-widest"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ── PRODUCT FORM MODAL ───────────── */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center px-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold uppercase tracking-widest">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-white transition text-xl"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-4">
              {/* Name */}
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">Product Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
                  placeholder="Black Oversized Hoodie"
                />
              </div>

              {/* Prices */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">Original Price ($)</label>
                  <input
                    type="number"
                    value={form.originalPrice}
                    onChange={(e) => setForm({ ...form, originalPrice: Number(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
                    placeholder="100"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">Discount Price ($)</label>
                  <input
                    type="number"
                    value={form.discountPrice || ''}
                    onChange={(e) => setForm({ ...form, discountPrice: Number(e.target.value) })}
                    className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
                    placeholder="80 (optional)"
                  />
                </div>
              </div>

              {/* Image */}
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">Image (emoji)</label>
                <input
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
                  placeholder="🧥"
                />
              </div>

              {/* Category */}
              <div>
                <label className="text-xs text-gray-400 uppercase tracking-widest block mb-2">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* isNew */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isNew"
                  checked={form.isNew}
                  onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                  className="w-4 h-4"
                />
                <label htmlFor="isNew" className="text-sm text-gray-400">Mark as New Arrival</label>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 border border-gray-700 py-3 text-sm uppercase tracking-widest hover:border-white transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitProduct}
                className="flex-1 bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition"
              >
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {itemToDelete && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onCancel={() => setItemToDelete(null)}
        />
      )}

      {/* Toast */}
      {showToast && (
        <Toast
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}

      <Footer />
    </div>
  )
}

export default Admin