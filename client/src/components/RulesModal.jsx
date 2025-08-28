import { motion, AnimatePresence } from 'framer-motion'
import Card from './Card'

export default function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-slate-800 rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-600"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-yellow-400">
              How to Play Bluff or Bust
            </h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white text-2xl font-bold"
            >
              ×
            </button>
          </div>

          <div className="space-y-6 text-slate-300">
            {/* Game Overview */}
            <section>
              <h3 className="text-xl font-bold text-yellow-300 mb-3">🎯 Game Overview</h3>
              <p className="mb-3">
                Bluff or Bust is a multiplayer card game where players try to get rid of all their cards by playing them and claiming their rank. 
                The twist? You can lie about what card you're playing! Other players can challenge your claims.
              </p>
              <div className="bg-slate-700 p-3 rounded-lg">
                <strong>Goal:</strong> Be the player with the fewest cards when the deck runs out.
              </div>
            </section>

            {/* Setup */}
            <section>
              <h3 className="text-xl font-bold text-yellow-300 mb-3">🏁 Game Setup</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>3-6 players can join each game</li>
                <li>Each player starts with 3 cards</li>
                <li>Remaining cards form a penalty deck</li>
                <li>Players take turns clockwise</li>
              </ul>
            </section>

            {/* How to Play */}
            <section>
              <h3 className="text-xl font-bold text-yellow-300 mb-3">🎮 How to Play</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-green-400 mb-2">1. Your Turn</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Select a card from your hand</li>
                    <li>Choose what rank to claim (can be truthful or a bluff)</li>
                    <li>Click "Play Card" - other players see your claim but not the actual card</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-red-400 mb-2">2. Challenge Phase (10 seconds)</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Other players can challenge if they think you're bluffing</li>
                    <li>Timer counts down - act fast!</li>
                    <li>If no one challenges, play continues to next player</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-blue-400 mb-2">3. Challenge Results</h4>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li><strong>If you were truthful:</strong> Challenger gets 2 penalty cards</li>
                    <li><strong>If you were bluffing:</strong> You get 2 penalty cards</li>
                    <li>Actual card is revealed to all players</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Examples */}
            <section>
              <h3 className="text-xl font-bold text-yellow-300 mb-3">💡 Examples</h3>
              
              <div className="space-y-4">
                <div className="bg-slate-700 p-4 rounded-lg">
                  <h4 className="text-green-400 font-semibold mb-2">✅ Example 1: Truthful Play</h4>
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="text-center">
                      <div className="text-xs text-slate-400 mb-1">You have:</div>
                      <Card value="K" size="small" isClickable={false} />
                    </div>
                    <div className="text-2xl">=</div>
                    <div className="text-center">
                      <div className="text-xs text-slate-400 mb-1">You claim:</div>
                      <Card value="K" size="small" isClickable={false} />
                    </div>
                  </div>
                  <p className="text-sm text-center">
                    <strong>Result:</strong> If challenged, you were truthful! Challenger gets 2 cards.
                  </p>
                </div>

                <div className="bg-slate-700 p-4 rounded-lg">
                  <h4 className="text-red-400 font-semibold mb-2">🚨 Example 2: Bluff Play</h4>
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="text-center">
                      <div className="text-xs text-slate-400 mb-1">You have:</div>
                      <Card value="3" size="small" isClickable={false} />
                    </div>
                    <div className="text-2xl text-red-400">≠</div>
                    <div className="text-center">
                      <div className="text-xs text-slate-400 mb-1">You claim:</div>
                      <Card value="A" size="small" isClickable={false} />
                    </div>
                  </div>
                  <p className="text-sm text-center">
                    <strong>Result:</strong> If challenged, you were bluffing! You get 2 cards.
                  </p>
                </div>

                <div className="bg-slate-700 p-4 rounded-lg">
                  <h4 className="text-blue-400 font-semibold mb-2">⏱️ Example 3: No Challenge</h4>
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="text-center">
                      <div className="text-xs text-slate-400 mb-1">You play:</div>
                      <Card value="back" showBack={true} size="small" isClickable={false} />
                    </div>
                    <div className="text-2xl">?</div>
                    <div className="text-center">
                      <div className="text-xs text-slate-400 mb-1">You claim:</div>
                      <Card value="Q" size="small" isClickable={false} />
                    </div>
                  </div>
                  <p className="text-sm text-center">
                    <strong>Result:</strong> 10 seconds pass, no one challenges. Next player's turn!
                  </p>
                </div>
              </div>
            </section>

            {/* Strategy Tips */}
            <section>
              <h3 className="text-xl font-bold text-yellow-300 mb-3">🧠 Strategy Tips</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>Mix it up:</strong> Don't always bluff or always tell the truth</li>
                <li><strong>Watch opponents:</strong> Notice their patterns and behaviors</li>
                <li><strong>Risk vs Reward:</strong> Getting caught bluffing costs you 2 cards</li>
                <li><strong>Challenge wisely:</strong> Wrong challenges also cost you 2 cards</li>
                <li><strong>End game:</strong> Players with fewer cards are more likely to bluff</li>
              </ul>
            </section>

            {/* Winning */}
            <section>
              <h3 className="text-xl font-bold text-yellow-300 mb-3">🏆 Winning</h3>
              <div className="bg-green-800/30 p-4 rounded-lg border border-green-600">
                <p>
                  The game ends when the penalty deck is empty. The player with the <strong>fewest cards</strong> wins!
                  If there's a tie, all tied players share the victory.
                </p>
              </div>
            </section>
          </div>

          <div className="mt-8 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onClose}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-black font-medium rounded-lg transition-colors"
            >
              Got it! Let's Play
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}