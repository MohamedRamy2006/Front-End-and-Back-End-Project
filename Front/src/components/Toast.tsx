import { useEffect } from 'react'

type ToastProps = {
  message: string
  onClose: () => void
}

function Toast({ message, onClose }: ToastProps) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose()
        }, 3000)
        return () => clearTimeout(timer)
    }, [])

    return (
        <div className="fixed bottom-6 left-6 z-50 bg-gray-900 border border-green-700 text-green-300 px-6 py-4 rounded-lg flex items-center gap-3 shadow-lg animate-fade-in">
            <span className="text-green-400 text-lg">✓</span>
            <p className="text-sm font-semibold">{message}</p>
        </div>
    )
}

export default Toast