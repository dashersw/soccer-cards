import { motion, AnimatePresence } from 'framer-motion'
import PlayerCard from './PlayerCard'
import { rarityText, rarityBorder, getFlag } from '../../utils/helpers'

const statKeys = ['pace', 'shooting', 'passing', 'defending', 'dribbling', 'physical']
const statLabels = { pace: 'Pace', shooting: 'Shooting', passing: 'Passing', defending: 'Defending', dribbling: 'Dribbling', physical: 'Physical' }

function RadarChart({ stats, rarity }) {
  const size = 200
  const center = size / 2
  const radius = 80
  const angleStep = (Math.PI * 2) / 6

  const points = statKeys.map((key, i) => {
    const angle = angleStep * i - Math.PI / 2
    const val = stats[key] / 99
    return {
      x: center + radius * val * Math.cos(angle),
      y: center + radius * val * Math.sin(angle),
      labelX: center + (radius + 20) * Math.cos(angle),
      labelY: center + (radius + 20) * Math.sin(angle),
      key,
    }
  })

  const polygon = points.map((p) => `${p.x},${p.y}`).join(' ')

  const gridLevels = [0.25, 0.5, 0.75, 1.0]
  const gridColor = 'rgba(255,255,255,0.1)'

  const fillColors = {
    bronze: 'rgba(205,127,50,0.3)',
    silver: 'rgba(168,169,173,0.3)',
    gold: 'rgba(255,215,0,0.3)',
    elite: 'rgba(168,85,247,0.3)',
    legend: 'rgba(239,68,68,0.3)',
  }
  const strokeColors = {
    bronze: 'rgba(205,127,50,0.9)',
    silver: 'rgba(168,169,173,0.9)',
    gold: 'rgba(255,215,0,0.9)',
    elite: 'rgba(168,85,247,0.9)',
    legend: 'rgba(239,68,68,0.9)',
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="mx-auto">
      {/* Grid */}
      {gridLevels.map((level) => {
        const pts = statKeys.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2
          return `${center + radius * level * Math.cos(angle)},${center + radius * level * Math.sin(angle)}`
        }).join(' ')
        return <polygon key={level} points={pts} fill="none" stroke={gridColor} strokeWidth="1" />
      })}

      {/* Axis lines */}
      {statKeys.map((_, i) => {
        const angle = angleStep * i - Math.PI / 2
        return (
          <line key={i}
            x1={center} y1={center}
            x2={center + radius * Math.cos(angle)}
            y2={center + radius * Math.sin(angle)}
            stroke={gridColor} strokeWidth="1"
          />
        )
      })}

      {/* Data polygon */}
      <polygon points={polygon} fill={fillColors[rarity]} stroke={strokeColors[rarity]} strokeWidth="2" />

      {/* Labels */}
      {points.map((p) => (
        <text key={p.key}
          x={p.labelX} y={p.labelY}
          textAnchor="middle" dominantBaseline="middle"
          className="fill-gray-400 text-[10px] font-medium uppercase"
        >
          {statLabels[p.key].slice(0, 3)}
        </text>
      ))}
    </svg>
  )
}

export default function CardDetail({ player, onClose, actions }) {
  if (!player) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />

        {/* Modal */}
        <motion.div
          className="relative bg-surface-light rounded-2xl border border-gray-700 max-w-md w-full p-6 shadow-2xl"
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700
              flex items-center justify-center text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>

          <div className="flex flex-col items-center gap-4">
            {/* Card preview */}
            <PlayerCard player={player} size="lg" />

            {/* Info */}
            <div className="text-center">
              <h2 className="text-xl font-display font-bold">{player.name}</h2>
              <p className="text-gray-400 text-sm">
                {getFlag(player.nationality)} {player.club} &middot;{' '}
                <span className={`capitalize font-semibold ${rarityText(player.rarity)}`}>
                  {player.rarity}
                </span>
              </p>
            </div>

            {/* Radar chart */}
            <RadarChart stats={player.stats} rarity={player.rarity} />

            {/* Stat bars */}
            <div className="w-full space-y-1.5">
              {statKeys.map((key) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 w-20 text-right capitalize">{statLabels[key]}</span>
                  <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        player.stats[key] >= 80 ? 'bg-green-500' :
                        player.stats[key] >= 60 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${(player.stats[key] / 99) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold w-8">{player.stats[key]}</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            {actions && (
              <div className="flex gap-2 w-full">
                {actions}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
