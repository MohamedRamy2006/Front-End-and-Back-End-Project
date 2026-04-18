import React, { createContext, useContext, useState, useEffect } from 'react'
import type { Product } from '../data/products'
import {
  getCart,
  addToCartApi,
  removeFromCartApi,
  clearCartApi,
  type CartItemResponse
} from '../api/cart'
import { useAuth } from './AuthContext'
import api from '../api/axios'

type CartItem = {
  id: string
  product: Product
  quantity: number
}

type CartContextType = {
  cartItems: CartItem[]
  addToCart: (product: Product) => Promise<void>
  removeFromCart: (itemId: string) => Promise<void>
  clearCart: () => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  getTotalPrice: () => number
  getTotalItems: () => number
  isDrawerOpen: boolean
  openDrawer: () => void
  closeDrawer: () => void 
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const { user, isLoggedIn } = useAuth()
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false)
  const openDrawer = () => setIsDrawerOpen(true)
  const closeDrawer = () => setIsDrawerOpen(false)
  
  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!isLoggedIn || !user) return
    if (quantity < 1) return
    await api.patch(`/cart/${user.id}/${itemId}`, { quantity })
    setCartItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, quantity } : i))
  )
}
 

  // Load cart from backend when user logs in
  useEffect(() => {
    if (isLoggedIn && user) {
      getCart(user.id).then((items: CartItemResponse[]) => {
        setCartItems(items.map((item) => ({
          id: item.id,
          product: item.product,
          quantity: item.quantity,
        })))
      }).catch(() => setCartItems([]))
    } else {
      setCartItems([])
    }
  }, [isLoggedIn, user])

  // Add to cart
  const addToCart = async (product: Product) => {
    if (!isLoggedIn || !user) return
    const item = await addToCartApi(user.id, product.id, 1)
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { id: item.id, product, quantity: 1 }]
    })
  }

  // Remove from cart
  const removeFromCart = async (itemId: string) => {
    if (!isLoggedIn || !user) return
    await removeFromCartApi(user.id, itemId)
    setCartItems((prev) => prev.filter((i) => i.id !== itemId))
  }

  // Clear cart
  const clearCart = async () => {
    if (!isLoggedIn || !user) return
    await clearCartApi(user.id)
    setCartItems([])
  }

  const getTotalPrice = (): number => {
  return cartItems.reduce((total, item) => {
    const price = (item.product as any).discountPrice || (item.product as any).originalPrice
    return total + price * item.quantity
  }, 0)
}

  const getTotalItems = (): number => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  return (
  <CartContext.Provider value={{ 
    cartItems, addToCart, removeFromCart, clearCart, updateQuantity, 
    getTotalPrice, getTotalItems,
    isDrawerOpen, openDrawer, closeDrawer
  }}>
    {children}
  </CartContext.Provider>
)
}

export function useCart(): CartContextType {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}