import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import Card from './Card'

const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']

export default function PlayerHand() {
  const [selectedCard, setSelectedCard] = useState(null)
  const [claimedRank, setClaimedRank] = useState('')
  
  const {
    playerHand,
    players,
    currentPlayer,
    playerName,
    challengePhase,
    playCard
  } = useGameStore()

  const isMyTurn = players[currentPlayer]?.name === playerName && !challengePhase

  const handlePlayCard = () => {
    if (selectedCard !== null && claimedRank) {
      playCard(selectedCard, claimedRank)
      setSelectedCard(null)
      setClaimedRank('')
    }
  }

  return (
    <div className="bg-neutral-800 border border-neutral-700 rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-2 text-white">{playerName}</h2>
      <h3 className="text-lg text-neutral-300 mb-4">Your Hand</h3>
      
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2 justify-center">
          {playerHand.map((card, index) => (
            <Card
              key={index}
              value={typeof card === 'string' ? card : card.rank}
              suit={typeof card === 'object' ? card.suit : null}
              isSelected={selectedCard === index}
              onClick={() => isMyTurn && setSelectedCard(index)}
              isClickable={isMyTurn}
              size="normal"
            />
          ))}
        </div>

        {isMyTurn && selectedCard !== null && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div>
              <label className="block text-sm font-medium mb-3 text-center">
                What rank will you claim this card is?
              </label>
              <div className="grid grid-cols-7 gap-1 mb-3">
                {RANKS.map(rank => (
                  <motion.div
                    key={rank}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setClaimedRank(rank)}
                    className={`cursor-pointer ${
                      claimedRank === rank ? 'ring-2 ring-blue-500' : ''
                    }`}
                  >
                    <Card
                      value={rank}
                      size="small"
                      isClickable={true}
                      isSelected={claimedRank === rank}
                    />
                  </motion.div>
                ))}
              </div>
              {claimedRank && (
                <div className="text-center">
                  <div className="text-sm text-neutral-300 mb-2">
                    Selected: <span className="text-yellow-400 font-bold">{claimedRank}</span>
                  </div>
                  <div className="flex items-center justify-center gap-4 mb-2">
                    <div className="text-center">
                      <div className="text-xs text-neutral-300 mb-1">Your actual card:</div>
                      <Card
                        value={typeof playerHand[selectedCard] === 'string' ? playerHand[selectedCard] : playerHand[selectedCard].rank}
                        suit={typeof playerHand[selectedCard] === 'object' ? playerHand[selectedCard].suit : null}
                        size="small"
                        isClickable={false}
                      />
                    </div>
                    <div className="text-lg">
                      {(typeof playerHand[selectedCard] === 'string' ? playerHand[selectedCard] : playerHand[selectedCard].rank) === claimedRank ? '=' : '≠'}
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-neutral-300 mb-1">You will claim:</div>
                      <Card
                        value={claimedRank}
                        size="small"
                        isClickable={false}
                      />
                    </div>
                  </div>
                  <div className="text-xs text-center">
                    {(typeof playerHand[selectedCard] === 'string' ? playerHand[selectedCard] : playerHand[selectedCard].rank) === claimedRank ? 
                      <span className="text-emerald-500">Truthful play</span> : 
                      <span className="text-rose-600">This would be a bluff!</span>
                    }
                  </div>
                </div>
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handlePlayCard}
              disabled={!claimedRank}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-neutral-600 disabled:cursor-not-allowed rounded-lg font-medium text-white transition-colors"
            >
              Play Card
            </motion.button>
            
            <button
              onClick={() => {
                setSelectedCard(null)
                setClaimedRank('')
              }}
              className="w-full py-2 bg-neutral-600 hover:bg-neutral-700 rounded-lg font-medium text-white transition-colors"
            >
              Cancel
            </button>
          </motion.div>
        )}

        {!isMyTurn && !challengePhase && (
          <div className="text-center text-neutral-300">
            Wait for your turn...
          </div>
        )}
      </div>
    </div>
  )
}