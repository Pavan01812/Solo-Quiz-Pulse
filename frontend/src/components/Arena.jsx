import React, { useState, useEffect } from 'react'
import { Heart, Coins, ShieldAlert } from 'lucide-react'

const glassClass = "bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl"

export default function Arena({ gameData, onEnd }) {
  const [qIndex, setQIndex] = useState(0)
  const [hearts, setHearts] = useState(3)
  const [coins, setCoins] = useState(0)
  const [score, setScore] = useState(0)
  const [timer, setTimer] = useState(15)
  const [hiddenOptions, setHiddenOptions] = useState([])

  const currentQuestion = gameData.questions[qIndex]

  useEffect(() => {
    if (timer <= 0) {
      handleAnswer('TIMEOUT')
      return
    }
    const interval = setInterval(() => setTimer(t => t - 1), 1000)
    return () => clearInterval(interval)
  }, [timer])

  const handleAnswer = (selectedAnswer) => {
    if (selectedAnswer === currentQuestion.answer) {
      setScore(s => s + (timer * 10) + 50)
      setCoins(c => c + 15)
    } else {
      setHearts(h => h - 1)
      if (hearts - 1 <= 0) {
        onEnd(score)
        return
      }
    }

    if (qIndex + 1 < gameData.questions.length) {
      setQIndex(i => i + 1)
      setTimer(15)
      setHiddenOptions([])
    } else {
      onEnd(score)
    }
  }

  const buyFiftyFifty = () => {
    if (coins >= 20 && hiddenOptions.length === 0) {
      setCoins(c => c - 20)
      const wrongAnswers = currentQuestion.options
        .filter(opt => opt !== currentQuestion.answer)
        .slice(0, 2)
      setHiddenOptions(wrongAnswers)
    }
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className={`flex justify-between items-center ${glassClass} p-4 mb-6`}>
        <div className="flex gap-2 text-red-500">
          {[...Array(3)].map((_, i) => (
            <Heart key={i} fill={i < hearts ? 'currentColor' : 'none'} className="transition-all" />
          ))}
        </div>
        <div className="text-3xl font-mono font-bold text-cyan-400">{timer}s</div>
        <div className="flex items-center gap-6">
          <span className="text-yellow-500 flex items-center gap-2 font-bold text-lg bg-yellow-500/10 px-3 py-1 rounded-lg">
            <Coins size={20} /> {coins}
          </span>
          <span className="text-purple-400 font-bold text-xl">{score.toLocaleString()} pts</span>
        </div>
      </div>

      <div className={`${glassClass} p-12 text-center mb-6 relative overflow-hidden`}>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500"></div>
        <span className="text-xs text-cyan-400 uppercase tracking-widest font-bold mb-4 block">
          {gameData.domain} - Question {qIndex + 1}
        </span>
        <h2 className="text-3xl font-bold leading-relaxed">{currentQuestion?.question || 'Loading...'}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {currentQuestion?.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(opt)}
            disabled={hiddenOptions.includes(opt)}
            className={`${glassClass} p-6 text-lg font-medium text-left transition-all ${
              hiddenOptions.includes(opt)
                ? 'opacity-10 cursor-not-allowed grayscale'
                : 'hover:bg-white/10 hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]'
            }`}
          >
            <span className="text-slate-500 font-black mr-4">{String.fromCharCode(65 + i)}</span>
            {opt}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          onClick={buyFiftyFifty}
          className="px-6 py-4 rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-all"
        >
          Spend 20 Coins for 50/50
        </button>
        <button
          onClick={() => onEnd(score)}
          className="px-6 py-4 rounded-2xl bg-red-500 text-white hover:bg-red-400 transition-all"
        >
          End Run
        </button>
      </div>
    </div>
  )
}