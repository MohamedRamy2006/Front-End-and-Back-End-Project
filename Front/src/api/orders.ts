import api from './axios'

export type OrderItem = {
  id: string
  productName: string
  productImage: string
  price: number
  quantity: number
}

export type Order = {
  id: string
  items: OrderItem[]
  totalPrice: number
  status: string
  createdAt: string
}

export type CreateOrderPayload = {
  items: {
    productId: string
    productName: string
    productImage: string
    price: number
    quantity: number
  }[]
  totalPrice: number
}

export const getOrders = async (userId: string): Promise<Order[]> => {
  const response = await api.get(`/orders/${userId}`)
  return response.data
}

export const getOrderById = async (orderId: string): Promise<Order> => {
  const response = await api.get(`/orders/detail/${orderId}`)
  return response.data
}

export const createOrder = async (userId: string, payload: CreateOrderPayload): Promise<Order> => {
  const response = await api.post(`/orders/${userId}`, payload)
  return response.data
}