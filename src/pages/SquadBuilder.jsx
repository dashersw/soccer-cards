import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import Formation from '../components/squad/Formation'
import PlayerCard from '../components/cards/PlayerCard'
import { useGameStore } from '../store/gameStore'
import { getSquadRating } from '../utils/matchSimulator'

const POSITION_COMPAT = {
  GK: ['GK'],
  LB: ['LB', 'RB', 'CB'],
  CB: ['CB', 'LB', 'RB', 'CDM'],
  RB: ['RB', 'LB', 'CB'],
  CM: ['CM', 'CDM', 'CAM'],
  LW: ['LW', 'LB', 'CAM', 'ST'],
  RW: ['RW', 'RB', 'CAM', 'ST'],
  ST: ['ST', 'LW', 'RW', 'CAM'],
}

export default function SquadBuilder() {
  const { collection, squad, setSquadSlot, clearSquad } = useGameStore()
  const [pickerOpen, setPickerOpen] = useState(null) // { index, position }
  const [pickerSearch, setPickerSearch] = useState('')

  const squadRating = getSquadRating(squad)
  const filledCount = squad.filter(Boolean).length

  const usedInstanceIds = useMemo(
    () => new Set(squad.filter(Boolean).map((c) => c.instanceId)),
    [squad]
  )

  const availableCards = useMemo(() => {
    if (!pickerOpen) return []
    const compat = POSITION_COMPAT[pickerOpen.position] || [pickerOpen.position]
    let cards = collection.filter(
      (c) => !usedInstanceIds.has(c.instanceId) || squad[pickerOpen.index]?.instanceId === c.instanceId
    )
    // Sort: compatible positions first, then by overall
    cards.sort((a, b) => {
      const aCompat = compat.includes(a.position) ? 0 : 1
      const bCompat = compat.includes(b.position) ? 0 : 1
      if (aCompat !== bCompat) return aCompat - bCompat
      return b.overall - a.overall
    })

    if (pickerSearch) {
      const s = pickerSearch.toLowerCase()
      cards = cards.filter(
        (c) => c.name.toLowerCase().includes(s) || c.position.toLowerCase().includes(s)
      )
    }

    return cards
  }, [pickerOpen, collection, usedInstanceIds, squad, pickerSearch])

  const handleSlotClick = (index, position) => {
    setPickerOpen({ index, position })
    setPickerSearch('')
  }

  const handlePickCard = (card) => {
    if (pickerOpen) {
      setSquadSlot(pickerOpen.index, card)
      setPickerOpen(null)
    }
  }

  const handleRemoveFromSlot = () => {
    if (pickerOpen) {
      setSquadSlot(pickerOpen.index, null)
      setPickerOpen(null)
    }
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Squad Builder</h1>
            <p className="text-gray-400 text-sm">
              {filledCount}/11 positions filled &middot; Squad Rating:{' '}
              <span className="text-yellow-400 font-bold">{squadRating || '—'}</span>
            </p>
          </div>
          <button
            onClick={clearSquad}
            className="px-4 py-2 bg-red-600/20 text-red-400 border border-red-600/30
              rounded-lg text-sm font-medium hover:bg-red-600/30 transition-colors"
          >
            Clear Squad
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formation view */}
          <Formation squad={squad} onSlotClick={handleSlotClick} />

          {/* Squad list */}
          <div className="bg-surface-light rounded-2xl border border-gray-800 p-4">
            <h3 className="font-display text-lg font-bold mb-3">Squad List</h3>
            <div className="space-y-2">
              {squad.map((player, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors
                    ${player ? 'bg-surface hover:bg-gray-800' : 'bg-gray-900/50'}`}
                  onClick={() => handleSlotClick(i, ['GK', 'LB', 'CB', 'CB', 'RB', 'CM', 'CM', 'CM', 'LW', 'RW', 'ST'][i])}
                >
                  <span className="text-xs text-gray-500 w-6 text-center font-display font-bold">
                    {['GK', 'LB', 'CB', 'CB', 'RB', 'CM', 'CM', 'CM', 'LW', 'RW', 'ST'][i]}
                  </span>
                  {player ? (
                    <>
                      <span className="font-bold text-sm w-8 text-center">{player.overall}</span>
                      <span className="text-sm flex-1 truncate">{player.name}</span>
                      <span className="text-xs text-gray-500">{player.position}</span>
                    </>
                  ) : (
                    <span className="text-gray-600 text-sm">Empty slot</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card picker modal */}
        <AnimatePresence>
          {pickerOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setPickerOpen(null)} />
              <motion.div
                className="relative bg-surface-light rounded-2xl border border-gray-700 max-w-3xl w-full max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
              >
                <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-bold text-lg">
                      Select Player for {pickerOpen.position}
                    </h3>
                    <p className="text-gray-500 text-xs">Compatible positions shown first</p>
                  </div>
                  <div className="flex gap-2">
                    {squad[pickerOpen.index] && (
                      <button
                        onClick={handleRemoveFromSlot}
                        className="px-3 py-1.5 bg-red-600/20 text-red-400 border border-red-600/30
                          rounded-lg text-xs font-medium hover:bg-red-600/30 transition-colors"
                      >
                        Remove
                      </button>
                    )}
                    <button
                      onClick={() => setPickerOpen(null)}
                      className="w-8 h-8 rounded-full bg-gray-800 hover:bg-gray-700
                        flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="p-4 border-b border-gray-800">
                  <input
                    type="text"
                    placeholder="Search players..."
                    value={pickerSearch}
                    onChange={(e) => setPickerSearch(e.target.value)}
                    className="w-full bg-surface border border-gray-700 rounded-lg px-3 py-2 text-sm
                      text-gray-200 placeholder-gray-500 focus:border-yellow-400/50 focus:outline-none"
                    autoFocus
                  />
                </div>

                <div className="overflow-y-auto p-4 flex-1">
                  {availableCards.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No cards available. Open some packs first!</p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 justify-items-center">
                      {availableCards.map((card) => {
                        const compat = POSITION_COMPAT[pickerOpen.position] || []
                        const isCompat = compat.includes(card.position)
                        return (
                          <div
                            key={card.instanceId}
                            className={`${!isCompat ? 'opacity-50' : ''}`}
                          >
                            <PlayerCard
                              player={card}
                              size="sm"
                              onClick={() => handlePickCard(card)}
                            />
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
