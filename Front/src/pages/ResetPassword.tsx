import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { resetPassword } from '../api/auth'

function ResetPassword() {
  const navigate = useNavigate()
  const [newPassword, setNewPassword] = useState<string>('')
  const [confirmPassword, setConfirmPassword] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const email = sessionStorage.getItem('resetEmail') || ''
  const code = sessionStorage.getItem('resetCode') || ''

  useEffect(() => {
    if (!email || !code) navigate('/forgot-password')
  }, [])

  const isStrongPassword = (password: string): boolean => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)
  }

  const getPasswordStrength = (): { label: string, color: string } => {
    if (!newPassword) return { label: '', color: '' }
    if (newPassword.length < 6) return { label: 'Weak', color: 'text-red-400' }
    if (!isStrongPassword(newPassword)) return { label: 'Medium', color: 'text-yellow-400' }
    return { label: 'Strong', color: 'text-green-400' }
  }

  const strength = getPasswordStrength()

  const onSubmit = async () => {
    setError('')

    if (!newPassword || !confirmPassword) {
      setError('Please fill in all fields')
      return
    }

    if (!isStrongPassword(newPassword)) {
      setError('Password must contain uppercase, lowercase, number and special character (@$!%*?&)')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      await resetPassword(email, code, newPassword)
      sessionStorage.removeItem('resetEmail')
      sessionStorage.removeItem('resetCode')
      navigate('/login?reset=true')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reset password')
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
            <span className="text-5xl">🔑</span>
          </div>

          <h2 className="text-2xl font-bold mb-2 text-center">New Password</h2>
          <p className="text-gray-500 text-sm mb-8 text-center">
            Create a strong new password for your account
          </p>

          {error && (
            <div className="bg-red-900 border border-red-700 text-red-300 text-sm px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="text-sm text-gray-400 uppercase tracking-widest block mb-2">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-gray-800 border border-gray-700 text-white px-4 py-3 text-sm outline-none focus:border-gray-400 rounded"
            />
            {newPassword && (
              <p className={`text-xs mt-2 ${strength.color}`}>
                Password strength: {strength.label}
              </p>
            )}
          </div>

          <div className="mb-8">
            <label className="text-sm text-gray-400 uppercase tracking-widest block mb-2">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className={`w-full bg-gray-800 border text-white px-4 py-3 text-sm outline-none rounded transition
                ${confirmPassword && newPassword !== confirmPassword
                  ? 'border-red-500'
                  : 'border-gray-700 focus:border-gray-400'
                }`}
            />
            {confirmPassword && newPassword !== confirmPassword && (
              <p className="text-red-400 text-xs mt-2">Passwords do not match</p>
            )}
          </div>

          <div className="bg-gray-800 rounded-lg p-4 mb-6">
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Requirements</p>
            <div className="flex flex-col gap-1">
              {[
                { label: 'At least 8 characters', met: newPassword.length >= 8 },
                { label: 'One uppercase letter', met: /[A-Z]/.test(newPassword) },
                { label: 'One lowercase letter', met: /[a-z]/.test(newPassword) },
                { label: 'One number', met: /\d/.test(newPassword) },
                { label: 'One special character (@$!%*?&)', met: /[@$!%*?&]/.test(newPassword) },
              ].map((req) => (
                <p key={req.label} className={`text-xs flex items-center gap-2 ${req.met ? 'text-green-400' : 'text-gray-600'}`}>
                  {req.met ? '✓' : '○'} {req.label}
                </p>
              ))}
            </div>
          </div>

          <button
            onClick={onSubmit}
            disabled={loading}
            className="w-full bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition disabled:opacity-50"
          >
            {loading ? 'Updating password...' : 'Update Password'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResetPassword