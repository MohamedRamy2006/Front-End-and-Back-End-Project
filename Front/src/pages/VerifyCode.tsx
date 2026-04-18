import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { verifyCode } from '../api/auth'

function VerifyCode() {
  const navigate = useNavigate()
  const [code, setCode] = useState<string[]>(['', '', '', '', '', ''])
  const [error, setError] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [resendTimer, setResendTimer] = useState<number>(60)
  const inputs = useRef<(HTMLInputElement | null)[]>([])
  const email = sessionStorage.getItem('resetEmail') || ''

  useEffect(() => {
    if (!email) navigate('/forgot-password')
  }, [])

  useEffect(() => {
    if (resendTimer <= 0) return
    const timer = setInterval(() => setResendTimer((t) => t - 1), 1000)
    return () => clearInterval(timer)
  }, [resendTimer])

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return 
    const newCode = [...code]
    newCode[index] = value.slice(-1)
    setCode(newCode)
    if (value && index < 5) {
      inputs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasted = e.clipboardData.getData('text').slice(0, 6).split('')
    const newCode = [...code]
    pasted.forEach((char, i) => {
      if (/^\d$/.test(char)) newCode[i] = char
    })
    setCode(newCode)
    inputs.current[Math.min(pasted.length, 5)]?.focus()
  }

  const onSubmit = async () => {
    const fullCode = code.join('')
    if (fullCode.length < 6) {
      setError('Please enter the complete 6-digit code')
      return
    }

    setError('')
    setLoading(true)
    try {
      const isValid = await verifyCode(email, fullCode)
      if (isValid) {
        sessionStorage.setItem('resetCode', fullCode)
        navigate('/reset-password')
      } else {
        setError('Invalid or expired code. Please try again.')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid code')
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
            <span className="text-5xl">📧</span>
          </div>

          <h2 className="text-2xl font-bold mb-2 text-center">Check Your Email</h2>
          <p className="text-gray-500 text-sm mb-2 text-center">
            We sent a 6-digit code to
          </p>
          <p className="text-white text-sm font-semibold text-center mb-8">{email}</p>

          {error && (
            <div className="bg-red-900 border border-red-700 text-red-300 text-sm px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="flex gap-3 justify-center mb-8">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputs.current[index] = el }}
                type="text"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                maxLength={1}
                className="w-12 h-14 text-center text-xl font-bold bg-gray-800 border border-gray-700 text-white outline-none focus:border-white rounded transition"
              />
            ))}
          </div>

          <button
            onClick={onSubmit}
            disabled={loading || code.join('').length < 6}
            className="w-full bg-white text-black py-3 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition disabled:opacity-50 mb-4"
          >
            {loading ? 'Verifying...' : 'Verify Code'}
          </button>

          <p className="text-center text-gray-500 text-sm">
            Didn't receive the code?{' '}
            {resendTimer > 0 ? (
              <span className="text-gray-600">Resend in {resendTimer}s</span>
            ) : (
              <Link to="/forgot-password" className="text-white hover:underline">
                Resend Code
              </Link>
            )}
          </p>

          <p className="text-center text-gray-500 text-sm mt-4">
            <Link to="/forgot-password" className="text-gray-500 hover:text-white">
              ← Change Email
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default VerifyCode