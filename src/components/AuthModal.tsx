import { useState } from 'react'

export default function AuthModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">
      {/* modal box */}
      <div className="w-[90vw] max-w-md rounded-2xl bg-[#1a1a1a] p-6 shadow-2xl text-white relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-2xl">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </h3>
          <button
            type="button"
            className="text-sm px-3 py-1 border border-gray-500 rounded-lg hover:bg-gray-700"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form className="grid gap-3">
          {mode === 'signup' && (
            <input
              required
              className="bg-gray-800 border border-gray-600 rounded-lg p-2"
              placeholder="Full Name"
            />
          )}
          <input
            required
            type="email"
            className="bg-gray-800 border border-gray-600 rounded-lg p-2"
            placeholder="Email"
          />
          <input
            required
            type="password"
            className="bg-gray-800 border border-gray-600 rounded-lg p-2"
            placeholder="Password"
          />
          <button
            type="submit"
            className="btn btn-primary w-full py-2 rounded-lg"
          >
            {mode === 'login' ? 'Login' : 'Sign Up'}
          </button>
        </form>

        {/* Switch mode */}
        <div className="mt-4 text-sm text-center">
          {mode === 'login' ? (
            <button
              type="button"
              className="underline hover:text-purple-400"
              onClick={() => setMode('signup')}
            >
              No account? Sign up
            </button>
          ) : (
            <button
              type="button"
              className="underline hover:text-purple-400"
              onClick={() => setMode('login')}
            >
              Have an account? Login
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
