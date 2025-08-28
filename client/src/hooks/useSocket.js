import { useEffect } from 'react'
import { io } from 'socket.io-client'
import { useGameStore } from '../store/gameStore'

export function useSocket() {
  const {
    socket,
    setSocket,
    setGameState,
    setRoomCode,
    setPlayers,
    setCurrentPlayer,
    setPlayerHand,
    setLastPlay,
    setChallengePhase,
    setGameResult,
    setBluffResult,
    setError
  } = useGameStore()

  useEffect(() => {
    const newSocket = io('http://localhost:5000')
    setSocket(newSocket)

    newSocket.on('connect', () => {
      console.log('Connected to server')
    })

    newSocket.on('disconnect', () => {
      console.log('Disconnected from server')
    })

    newSocket.on('room-created', ({ roomCode, players }) => {
      setRoomCode(roomCode)
      setPlayers(players)
      setError(null)
    })

    newSocket.on('room-joined', ({ roomCode, players }) => {
      console.log('Successfully joined room:', roomCode, 'Players:', players)
      setRoomCode(roomCode)
      setPlayers(players)
      setError(null)
    })

    newSocket.on('player-joined', ({ players }) => {
      setPlayers(players)
      setError(null)
    })

    newSocket.on('player-ready-update', ({ players }) => {
      setPlayers(players)
    })

    newSocket.on('game-started', ({ players, currentPlayer }) => {
      console.log('Game started event received', { players, currentPlayer })
      setGameState('playing')
      setPlayers(players)
      setCurrentPlayer(currentPlayer)
      setChallengePhase(false)
    })

    newSocket.on('your-hand', (hand) => {
      console.log('Received player hand:', hand)
      setPlayerHand(hand)
    })

    newSocket.on('card-played', ({ player, claimedRank, players }) => {
      console.log('Card played event received:', { player, claimedRank, players })
      setLastPlay({ player, claimedRank })
      setPlayers(players)
      setChallengePhase(true)
      console.log('Challenge phase set to true')
    })

    newSocket.on('bluff-result', ({ wasBluff, actualCard, challenger, penalized, players, claimedRank }) => {
      const result = {
        wasBluff,
        actualCard,
        challenger,
        penalized,
        claimedRank
      }
      
      setPlayers(players)
      setChallengePhase(false)
      setBluffResult(result)
      
      // Clear bluff result after 4 seconds
      setTimeout(() => {
        setBluffResult(null)
      }, 4000)
      
      console.log('Bluff result:', result)
    })

    newSocket.on('next-turn', ({ currentPlayer, players }) => {
      setCurrentPlayer(currentPlayer)
      setPlayers(players)
      setLastPlay(null)
      setChallengePhase(false)
    })

    newSocket.on('game-ended', ({ scores }) => {
      setGameState('ended')
      setGameResult({ scores })
    })

    newSocket.on('player-left', ({ players }) => {
      setPlayers(players)
    })

    newSocket.on('error', (message) => {
      setError(message)
    })

    return () => {
      newSocket.disconnect()
    }
  }, [])

  return socket
}