import { useState } from "react"

export default function PortalModal({
  open,
  onClose,
  onUnlocked
}: {
  open: boolean
  onClose: () => void
  onUnlocked: () => void
}) {
  const [answer, setAnswer] = useState("")
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const QUESTION = "Who doesn’t have a nose but sure has a lot of ego?"
  const CORRECT = "voldemort"

  const submit = () => {
    if (answer.trim().toLowerCase() === CORRECT) {
      setError(null)
      onUnlocked()
    } else {
      setError("🔒 Incorrect. The door remains sealed.")
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur">
      <div className="card p-6 w-full max-w-md bg-white dark:bg-neutral-900">
        <h2 className="font-display text-2xl mb-2">Enter the Secret Chamber</h2>
        <p className="opacity-80 mb-4">
          Answer the riddle to unlock the hidden passage.
        </p>

        <div className="mb-3 font-semibold">{QUESTION}</div>

        <div className="flex gap-2">
          <input
            className="input flex-1"
            placeholder="Your answer..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button className="btn btn-primary" onClick={submit}>
            Unlock
          </button>
        </div>

        {error && (
          <p className="mt-3 text-sm text-red-700 dark:text-red-300">{error}</p>
        )}

        <div className="flex justify-end mt-4">
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
