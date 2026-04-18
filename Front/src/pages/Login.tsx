import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { handleLogin } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const onSubmit = async () => {
    setError('')
    setLoading(true)
    try {
      await handleLogin(email, password)
      navigate('/home')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <Link to="/">
          <h1 className="text-3xl font-bold tracking-widest uppercase text-center mb-10">Noir</h1>
        </Link>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-2">Welcome back</h2>
          <p className="text-gray-500 text-sm mb-8">Sign in to your account to continue</p>

          {error && (
            <div className="bg-red-900 border border-red-700 text-red-300 text-sm px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {new URLSearchParams(window.location.search).get('reset') === 'true' && (
            <div className="bg-green-900 border border-green-700 text-green-300 text-sm px-4 py-3 rounded mb-6">
              ✅ Password updated successfully! Please sign in with your new password.
            </div>
          )}

          <div className="mb-4">
            <label className="text-sm text-gray-400 uppercase tracking-widest block mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
            />
          </div>

          <div className="mb-6">
            <label className="text-sm text-gray-400 uppercase tracking-widest block mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
            />
            {email && !isValidEmail(email) && (
              <p className="text-red-400 text-xs mt-2">Please enter a valid email address</p>
            )}
          </div>

          <div className="flex justify-end mb-6">
            <Link to="/forgot-password" className="text-gray-500 text-sm hover:text-white transition">
              Forgot Password?
            </Link>
          </div>

          <button
            onClick={onSubmit}
            disabled={loading}
            className="w-full bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-white hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login