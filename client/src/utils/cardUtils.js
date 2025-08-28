import { cardAssets } from './cardAssets'

export function getCardImagePath(rank, suit) {
  if (!rank || !suit) return null
  
  const cardKey = `${rank}${suit}`
  return cardAssets[cardKey] || null
}

export function getCardBackImagePath() {
  return cardAssets['back']
}

// Generate a suit for a rank if no suit is provided (for backwards compatibility)
export function generateSuitForRank(rank) {
  const suits = ['♠', '♥', '♦', '♣']
  const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
  const suitIndex = ranks.indexOf(rank) % 4
  return suits[suitIndex]
}