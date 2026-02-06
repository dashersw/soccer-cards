import { motion } from 'framer-motion'
import { formatCoins } from '../../utils/helpers'

export default function MatchResult({ result, onPlayAgain, onGoHome }) {
  const resultColors = {
    win: 'text-green-400',
    draw: 'text-yellow-400',
    loss: 'text-red-400',
  }

  const resultLabels = {
    win: 'VICTORY!',
    draw: 'DRAW',
    loss: 'DEFEAT',
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <h2 className={`text-5xl font-display font-bold mb-4 ${resultColors[result.result]}`}>
        {resultLabels[result.result]}
      </h2>

      <div className="flex items-center justify-center gap-8 mb-6">
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-1">Your Team</p>
          <p className="text-4xl font-display font-bold">{result.homeGoals}</p>
          <p className="text-gray-500 text-xs">Rating: {result.homeRating}</p>
        </div>
        <span className="text-gray-600 text-2xl font-display">vs</span>
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-1">Opponent</p>
          <p className="text-4xl font-display font-bold">{result.awayGoals}</p>
          <p className="text-gray-500 text-xs">Rating: {result.awayRating}</p>
        </div>
      </div>

      <div className="bg-surface-light rounded-xl border border-gray-700 p-4 inline-block mb-6">
        <p className="text-gray-400 text-sm">Coins Earned</p>
        <p className="text-2xl font-display font-bold text-yellow-400">
          🪙 {formatCoins(result.coinsEarned)}
        </p>
      </div>

      <div className="flex gap-3 justify-center">
        <button
          onClick={onPlayAgain}
          className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl
            font-display font-bold transition-colors"
        >
          Play Again
        </button>
        <button
          onClick={onGoHome}
          className="px-6 py-3 bg-surface-light hover:bg-surface-lighter text-gray-300
            rounded-xl font-display font-bold border border-gray-700 transition-colors"
        >
          Home
        </button>
      </div>
    </motion.div>
  )
}
