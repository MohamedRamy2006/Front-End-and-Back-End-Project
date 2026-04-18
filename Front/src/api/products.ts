import api from './axios'
import type { Product } from '../data/products'

export type ProductFilters = {
  category?: string
  isNew?: boolean
  minPrice?: number
  maxPrice?: number
  search?: string
}

export const getAllProducts = async (filters: ProductFilters = {}): Promise<Product[]> => {
  const params = new URLSearchParams()
  if (filters.category) params.append('category', filters.category)
  if (filters.isNew !== undefined) params.append('isNew', String(filters.isNew))
  if (filters.minPrice !== undefined) params.append('minPrice', String(filters.minPrice))
  if (filters.maxPrice !== undefined) params.append('maxPrice', String(filters.maxPrice))
  if (filters.search) params.append('search', filters.search)
  const response = await api.get(`/products?${params.toString()}`)
  return response.data
}

export const getProductById = async (id: string): Promise<Product> => {
  const response = await api.get(`/products/${id}`)
  return response.data
}