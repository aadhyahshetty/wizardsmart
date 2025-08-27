import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHouse } from '../context/HouseContext';
import { useNavigate } from 'react-router-dom'; // 👈 add this

const questions = [
  {
    q: "Which path calls to you most?",
    a: { Gryffindor: "Glory", Slytherin: "Power", Ravenclaw: "Knowledge", Hufflepuff: "Loyalty" }
  },
  {
    q: "Choose your element.",
    a: { Gryffindor: "Fire", Slytherin: "Water", Ravenclaw: "Air", Hufflepuff: "Earth" }
  },
  {
    q: "A magical artifact glows before you. What do you do?",
    a: { Gryffindor: "Claim it bravely", Slytherin: "Use it to your advantage", Ravenclaw: "Study its secrets", Hufflepuff: "Protect it for the community" }
  },
  {
    q: "In the night sky, you are drawn to…",
    a: { Gryffindor: "Shooting stars", Slytherin: "The dark void", Ravenclaw: "Hidden constellations", Hufflepuff: "The moon’s steady glow" }
  }
];

export default function Portal() {
  const { setHouse } = useHouse();
  const [step, setStep] = useState(-1);
  const [scores, setScores] = useState({ Gryffindor:0, Slytherin:0, Ravenclaw:0, Hufflepuff:0 });
  const [revealing, setRevealing] = useState<string|null>(null);

  const navigate = useNavigate(); // 👈 hook for navigation

  const chooseHouse = (scoresObj: typeof scores) => {
    const sorted = Object.entries(scoresObj).sort((a,b) => b[1] - a[1]);
    const winner = sorted[0][0] as keyof typeof scoresObj;
    setRevealing(winner);

    // wait a moment to show animation, then go to home
    setTimeout(() => {
      setHouse(winner);
      navigate('/'); // 👈 send them to Home (Shop) page
    }, 2000);
  };

  const handleAnswer = (house:string) => {
    const next = { ...scores, [house]: (scores as any)[house] + 1 };
    if (step < questions.length - 1) {
      setScores(next);
      setStep(step + 1);
    } else {
      chooseHouse(next);
    }
  };

  return (
    <div className="relative h-screen flex flex-col justify-center items-center text-center text-pearl overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b0a0d] via-[#3a2c25] to-[#22111a]" />

      {/* Shimmer */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/10 to-transparent"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
      />

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#cba6f7]/50"
          initial={{ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
          animate={{ y: [null, -50] }}
          transition={{ repeat: Infinity, duration: 4 + Math.random() * 4, ease: 'easeInOut' }}
        />
      ))}

      {/* Shop Title */}
      <div className="absolute top-6 z-20 text-center">
        <h1 className="text-3xl font-display font-bold tracking-wide"> Wizards of Waverly Place</h1>
        <p className="text-sm opacity-80">Your Magical Marketplace</p>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {step === -1 && !revealing && (
          <motion.div 
            key="intro"
            initial={{opacity:0, y:20}} 
            animate={{opacity:1, y:0}} 
            exit={{opacity:0, y:-20}} 
            transition={{duration:0.5, ease:'easeOut'}}
            className="relative z-10"
          >
            <h2 className="text-4xl font-bold mb-4">✨ Welcome, young witch or wizard ✨</h2>
            <p className="text-lg mb-8">Before shopping, let’s see which Hogwarts House you truly belong to…</p>
            <button 
              onClick={() => setStep(0)} 
              className="px-8 py-3 rounded-xl bg-orchid hover:bg-purple-500 transition text-white"
            >
              Begin Sorting
            </button>
          </motion.div>
        )}

        {step >= 0 && step < questions.length && !revealing && (
          <motion.div 
            key={`q-${step}`}
            initial={{opacity:0, y:20}} 
            animate={{opacity:1, y:0}} 
            exit={{opacity:0, y:-20}} 
            transition={{duration:0.4, ease:'easeOut'}}
            className="relative z-10"
          >
            <h2 className="text-3xl font-bold mb-6">{questions[step].q}</h2>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(questions[step].a).map(([house, ans]) => (
                <button 
                  key={house} 
                  onClick={() => handleAnswer(house)} 
                  className="px-6 py-3 rounded-xl bg-orchid hover:bg-purple-500 transition text-white"
                >
                  {ans}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {revealing && (
          <motion.div 
            key="reveal"
            initial={{opacity:0, scale:0.9}} 
            animate={{opacity:1, scale:1}} 
            exit={{opacity:0}} 
            transition={{duration:0.6, ease:'easeOut'}}
            className="relative z-10"
          >
            <motion.div 
              initial={{scale:0.6}} 
              animate={{scale:1.1}} 
              transition={{duration:0.5, repeat:1, repeatType:"reverse"}} 
              className="text-6xl mb-4"
            >
              🪄
            </motion.div>
            <p className="text-xl">The portal whispers…</p>
            <h2 className="text-4xl font-bold mt-2">{revealing}!</h2>
            <p className="mt-4 text-lg opacity-80">Now explore the shop and discover magical items fit for your house ✨</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
