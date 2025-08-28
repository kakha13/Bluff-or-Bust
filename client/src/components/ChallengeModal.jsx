import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'

export default function ChallengeModal() {
  const [timeLeft, setTimeLeft] = useState(10)
  
  const {
    challengePhase,
    lastPlay,
    playerName,
    challengeBluff
  } = useGameStore()

  useEffect(() => {
    if (challengePhase) {
      setTimeLeft(10)
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer)
            return 0
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(timer)
    }
  }, [challengePhase])

  const canChallenge = challengePhase && 
    lastPlay && 
    lastPlay.player !== playerName

  console.log('ChallengeModal render check:', { challengePhase, lastPlay })
  if (!challengePhase || !lastPlay) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-neutral-800 border border-neutral-700 rounded-xl p-6 max-w-md w-full"
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4 text-rose-600">
              Challenge Phase!
            </h2>
            
            <div className="mb-4">
              <div className="text-lg mb-2">
                <span className="text-yellow-400">{lastPlay.player}</span>
                <span className="text-neutral-300"> claims to have played a </span>
                <span className="text-emerald-500 font-bold">
                  {lastPlay.claimedRank}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-3xl font-bold text-yellow-400 mb-2">
                {timeLeft}
              </div>
              <div className="text-sm text-neutral-300">
                seconds to challenge
              </div>
              <div className="w-full bg-neutral-700 rounded-full h-2 mt-2">
                <motion.div
                  className="bg-yellow-400 h-2 rounded-full"
                  initial={{ width: '100%' }}
                  animate={{ width: `${(timeLeft / 10) * 100}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>

            {canChallenge ? (
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={challengeBluff}
                  className="w-full py-3 bg-rose-600 hover:bg-rose-700 rounded-lg font-medium text-white transition-colors"
                >
                  Challenge Bluff!
                </motion.button>
                <div className="text-sm text-neutral-300">
                  Click to challenge if you think they're lying
                </div>
              </div>
            ) : (
              <div className="text-neutral-300">
                {lastPlay.player === playerName ? 
                  "You can't challenge your own play" :
                  "Waiting for other players..."
                }
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}