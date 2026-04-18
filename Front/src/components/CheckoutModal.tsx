import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'

// Replace with your publishable key
const stripePromise = loadStripe('pk_test_51TGExnEzfT7v7vckfRfVeFcloyVBd64e3OS0asNDvpc7lwfANs5wRAfsF1Sr5ESVg7Ali8n1P62H3pG6705REtt900P8DyvqYz')

type CheckoutFormProps = {
  clientSecret: string
  onSuccess: () => void
  onClose: () => void
  totalPrice: number
}

function CheckoutForm({ clientSecret, onSuccess, onClose, totalPrice }: CheckoutFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')

  const handlePay = async () => {
    if (!stripe || !elements) return
    setLoading(true)
    setError('')

    const card = elements.getElement(CardElement)
    if (!card) return

    const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      { payment_method: { card } }
    )

    if (stripeError) {
      setError(stripeError.message || 'Payment failed')
      setLoading(false)
      return
    }

    if (paymentIntent?.status === 'succeeded') {
      onSuccess()
    }

    setLoading(false)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 px-4">
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 w-full max-w-md">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest">Payment</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition text-xl"
          >
            ✕
          </button>
        </div>

        {/* Total */}
        <div className="bg-gray-800 rounded-lg p-4 mb-6 flex justify-between items-center">
          <span className="text-gray-400 text-sm uppercase tracking-widest">Total</span>
          <span className="text-2xl font-bold">${totalPrice}</span>
        </div>

        {/* Card Input */}
        <div className="mb-6">
          <label className="text-sm text-gray-400 uppercase tracking-widest block mb-3">
            Card Details
          </label>
          <div className="bg-gray-800 border border-gray-700 rounded p-4 focus-within:border-gray-400 transition">
            <CardElement
              options={{
                style: {
                  base: {
                    color: '#ffffff',
                    fontFamily: 'sans-serif',
                    fontSize: '16px',
                    '::placeholder': { color: '#6b7280' },
                  },
                  invalid: { color: '#ef4444' },
                },
              }}
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-300 text-sm px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePay}
          disabled={loading || !stripe}
          className="w-full bg-white text-black py-4 text-sm font-semibold uppercase tracking-widest hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? 'Processing...' : `Pay $${totalPrice}`}
        </button>

        {/* Secure Badge */}
        <p className="text-center text-gray-600 text-xs mt-4">
          🔒 Secured by Stripe
        </p>
      </div>
    </div>
  )
}

type CheckoutModalProps = {
  clientSecret: string
  onSuccess: () => void
  onClose: () => void
  totalPrice: number
}

function CheckoutModal({ clientSecret, onSuccess, onClose, totalPrice }: CheckoutModalProps) {
  return (
    <Elements stripe={stripePromise} options={{ clientSecret }}>
      <CheckoutForm
        clientSecret={clientSecret}
        onSuccess={onSuccess}
        onClose={onClose}
        totalPrice={totalPrice}
      />
    </Elements>
  )
}

export default CheckoutModal