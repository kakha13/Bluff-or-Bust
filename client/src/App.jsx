import { useEffect } from 'react'
import { useGameStore } from './store/gameStore'
import { useSocket } from './hooks/useSocket'
import Lobby from './components/Lobby'
import GameBoard from './components/GameBoard'
import Scoreboard from './components/Scoreboard'

function App() {
  const { gameState } = useGameStore()
  const socket = useSocket()
  
  console.log('Current game state:', gameState)

  useEffect(() => {
    return () => {
      if (socket) {
        socket.disconnect()
      }
    }
  }, [socket])

  const renderCurrentView = () => {
    switch (gameState) {
      case 'lobby':
      case 'waiting':
        return <Lobby />
      case 'playing':
        return <GameBoard />
      case 'ended':
        return <Scoreboard />
      default:
        return <Lobby />
    }
  }

  return (
    <div className="App">
      {renderCurrentView()}
    </div>
  )
}

export default App