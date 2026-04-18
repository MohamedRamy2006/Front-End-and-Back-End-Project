import api from './axios'

export type AuthResponse = {
  token: string
  user: {
    id: string
    email: string
    role: string
  }
}

export const register = async (email: string, password: string, role: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', { email, password, role })
  return response.data
}

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', { email, password })
  return response.data
}

export const forgotPassword = async (email: string): Promise<void> => {
  await api.post('/auth/forgot-password', { email })
}

export const verifyCode = async (email: string, code: string): Promise<boolean> => {
  const response = await api.post('/auth/verify-code', { email, code })
  return response.data
}

export const resetPassword = async (email: string, code: string, newPassword: string): Promise<void> => {
  await api.post('/auth/reset-password', { email, code, newPassword })
}