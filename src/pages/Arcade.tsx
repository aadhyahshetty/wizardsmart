import { useState } from 'react'

function randomInt(n:number){ return Math.floor(Math.random()*n) }

export default function Arcade(){
  const [target, setTarget] = useState(() => randomInt(9))
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState('Find the glowing rune!')

  const click = (i:number) => {
    if(i === target){
      setScore(s=>s+1)
      setMessage('✨ Correct! The rune hums with power.')
      setTarget(randomInt(9))
    } else {
      setScore(s=>Math.max(0, s-1))
      setMessage('❌ A dull stone. Try again.')
    }
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="font-display text-4xl mb-2">Arcade</h1>
      <p className="opacity-80 mb-4">{message}</p>
      <div className="grid grid-cols-3 gap-3">
        {Array.from({length:9}).map((_,i)=>(
          <button
            key={i}
            onClick={()=>click(i)}
            className={"h-24 rounded-2xl border transition " + (i===target ? "border-orchid shadow-soft" : "border-mulberry/20")}
          >
            {i===target ? '🔆' : '🪨'}
          </button>
        ))}
      </div>
      <div className="mt-4 font-semibold">Score: {score}</div>
    </div>
  )
}