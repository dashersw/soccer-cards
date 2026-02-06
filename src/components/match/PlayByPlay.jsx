import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const eventIcons = {
  goal: '⚽',
  save: '🧤',
  foul: '🟨',
  shot: '🥅',
}

const eventMessages = {
  goal: (e) => `GOAL! ${e.player} scores!`,
  save: () => 'Great save by the keeper!',
  foul: () => 'Foul committed.',
  shot: () => 'Shot on target!',
}

export default function PlayByPlay({ events, isPlaying, onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (!isPlaying || visibleCount >= events.length) {
      if (isPlaying && visibleCount >= events.length) {
        setTimeout(() => onComplete?.(), 500)
      }
      return
    }

    const timer = setTimeout(() => {
      setVisibleCount((c) => c + 1)
    }, 800)

    return () => clearTimeout(timer)
  }, [isPlaying, visibleCount, events.length, onComplete])

  useEffect(() => {
    setVisibleCount(0)
  }, [events])

  const visibleEvents = events.slice(0, visibleCount)

  return (
    <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
      <AnimatePresence>
        {visibleEvents.map((event, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-center gap-3 p-2 rounded-lg text-sm
              ${event.type === 'goal' ? 'bg-green-900/30 border border-green-700/30' : 'bg-surface'}`}
          >
            <span className="text-gray-500 text-xs w-8 text-right font-mono">
              {event.minute}'
            </span>
            <span className="text-lg">{eventIcons[event.type]}</span>
            <span className={`flex-1 ${event.type === 'goal' ? 'text-green-300 font-semibold' : 'text-gray-400'}`}>
              {eventMessages[event.type](event)}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-full
              ${event.team === 'home' ? 'bg-blue-900/50 text-blue-300' : 'bg-red-900/50 text-red-300'}`}>
              {event.team === 'home' ? 'YOU' : 'OPP'}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>

      {isPlaying && visibleCount < events.length && (
        <div className="flex items-center justify-center py-2">
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-gray-500 text-sm"
          >
            Match in progress...
          </motion.span>
        </div>
      )}
    </div>
  )
}
