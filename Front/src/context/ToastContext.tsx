import React, { createContext, useContext, useState } from 'react'
import Toast from '../components/Toast'

type ToastContextType = {
  showToast: (message: string) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState<string>('')
  const [visible, setVisible] = useState<boolean>(false)

  const showToast = (msg: string) => {
    setMessage(msg)
    setVisible(true)
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {visible && (
        <Toast
          message={message}
          onClose={() => setVisible(false)}
        />
      )}
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextType {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}