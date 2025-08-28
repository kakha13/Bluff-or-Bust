import { create } from 'zustand'

export const useGameStore = create((set, get) => ({
  socket: null,
  gameState: 'lobby',
  playerName: '',
  roomCode: '',
  players: [],
  currentPlayer: 0,
  playerHand: [],
  lastPlay: null,
  challengePhase: false,
  gameResult: null,
  bluffResult: null,
  error: null,

  setSocket: (socket) => set({ socket }),
  
  setPlayerName: (name) => set({ playerName: name }),
  
  setGameState: (state) => {
    console.log('Setting game state to:', state)
    set({ gameState: state })
  },
  
  setRoomCode: (code) => set({ roomCode: code }),
  
  setPlayers: (players) => set({ players }),
  
  setCurrentPlayer: (index) => set({ currentPlayer: index }),
  
  setPlayerHand: (hand) => set({ playerHand: hand }),
  
  setLastPlay: (play) => set({ lastPlay: play }),
  
  setChallengePhase: (phase) => {
    console.log('Setting challenge phase to:', phase)
    set({ challengePhase: phase })
  },
  
  setGameResult: (result) => set({ gameResult: result }),
  
  setBluffResult: (result) => set({ bluffResult: result }),
  
  setError: (error) => set({ error }),
  
  createRoom: () => {
    const { socket, playerName } = get()
    if (socket && playerName) {
      socket.emit('create-room', playerName)
    }
  },
  
  joinRoom: (roomCode) => {
    const { socket, playerName } = get()
    if (socket && playerName && roomCode) {
      console.log('Attempting to join room:', roomCode, 'as player:', playerName)
      socket.emit('join-room', { roomCode, playerName })
    }
  },
  
  setReady: () => {
    const { socket, roomCode } = get()
    if (socket && roomCode) {
      socket.emit('player-ready', roomCode)
    }
  },
  
  playCard: (cardIndex, claimedRank) => {
    const { socket, roomCode } = get()
    if (socket && roomCode) {
      console.log('Emitting play-card event:', { roomCode, cardIndex, claimedRank })
      socket.emit('play-card', { roomCode, cardIndex, claimedRank })
    } else {
      console.log('Cannot play card - missing socket or room code:', { socket: !!socket, roomCode })
    }
  },
  
  challengeBluff: () => {
    const { socket, roomCode } = get()
    if (socket && roomCode) {
      socket.emit('challenge-bluff', roomCode)
    }
  },
  
  resetGame: () => set({
    gameState: 'lobby',
    roomCode: '',
    players: [],
    currentPlayer: 0,
    playerHand: [],
    lastPlay: null,
    challengePhase: false,
    gameResult: null,
    bluffResult: null,
    error: null
  })
}))