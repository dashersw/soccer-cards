import PositionSlot from './PositionSlot'

// 4-3-3 formation positions (percentages for layout)
const FORMATION_433 = [
  { index: 0, position: 'GK', label: 'GK', top: 88, left: 50 },
  { index: 1, position: 'LB', label: 'LB', top: 72, left: 12 },
  { index: 2, position: 'CB', label: 'CB', top: 72, left: 35 },
  { index: 3, position: 'CB', label: 'CB', top: 72, left: 65 },
  { index: 4, position: 'RB', label: 'RB', top: 72, left: 88 },
  { index: 5, position: 'CM', label: 'CM', top: 48, left: 22 },
  { index: 6, position: 'CM', label: 'CM', top: 44, left: 50 },
  { index: 7, position: 'CM', label: 'CM', top: 48, left: 78 },
  { index: 8, position: 'LW', label: 'LW', top: 18, left: 15 },
  { index: 9, position: 'RW', label: 'RW', top: 18, left: 85 },
  { index: 10, position: 'ST', label: 'ST', top: 12, left: 50 },
]

export default function Formation({ squad, onSlotClick }) {
  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-[3/4] bg-gradient-to-b from-green-900 via-green-800 to-green-900 rounded-2xl border-2 border-green-700 overflow-hidden">
      {/* Pitch markings */}
      <div className="absolute inset-0">
        {/* Center circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border-2 border-white/15 rounded-full" />
        {/* Center line */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-white/10" />
        {/* Penalty area top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-16 border-b-2 border-l-2 border-r-2 border-white/10 rounded-b-lg" />
        {/* Penalty area bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-16 border-t-2 border-l-2 border-r-2 border-white/10 rounded-t-lg" />
      </div>

      {/* Position slots */}
      {FORMATION_433.map((pos) => (
        <PositionSlot
          key={pos.index}
          position={pos}
          player={squad[pos.index]}
          onClick={() => onSlotClick(pos.index, pos.position)}
        />
      ))}
    </div>
  )
}

export { FORMATION_433 }
