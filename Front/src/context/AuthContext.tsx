import React, { createContext, useContext, useState } from 'react'
import { login, register, type AuthResponse } from '../api/auth'
import { useToast } from './ToastContext'

type User = {
  id: string
  email: string
  role: string
}

type AuthContextType = {
  user: User | null
  isLoggedIn: boolean
  handleLogin: (email: string, password: string) => Promise<void>
  handleRegister: (email: string, password: string, role: string) => Promise<void>
  handleLogout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })

  const { showToast } = useToast()

  const isLoggedIn = !!user

  const handleLogin = async (email: string, password: string) => {
    const data: AuthResponse = await login(email, password)
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    setUser(data.user)
    showToast('Welcome back! 👋')
  }

  const handleRegister = async (email: string, password: string, role: string) => {
    const data: AuthResponse = await register(email, password, role)
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
    setUser(data.user)
    showToast('Account created successfully! 🎉')
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    showToast('Logged out successfully! 👋')
  }

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, handleLogin, handleRegister, handleLogout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}