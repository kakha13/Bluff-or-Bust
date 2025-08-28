import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'

export default function Scoreboard() {
  const { gameResult, resetGame } = useGameStore()

  if (!gameResult) return null

  const sortedScores = [...gameResult.scores].sort((a, b) => a.score - b.score)
  const winner = sortedScores[0]

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 rounded-lg p-8 max-w-md w-full border border-slate-600"
      >
        <div className="text-center">
          <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="text-3xl font-bold mb-6 text-yellow-400"
          >
            Game Over!
          </motion.h1>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-6"
          >
            <div className="text-xl mb-2">🏆 Winner!</div>
            <div className="text-2xl font-bold text-green-400">
              {winner.name}
            </div>
            <div className="text-sm text-slate-400">
              with {winner.score} cards
            </div>
          </motion.div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Final Scores:</h3>
            <div className="space-y-2">
              {sortedScores.map((player, index) => (
                <motion.div
                  key={player.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * index }}
                  className={`flex justify-between items-center p-3 rounded-lg ${
                    index === 0 
                      ? 'bg-green-800 text-green-200' 
                      : 'bg-slate-700'
                  }`}
                >
                  <span className="flex items-center">
                    <span className="text-lg font-bold mr-2">
                      #{index + 1}
                    </span>
                    {player.name}
                  </span>
                  <span className="font-bold">
                    {player.score} cards
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetGame}
            className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 rounded-lg font-medium text-black transition-colors"
          >
            Play Again
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}