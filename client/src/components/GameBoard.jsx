import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import PlayerHand from './PlayerHand'
import ChallengeModal from './ChallengeModal'
import BluffResult from './BluffResult'
import RulesModal from './RulesModal'
import Card from './Card'

export default function GameBoard() {
  const [showRules, setShowRules] = useState(false)
  
  const {
    players,
    currentPlayer,
    playerName,
    lastPlay,
    challengePhase,
    bluffResult
  } = useGameStore()

  const currentPlayerName = players[currentPlayer]?.name
  const isMyTurn = currentPlayerName === playerName

  return (
    <div className="min-h-screen bg-zinc-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Rules Button */}
        <div className="absolute top-4 right-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowRules(true)}
            className="bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded-xl font-medium transition-colors flex items-center gap-2"
          >
            <span>📖</span>
            Rules
          </motion.button>
        </div>

        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-yellow-400 mb-2">
            Bluff or Bust
          </h1>
          <div className="text-lg">
            {challengePhase ? (
              <span className="text-red-400">Challenge Phase!</span>
            ) : isMyTurn ? (
              <span className="text-green-400">Your Turn</span>
            ) : (
              <span className="text-slate-300">
                {currentPlayerName}'s Turn
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-neutral-800 border border-neutral-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold mb-4 text-white">Other Players</h2>
              <div className="grid grid-cols-2 gap-4">
                {players
                  .filter(p => p.name !== playerName)
                  .map((player, index) => (
                    <motion.div
                      key={index}
                      className={`p-4 rounded-xl border-2 ${
                        player.name === currentPlayerName
                          ? 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500'
                          : 'border-neutral-600 bg-neutral-700'
                      }`}
                    >
                      <div className="text-center">
                        <h3 className="font-medium mb-3">{player.name}</h3>
                        <div className="flex justify-center gap-1 mb-2 flex-wrap">
                          {Array.from({ 
                            length: Array.isArray(player.hand) 
                              ? player.hand.length 
                              : player.hand?.length || 0 
                          }).map((_, cardIndex) => (
                            <Card
                              key={cardIndex}
                              value="back"
                              showBack={true}
                              size="small"
                              isClickable={false}
                            />
                          ))}
                        </div>
                        <div className="text-sm text-neutral-300">
                          {Array.isArray(player.hand) 
                            ? player.hand.length 
                            : player.hand?.length || 0} cards
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </div>

            <AnimatePresence>
              {lastPlay && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="mt-6 bg-neutral-800 border border-neutral-700 rounded-xl p-6"
                >
                  <h2 className="text-xl font-semibold mb-4 text-center text-white">
                    Last Play
                  </h2>
                  <div className="text-center">
                    <div className="text-lg mb-4">
                      <span className="text-yellow-400">{lastPlay.player}</span>
                      <span className="text-neutral-300"> claims to have played:</span>
                    </div>
                    <div className="flex justify-center mb-4">
                      <div className="relative">
                        <Card
                          value="back"
                          showBack={true}
                          size="large"
                          isClickable={false}
                        />
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                          {lastPlay.claimedRank}
                        </div>
                      </div>
                    </div>
                    {challengePhase && (
                      <div className="text-rose-600 font-semibold">
                        Challenge this play!
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <PlayerHand />
          </div>
        </div>
      </div>

      <ChallengeModal />
      <BluffResult result={bluffResult} />
      <RulesModal 
        isOpen={showRules} 
        onClose={() => setShowRules(false)} 
      />
    </div>
  )
}