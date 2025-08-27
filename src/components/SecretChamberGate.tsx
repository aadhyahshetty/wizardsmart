import { useEffect, useRef, useState } from 'react'

type Riddle = { q: string; a: string | string[] }

const RIDDLES: Riddle[] = [
  { q: "Who doesn’t have a nose but sure has a lot of ego?", a: ["voldemort", "tom riddle"] },
  { q: "I guard the Sorcerer’s Stone and I am not human. With three heads I slumber. Who am I?", a: "fluffy" },
  { q: "I open at the close and hide the secrets of death. What am I?", a: ["resurrection stone", "the resurrection stone"] },
  { q: "I am a prison guarded by Dementors. What am I?", a: "azkaban" },
  { q: "I solemnly swear that I am up to no good. What am I?", a: ["marauders map", "the marauders map", "marauder's map", "the marauder's map"] },
  { q: "With a flick and a swish, I can disarm your foe. What spell am I?", a: "expelliarmus" },
  { q: "I show you not your face, but your deepest desire. What am I?", a: ["mirror of erised", "the mirror of erised"] },
  { q: "I am a phoenix who saved Harry in the Chamber of Secrets. Who am I?", a: "fawkes" },
  { q: "A cursed object that splits the soul. What am I?", a: "horcrux" },
  { q: "I love socks and was freed by one. Who am I?", a: "dobby" },
  { q: "I am a secret room that appears when needed. What am I?", a: ["room of requirement", "the room of requirement"] },
  { q: "The spell to summon objects to you. What is it?", a: ["accio", "accio!"] },
  { q: "The drink that reveals the truth. What is it?", a: ["veritaserum"] },
  { q: "The killing curse. What is it?", a: ["avada kedavra"] },
  { q: "The spell to conjure a Patronus. What is it?", a: ["expecto patronum"] },
]

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

function randomIndex(exclude?: number) {
  if (RIDDLES.length === 1) return 0
  let i = Math.floor(Math.random() * RIDDLES.length)
  if (exclude != null) {
    while (i === exclude) i = Math.floor(Math.random() * RIDDLES.length)
  }
  return i
}

export default function SecretChamberGate({
  onUnlock,
  open, // 👈 pass your modal's `open` boolean here
}: {
  onUnlock: () => void
  open?: boolean
}) {
  const [idx, setIdx] = useState<number>(-1)
  const [answer, setAnswer] = useState('')
  const [error, setError] = useState<string | null>(null)
  const mounted = useRef(false)

  const pickNew = (avoidSame = true) => {
    setIdx(prev => randomIndex(avoidSame ? prev : undefined))
    setAnswer('')
    setError(null)
  }

  // First mount → pick a riddle
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      pickNew(false)
    }
  }, [])

  // Whenever the modal opens → pick a new riddle
  useEffect(() => {
    if (open) pickNew()
  }, [open])

  if (idx < 0) return null
  const current = RIDDLES[idx]
  const accepted = Array.isArray(current.a) ? current.a : [current.a]

  const submit = () => {
    const ans = normalize(answer)
    const ok = accepted.some(x => normalize(x) === ans)
    if (ok) {
      setError(null)
      onUnlock()
    } else {
      setError('🔒 Incorrect. The door remains sealed.')
    }
  }

  return (
    <div className="card p-6">
      <h2 className="font-display text-2xl mb-2">Enter the Secret Chamber</h2>
      <p className="opacity-80 mb-4">Answer the riddle to unlock the hidden passage.</p>

      <div className="mb-3 font-semibold">{current.q}</div>

      <div className="flex gap-2">
        <input
          className="input flex-1"
          placeholder="Your answer..."
          value={answer}
          onChange={e => setAnswer(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
        />
        <button className="btn btn-primary" onClick={submit}>Unlock</button>
      </div>

      <div className="mt-3 flex items-center gap-3">
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button className="btn btn-outline text-xs" onClick={() => pickNew()}>
          Try a different riddle ↻
        </button>
      </div>

      <p className="mt-3 text-xs opacity-60">
        Tip: you can edit riddles inside <code>SecretChamberGate.tsx</code>.
      </p>
    </div>
  )
}
