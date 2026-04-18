import api from './axios'
import type { Product } from '../data/products'

export type AdminUser = {
  id: string
  email: string
  role: string
}

export type AdminOrder = {
  id: string
  totalPrice: number
  status: string
  createdAt: string
  user: {
    id: string
    email: string
  }
  items: {
    id: string
    productName: string
    productImage: string
    price: number
    quantity: number
  }[]
}

export type CreateProductPayload = {
  name: string
  originalPrice: number
  discountPrice?: number
  image: string
  category: string
  isNew: boolean
}

export const adminGetProducts = async (): Promise<Product[]> => {
  const response = await api.get('/admin/products')
  return response.data
}

export const adminCreateProduct = async (payload: CreateProductPayload): Promise<Product> => {
  const response = await api.post('/admin/products', payload)
  return response.data
}

export const adminUpdateProduct = async (id: string, payload: Partial<CreateProductPayload>): Promise<Product> => {
  const response = await api.patch(`/admin/products/${id}`, payload)
  return response.data
}

export const adminDeleteProduct = async (id: string): Promise<void> => {
  await api.delete(`/admin/products/${id}`)
}

export const adminGetUsers = async (): Promise<AdminUser[]> => {
  const response = await api.get('/admin/users')
  return response.data
}

export const adminUpdateUserRole = async (id: string, role: string): Promise<AdminUser> => {
  const response = await api.patch(`/admin/users/${id}/role`, { role })
  return response.data
}

export const adminDeleteUser = async (id: string): Promise<void> => {
  await api.delete(`/admin/users/${id}`)
}

export const adminGetOrders = async (): Promise<AdminOrder[]> => {
  const response = await api.get('/admin/orders')
  return response.data
}

export const adminUpdateOrderStatus = async (id: string, status: string): Promise<void> => {
  await api.patch(`/admin/orders/${id}/status`, { status })
}