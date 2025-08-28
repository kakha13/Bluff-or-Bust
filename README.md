# Bluff or Bust - Multiplayer Card Game

A real-time multiplayer card game where players bluff about the cards they play. Challenge other players' claims and try to finish with the fewest cards!

## Features

- **Real-time multiplayer**: 3-6 players per game
- **Bluffing mechanics**: Players can lie about their cards
- **Challenge system**: Call out other players' bluffs
- **Modern UI**: Built with React and Tailwind CSS
- **Smooth animations**: Powered by Framer Motion

## How to Play

1. Each player starts with 3 cards
2. On your turn, play a card and claim its rank (can be truthful or a bluff)
3. Other players have 10 seconds to challenge your claim
4. If challenged:
   - **Truth**: Challenger gets 2 penalty cards
   - **Bluff**: You get 2 penalty cards
5. Game ends when deck is empty
6. Player with fewest cards wins!

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Zustand
- **Backend**: Node.js, Express, Socket.io
- **Real-time Communication**: WebSockets

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install root dependencies:
   ```bash
   npm run install:all
   ```

3. Start the development servers:
   ```bash
   npm run dev
   ```

This will start:
- Backend server on http://localhost:5000
- Frontend client on http://localhost:3000

### Manual Setup

If you prefer to start servers individually:

```bash
# Terminal 1 - Backend
cd server
npm install
npm run dev

# Terminal 2 - Frontend  
cd client
npm install
npm run dev
```

## Game Flow

1. **Lobby**: Create or join a room with room code
2. **Waiting**: All players must click "Ready" (3-6 players needed)
3. **Playing**: Take turns playing cards and making claims
4. **Challenge**: Players can challenge the last play
5. **Results**: See final scores and winner

## Development

### Project Structure

```
bluff-or-bust/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── store/
├── server/          # Node.js backend
└── package.json     # Root package with scripts
```

### Scripts

- `npm run dev` - Start both client and server
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run install:all` - Install all dependencies

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repo to Vercel
2. Set build directory to `client`
3. Set build command to `npm run build`

### Backend (Render/Heroku)
1. Deploy the `server` directory
2. Set start command to `npm start`
3. Configure environment variable `PORT`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or building upon!