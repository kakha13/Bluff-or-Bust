import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGameStore } from '../store/gameStore'
import RulesModal from './RulesModal'

export default function Lobby() {
  const [inputName, setInputName] = useState('')
  const [inputRoom, setInputRoom] = useState('')
  const [showRules, setShowRules] = useState(false)
  
  const {
    playerName,
    roomCode,
    players,
    gameState,
    error,
    setPlayerName,
    createRoom,
    joinRoom,
    setReady
  } = useGameStore()

  const handleSetName = () => {
    if (inputName.trim()) {
      setPlayerName(inputName.trim())
    }
  }

  const handleCreateRoom = () => {
    if (playerName) {
      createRoom()
    }
  }

  const handleJoinRoom = () => {
    if (playerName && inputRoom.trim()) {
      joinRoom(inputRoom.trim().toUpperCase())
    }
  }

  if (!playerName) {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-neutral-800 border border-neutral-700 p-8 rounded-xl shadow-xl max-w-md w-full mx-4"
        >
          <h1 className="text-3xl font-bold text-center mb-6 text-yellow-400">
            Bluff or Bust
          </h1>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Enter your name:
              </label>
              <input
                type="text"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSetName()}
                className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-xl focus:outline-none focus:border-yellow-400 text-white"
                placeholder="Player name"
                maxLength={20}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSetName}
              disabled={!inputName.trim()}
              className="w-full py-2 bg-yellow-500 hover:bg-yellow-600 disabled:bg-neutral-600 disabled:cursor-not-allowed rounded-xl font-medium text-black transition-colors"
            >
              Continue
            </motion.button>
          </div>
        </motion.div>

        <RulesModal 
          isOpen={showRules} 
          onClose={() => setShowRules(false)} 
        />
      </div>
    )
  }

  if (!roomCode) {
    return (
      <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-neutral-800 border border-neutral-700 p-8 rounded-xl shadow-xl max-w-md w-full mx-4"
        >
          <h1 className="text-2xl font-bold text-center mb-6 text-yellow-400">
            Welcome, {playerName}!
          </h1>
          
          {error && (
            <div className="mb-4 p-3 bg-red-800 text-red-200 rounded-xl text-sm">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCreateRoom}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 rounded-xl font-medium text-white transition-colors"
            >
              Create New Room
            </motion.button>
            
            <div className="text-center text-neutral-300">or</div>
            
            <div>
              <input
                type="text"
                value={inputRoom}
                onChange={(e) => setInputRoom(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleJoinRoom()}
                className="w-full px-3 py-2 bg-neutral-700 border border-neutral-600 rounded-xl focus:outline-none focus:border-yellow-400 text-white mb-3"
                placeholder="Room code (e.g. ABC123)"
                maxLength={6}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleJoinRoom}
                disabled={!inputRoom.trim()}
                className="w-full py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-neutral-600 disabled:cursor-not-allowed rounded-xl font-medium text-white transition-colors"
              >
                Join Room
              </motion.button>
            </div>
          </div>
        </motion.div>

        <RulesModal 
          isOpen={showRules} 
          onClose={() => setShowRules(false)} 
        />
      </div>
    )
  }

  const currentPlayer = players.find(p => p.name === playerName)
  const isReady = currentPlayer?.ready || false
  const allReady = players.length >= 3 && players.every(p => p.ready)

  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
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

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-neutral-800 border border-neutral-700 p-8 rounded-xl shadow-xl max-w-md w-full mx-4"
      >
        <h1 className="text-2xl font-bold text-center mb-4 text-yellow-400">
          Room: {roomCode}
        </h1>
        
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">
            Players ({players.length}/6):
          </h3>
          <div className="space-y-2">
            {players.map((player, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-2 rounded ${
                  player.ready ? 'bg-green-800' : 'bg-neutral-700'
                }`}
              >
                <span>{player.name}</span>
                <span className="text-sm">
                  {player.ready ? '✓ Ready' : 'Not ready'}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="space-y-3">
          {!isReady && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={setReady}
              className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 rounded-xl font-medium text-black transition-colors"
            >
              Ready to Play
            </motion.button>
          )}
          
          {allReady && (
            <div className="text-center text-green-400 font-semibold">
              Starting game...
            </div>
          )}
          
          {players.length < 3 && (
            <div className="text-center text-neutral-300 text-sm">
              Need at least 3 players to start
            </div>
          )}
        </div>
      </motion.div>

      <RulesModal 
        isOpen={showRules} 
        onClose={() => setShowRules(false)} 
      />
    </div>
  )
}