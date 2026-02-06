import { motion } from 'framer-motion'
import { rarityBorder } from '../../utils/helpers'

export default function PositionSlot({ position, player, onClick }) {
  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
      style={{ top: `${position.top}%`, left: `${position.left}%` }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      {player ? (
        <div className={`w-16 h-20 rounded-lg bg-gradient-to-b from-surface-light to-surface
          border-2 ${rarityBorder(player.rarity)} flex flex-col items-center justify-center
          shadow-lg`}
        >
          <span className="text-lg font-display font-bold text-white leading-none">
            {player.overall}
          </span>
          <span className="text-[8px] text-gray-400 uppercase font-semibold">
            {player.position}
          </span>
          <span className="text-[9px] text-gray-300 font-medium truncate max-w-14 text-center leading-tight mt-0.5">
            {player.name.split(' ').pop()}
          </span>
        </div>
      ) : (
        <div className="w-16 h-20 rounded-lg border-2 border-dashed border-white/30
          bg-white/5 flex flex-col items-center justify-center backdrop-blur-sm"
        >
          <span className="text-white/50 text-xl">+</span>
          <span className="text-[10px] text-white/40 font-display font-semibold">
            {position.label}
          </span>
        </div>
      )}
    </motion.div>
  )
}
