import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { forgotPassword } from '../api/auth'

function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

   const onSubmit = async () => {
    setError('')

    if (!email) {
      setError('Please enter your email')
      return
    }

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    setLoading(true)
    try {
      await forgotPassword(email)
      sessionStorage.setItem('resetEmail', email)
      navigate('/verify-code')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Email not found')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <Link to="/login">
          <h1 className="text-3xl font-bold tracking-widest uppercase text-center mb-10">Noir</h1>
        </Link>

        <div className="bg-gray-900 border border-gray-800 rounded-lg p-8">

          <div className="text-center mb-6">
            <span className="text-5xl">🔐</span>
          </div>

          <h2 className="text-2xl font-bold mb-2 text-center">Forgot Password</h2>
          <p className="text-gray-500 text-sm mb-8 text-center">
            Enter your email and we'll send you a verification code
          </p>

          {error && (
            <div className="bg-red-900 border border-red-700 text-red-300 text-sm px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="mb-6">
            <label className="text-sm text-gray-400 uppercase tracking-widest block mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
              placeholder="your@email.com"
              className={`w-full bg-gray-800 border text-white px-4 py-3 text-sm outline-none rounded transition
                ${email && !isValidEmail(email)
                  ? 'border-red-500 focus:border-red-400'
                  : 'border-gray-700 focus:border-gray-400'
                }`}
            />

            {email && !isValidEmail(email) && (
              <p className="text-red-400 text-xs mt-2">Please enter a valid email address</p>
            )}
          </div>

          <button
            onClick={onSubmit}
            disabled={loading || (!!email && !isValidEmail(email))}
            className="w-full bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition disabled:opacity-50"
          >
            {loading ? 'Sending code...' : 'Send Verification Code'}
          </button>

          <p className="text-center text-gray-500 text-sm mt-6">
            Remember your password?{' '}
            <Link to="/login" className="text-white hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword