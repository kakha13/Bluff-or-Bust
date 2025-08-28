const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

const rooms = new Map();

const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const SUITS = ['♠', '♥', '♦', '♣'];

function createDeck() {
  const deck = [];
  for (let suit of SUITS) {
    for (let rank of RANKS) {
      deck.push({ rank, suit, id: `${rank}${suit}` });
    }
  }
  return shuffleDeck(deck);
}

function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function dealCards(players, deck) {
  players.forEach(player => {
    player.hand = [];
    for (let i = 0; i < 3; i++) {
      if (deck.length > 0) {
        player.hand.push(deck.pop());
      }
    }
  });
}

function generateRoomCode() {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('create-room', (playerName) => {
    const roomCode = generateRoomCode();
    const room = {
      code: roomCode,
      players: [{
        id: socket.id,
        name: playerName,
        hand: [],
        ready: false
      }],
      gameState: 'waiting',
      deck: [],
      currentPlayer: 0,
      lastPlay: null,
      challengeTimer: null
    };
    
    rooms.set(roomCode, room);
    socket.join(roomCode);
    socket.emit('room-created', { roomCode, players: room.players });
  });

  socket.on('join-room', ({ roomCode, playerName }) => {
    console.log(`Player ${playerName} trying to join room ${roomCode}`);
    const room = rooms.get(roomCode);
    if (!room) {
      console.log(`Room ${roomCode} not found`);
      socket.emit('error', 'Room not found');
      return;
    }
    
    if (room.players.length >= 6) {
      socket.emit('error', 'Room is full');
      return;
    }

    if (room.gameState !== 'waiting') {
      socket.emit('error', 'Game already in progress');
      return;
    }

    const player = {
      id: socket.id,
      name: playerName,
      hand: [],
      ready: false
    };

    room.players.push(player);
    socket.join(roomCode);
    
    console.log(`Player ${playerName} successfully joined room ${roomCode}. Players: ${room.players.map(p => p.name).join(', ')}`);
    
    socket.emit('room-joined', { roomCode, players: room.players });
    io.to(roomCode).emit('player-joined', { players: room.players });
  });

  socket.on('player-ready', (roomCode) => {
    const room = rooms.get(roomCode);
    if (!room) return;

    const player = room.players.find(p => p.id === socket.id);
    if (player) {
      player.ready = true;
      console.log(`Player ${player.name} is ready in room ${roomCode}`);
      io.to(roomCode).emit('player-ready-update', { players: room.players });

      const readyCount = room.players.filter(p => p.ready).length;
      console.log(`Ready players: ${readyCount}/${room.players.length}`);

      if (room.players.length >= 3 && room.players.every(p => p.ready)) {
        console.log('All players ready, starting game...');
        startGame(room, roomCode);
      }
    }
  });

  socket.on('play-card', ({ roomCode, cardIndex, claimedRank }) => {
    console.log(`Play card event received from ${socket.id}: cardIndex=${cardIndex}, claimedRank=${claimedRank}, roomCode=${roomCode}`);
    
    const room = rooms.get(roomCode);
    if (!room || room.gameState !== 'playing') {
      console.log(`Play card rejected: room not found or not in playing state. Room exists: ${!!room}, gameState: ${room?.gameState}`);
      return;
    }

    const player = room.players.find(p => p.id === socket.id);
    const currentPlayerMatch = room.players[room.currentPlayer].id === socket.id;
    if (!player || !currentPlayerMatch) {
      console.log(`Play card rejected: player not found or not their turn. Player exists: ${!!player}, currentPlayerMatch: ${currentPlayerMatch}`);
      return;
    }

    console.log(`Player ${player.name} playing card at index ${cardIndex}. Hand length: ${player.hand.length}`);
    
    if (cardIndex < 0 || cardIndex >= player.hand.length) {
      console.log(`Invalid card index ${cardIndex} for hand of length ${player.hand.length}`);
      return;
    }
    
    const playedCard = player.hand.splice(cardIndex, 1)[0];
    console.log(`Played card:`, playedCard);
    
    room.lastPlay = {
      player: player.name,
      claimedRank,
      actualCard: playedCard,
      playerId: socket.id
    };

    room.gameState = 'challenge-phase';
    
    console.log(`Emitting card-played event to room ${roomCode}, entering challenge phase`);
    
    io.to(roomCode).emit('card-played', {
      player: player.name,
      claimedRank,
      players: room.players.map(p => ({
        ...p,
        hand: p.id === socket.id ? p.hand : { length: p.hand.length }
      }))
    });

    setTimeout(() => {
      if (room.gameState === 'challenge-phase') {
        nextTurn(room, roomCode);
      }
    }, 10000);
  });

  socket.on('challenge-bluff', (roomCode) => {
    const room = rooms.get(roomCode);
    if (!room || room.gameState !== 'challenge-phase' || !room.lastPlay) return;

    const challenger = room.players.find(p => p.id === socket.id);
    if (!challenger || room.lastPlay.playerId === socket.id) return;

    const wasBluff = room.lastPlay.actualCard.rank !== room.lastPlay.claimedRank;
    
    if (wasBluff) {
      const liar = room.players.find(p => p.id === room.lastPlay.playerId);
      for (let i = 0; i < 2 && room.deck.length > 0; i++) {
        liar.hand.push(room.deck.pop());
      }
      io.to(roomCode).emit('bluff-result', {
        wasBluff: true,
        actualCard: room.lastPlay.actualCard,
        claimedRank: room.lastPlay.claimedRank,
        challenger: challenger.name,
        penalized: liar.name,
        players: room.players.map(p => ({
          ...p,
          hand: { length: p.hand.length }
        }))
      });
    } else {
      for (let i = 0; i < 2 && room.deck.length > 0; i++) {
        challenger.hand.push(room.deck.pop());
      }
      io.to(roomCode).emit('bluff-result', {
        wasBluff: false,
        actualCard: room.lastPlay.actualCard,
        claimedRank: room.lastPlay.claimedRank,
        challenger: challenger.name,
        penalized: challenger.name,
        players: room.players.map(p => ({
          ...p,
          hand: { length: p.hand.length }
        }))
      });
    }

    setTimeout(() => {
      nextTurn(room, roomCode);
    }, 3000);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    
    for (let [roomCode, room] of rooms.entries()) {
      const playerIndex = room.players.findIndex(p => p.id === socket.id);
      if (playerIndex !== -1) {
        room.players.splice(playerIndex, 1);
        
        if (room.players.length === 0) {
          rooms.delete(roomCode);
        } else {
          io.to(roomCode).emit('player-left', { players: room.players });
          
          if (room.gameState === 'playing' && room.currentPlayer >= room.players.length) {
            room.currentPlayer = 0;
          }
        }
        break;
      }
    }
  });
});

function startGame(room, roomCode) {
  room.gameState = 'playing';
  room.deck = createDeck();
  dealCards(room.players, room.deck);
  room.currentPlayer = 0;
  
  console.log(`Starting game in room ${roomCode} with ${room.players.length} players`);
  
  const gameStartData = {
    players: room.players.map((player, index) => ({
      id: player.id,
      name: player.name,
      hand: { length: player.hand.length }
    })),
    currentPlayer: 0
  };
  
  io.to(roomCode).emit('game-started', gameStartData);
  console.log('Game started event emitted to room', roomCode);

  room.players.forEach(player => {
    io.to(player.id).emit('your-hand', player.hand);
    console.log(`Sent hand to player ${player.name}: ${player.hand.length} cards`);
  });
}

function nextTurn(room, roomCode) {
  room.gameState = 'playing';
  room.currentPlayer = (room.currentPlayer + 1) % room.players.length;
  
  const gameEnded = checkGameEnd(room);
  
  if (gameEnded) {
    const scores = room.players.map(p => ({
      name: p.name,
      score: p.hand.length
    })).sort((a, b) => a.score - b.score);
    
    io.to(roomCode).emit('game-ended', { scores });
    room.gameState = 'ended';
  } else {
    io.to(roomCode).emit('next-turn', {
      currentPlayer: room.currentPlayer,
      players: room.players.map(p => ({
        ...p,
        hand: { length: p.hand.length }
      }))
    });
  }
}

function checkGameEnd(room) {
  return room.deck.length === 0 || room.players.some(p => p.hand.length === 0);
}

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});