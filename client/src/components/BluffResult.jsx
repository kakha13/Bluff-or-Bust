import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import Card from './Card'

export default function BluffResult({ result }) {
  if (!result) return null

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
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">
              Card Revealed!
            </h2>
            
            <div className="mb-4">
              <div className="flex justify-center gap-8 mb-6">
                <div className="text-center">
                  <div className="text-sm text-neutral-300 mb-2">Actual Card:</div>
                  <Card
                    value={typeof result.actualCard === 'string' ? result.actualCard : result.actualCard.rank}
                    suit={typeof result.actualCard === 'object' ? result.actualCard.suit : null}
                    size="large"
                    isClickable={false}
                  />
                  <div className="text-lg font-bold text-emerald-500 mt-2">
                    {typeof result.actualCard === 'string' ? result.actualCard : result.actualCard.rank}
                  </div>
                </div>
                
                <div className="flex items-center">
                  <div className="text-2xl">{result.wasBluff ? '≠' : '='}</div>
                </div>
                
                <div className="text-center">
                  <div className="text-sm text-neutral-300 mb-2">Claimed Card:</div>
                  <Card
                    value={result.claimedRank}
                    size="large"
                    isClickable={false}
                  />
                  <div className="text-lg font-bold text-blue-500 mt-2">
                    {result.claimedRank}
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg mb-4 ${
              result.wasBluff ? 'bg-rose-800' : 'bg-emerald-800'
            }`}>
              {result.wasBluff ? (
                <div>
                  <div className="text-xl font-bold text-rose-200 mb-2">
                    🚨 BLUFF CAUGHT!
                  </div>
                  <div className="text-rose-200">
                    <span className="font-bold">{result.penalized}</span> gets penalty cards
                  </div>
                </div>
              ) : (
                <div>
                  <div className="text-xl font-bold text-emerald-200 mb-2">
                    ✅ TRUTHFUL PLAY!
                  </div>
                  <div className="text-emerald-200">
                    <span className="font-bold">{result.challenger}</span> gets penalty cards
                  </div>
                </div>
              )}
            </div>

            <div className="text-sm text-neutral-300">
              This modal will close automatically...
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}