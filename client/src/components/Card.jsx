import { motion } from 'framer-motion'
import { getCardImagePath, getCardBackImagePath, generateSuitForRank } from '../utils/cardUtils'

export default function Card({ 
  value, 
  suit = null,
  isSelected = false, 
  onClick = null, 
  isClickable = true,
  size = 'normal',
  showBack = false 
}) {
  // Determine the actual suit to use
  const actualSuit = suit || generateSuitForRank(value)
  
  // Get the appropriate image path
  const imagePath = showBack ? getCardBackImagePath() : getCardImagePath(value, actualSuit)
  
  const sizeClasses = {
    small: 'w-12 h-16',
    normal: 'w-16 h-24', 
    large: 'w-20 h-28'
  }

  return (
    <motion.div
      whileHover={isClickable ? { scale: 1.05 } : {}}
      onClick={onClick}
      className={`
        ${sizeClasses[size]} 
        ${isClickable ? 'cursor-pointer' : 'cursor-default'}
        overflow-hidden
        shadow-lg relative
        ${isSelected ? 'ring-2 ring-yellow-400 transform -translate-y-2' : ''}
        transition-all duration-200
      `}
    >
      {imagePath ? (
        <img
          src={imagePath}
          alt={showBack ? 'Card back' : `${value} of ${actualSuit}`}
          className="w-full h-full object-fit"
          draggable={false}
        />
      ) : (
        // Fallback if image path is not available
        <div className="w-full h-full bg-white border-2 border-gray-300 flex items-center justify-center text-black">
          <div className="text-center">
            <div className="font-bold">{value}</div>
            {actualSuit && <div>{actualSuit}</div>}
          </div>
        </div>
      )}
    </motion.div>
  )
}