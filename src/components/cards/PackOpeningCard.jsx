import { useState } from 'react'
import { motion } from 'framer-motion'
import PlayerCard from './PlayerCard'

export default function PackOpeningCard({ player, index, onReveal }) {
  const [flipped, setFlipped] = useState(false)

  const handleFlip = () => {
    if (flipped) return
    setFlipped(true)
    onReveal?.(player)
  }

  return (
    <motion.div
      className="w-44 h-64 cursor-pointer"
      style={{ perspective: '1000px' }}
      initial={{ opacity: 0, y: 40, rotateY: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.4 }}
      onClick={handleFlip}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Back of card */}
        <div
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900
            border-2 border-yellow-400/30 flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-center">
            <div className="text-5xl mb-2">⚽</div>
            <div className="font-display text-yellow-400 font-bold tracking-wider text-sm">
              SOCCER CARDS
            </div>
            <div className="text-gray-500 text-xs mt-1">Tap to reveal</div>
          </div>
        </div>

        {/* Front of card */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <PlayerCard player={player} size="md" />
        </div>
      </motion.div>
    </motion.div>
  )
}
