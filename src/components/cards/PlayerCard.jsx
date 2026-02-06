import { getFlag, rarityGradient } from '../../utils/helpers'

const statLabels = ['PAC', 'SHO', 'PAS', 'DEF', 'DRI', 'PHY']
const statKeys = ['pace', 'shooting', 'passing', 'defending', 'dribbling', 'physical']

export default function PlayerCard({ player, size = 'md', onClick, className = '' }) {
  const sizeClasses = {
    sm: 'w-32 h-48',
    md: 'w-44 h-64',
    lg: 'w-56 h-80',
  }

  const textSizes = {
    sm: { overall: 'text-xl', name: 'text-[10px]', pos: 'text-[8px]', stat: 'text-[7px]' },
    md: { overall: 'text-3xl', name: 'text-xs', pos: 'text-[10px]', stat: 'text-[9px]' },
    lg: { overall: 'text-4xl', name: 'text-sm', pos: 'text-xs', stat: 'text-[10px]' },
  }

  const ts = textSizes[size]

  return (
    <div
      onClick={onClick}
      className={`${sizeClasses[size]} relative rounded-xl overflow-hidden cursor-pointer
        bg-gradient-to-br ${rarityGradient(player.rarity)}
        shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-200
        border border-white/20 select-none ${className}`}
    >
      {/* Card inner content */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

      <div className="relative h-full flex flex-col justify-between p-2">
        {/* Top section: Overall + Position */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col items-center">
            <span className={`${ts.overall} font-display font-bold text-white drop-shadow-lg leading-none`}>
              {player.overall}
            </span>
            <span className={`${ts.pos} font-display font-semibold text-white/90 uppercase tracking-wider`}>
              {player.position}
            </span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className={`${ts.pos} leading-none`}>{getFlag(player.nationality)}</span>
          </div>
        </div>

        {/* Player silhouette area */}
        <div className="flex-1 flex items-center justify-center">
          <div className={`${size === 'sm' ? 'w-14 h-14' : size === 'md' ? 'w-20 h-20' : 'w-24 h-24'}
            rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center
            border-2 border-white/20`}
          >
            <span className={`${size === 'sm' ? 'text-2xl' : size === 'md' ? 'text-3xl' : 'text-4xl'}`}>
              {player.position === 'GK' ? '🧤' : '⚽'}
            </span>
          </div>
        </div>

        {/* Name + Club */}
        <div className="text-center mb-1">
          <div className={`${ts.name} font-display font-bold text-white uppercase tracking-wide truncate`}>
            {player.name}
          </div>
          <div className={`${ts.pos} text-white/70 truncate`}>
            {player.club}
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-x-2 gap-y-0.5 bg-black/30 rounded-lg p-1.5 backdrop-blur-sm">
          {statKeys.map((key, i) => (
            <div key={key} className="flex items-center justify-between">
              <span className={`${ts.stat} text-white/60 font-medium`}>{statLabels[i]}</span>
              <span className={`${ts.stat} text-white font-bold`}>{player.stats[key]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
