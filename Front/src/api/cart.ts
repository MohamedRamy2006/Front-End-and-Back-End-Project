import api from './axios'

export type CartItemResponse = {
  id: string
  product: {
    id: string
    name: string
    originalPrice: number
    discountPrice?: number
    image: string
    category: string
    isNew: boolean
  }
  quantity: number
}

export const getCart = async (userId: string): Promise<CartItemResponse[]> => {
  const response = await api.get(`/cart/${userId}`)
  return response.data
}

export const addToCartApi = async (userId: string, productId: string, quantity: number): Promise<CartItemResponse> => {
  const response = await api.post(`/cart/${userId}`, { productId, quantity })
  return response.data
}

export const removeFromCartApi = async (userId: string, itemId: string): Promise<void> => {
  await api.delete(`/cart/${userId}/${itemId}`)
}

export const clearCartApi = async (userId: string): Promise<void> => {
  await api.delete(`/cart/${userId}/clear`)
}

export const getTotalPriceApi = async (userId: string): Promise<number> => {
  const response = await api.get(`/cart/${userId}/total`)
  return response.data
}