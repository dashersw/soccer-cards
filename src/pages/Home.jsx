import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import PlayerCard from '../components/cards/PlayerCard'
import { useGameStore } from '../store/gameStore'
import { generatePack } from '../utils/packGenerator'
import { getSquadRating } from '../utils/matchSimulator'
import { formatCoins } from '../utils/helpers'

export default function Home() {
  const navigate = useNavigate()
  const {
    coins, collection, squad, matchHistory,
    hasClaimedStarter, claimStarter, addCards, addCoins,
  } = useGameStore()

  const squadRating = getSquadRating(squad)
  const wins = matchHistory.filter((m) => m.result === 'win').length
  const draws = matchHistory.filter((m) => m.result === 'draw').length
  const losses = matchHistory.filter((m) => m.result === 'loss').length
  const filledSlots = squad.filter(Boolean).length

  // Best cards
  const bestCards = [...collection]
    .sort((a, b) => b.overall - a.overall)
    .slice(0, 5)

  const handleClaimStarter = () => {
    const starterPack = generatePack('silver')
    addCards(starterPack)
    addCoins(5000)
    claimStarter()
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome / Starter Pack */}
        {!hasClaimedStarter && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-yellow-600/20 via-yellow-500/10 to-yellow-600/20
              border border-yellow-500/30 rounded-2xl p-8 mb-8 text-center"
          >
            <h2 className="text-3xl font-display font-bold text-yellow-400 mb-2">
              Welcome to Soccer Cards!
            </h2>
            <p className="text-gray-300 mb-6 max-w-lg mx-auto">
              Build your ultimate team by collecting player cards, assembling squads, and competing in matches.
              Claim your free starter pack to get started!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleClaimStarter}
              className="px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-400
                text-black font-display font-bold text-lg rounded-xl shadow-lg
                shadow-yellow-900/30 hover:shadow-yellow-900/50 transition-all"
            >
              Claim Free Starter Pack
            </motion.button>
            <p className="text-gray-500 text-xs mt-3">Includes 5 cards + 5,000 bonus coins</p>
          </motion.div>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon="🪙"
            label="Coins"
            value={formatCoins(coins)}
            color="text-yellow-400"
          />
          <StatCard
            icon="🃏"
            label="Cards"
            value={collection.length}
            color="text-blue-400"
          />
          <StatCard
            icon="👥"
            label="Squad Rating"
            value={squadRating || '—'}
            color="text-green-400"
          />
          <StatCard
            icon="🏆"
            label="Record"
            value={`${wins}W ${draws}D ${losses}L`}
            color="text-purple-400"
          />
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <QuickAction
            icon="📦"
            label="Open Packs"
            description="Get new players"
            onClick={() => navigate('/packs')}
            color="from-amber-600/20 to-amber-800/20 border-amber-700/30"
          />
          <QuickAction
            icon="👥"
            label="Build Squad"
            description={`${filledSlots}/11 filled`}
            onClick={() => navigate('/squad')}
            color="from-green-600/20 to-green-800/20 border-green-700/30"
          />
          <QuickAction
            icon="🏟️"
            label="Play Match"
            description="Earn coins"
            onClick={() => navigate('/match')}
            color="from-blue-600/20 to-blue-800/20 border-blue-700/30"
          />
          <QuickAction
            icon="🏪"
            label="Market"
            description="Buy & sell"
            onClick={() => navigate('/market')}
            color="from-purple-600/20 to-purple-800/20 border-purple-700/30"
          />
        </div>

        {/* Best cards */}
        {bestCards.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold">Your Best Cards</h2>
              <button
                onClick={() => navigate('/collection')}
                className="text-yellow-400 text-sm hover:underline"
              >
                View All
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {bestCards.map((card) => (
                <PlayerCard key={card.instanceId} player={card} size="md" />
              ))}
            </div>
          </div>
        )}

        {/* Recent matches */}
        {matchHistory.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-display font-bold">Recent Matches</h2>
              <button
                onClick={() => navigate('/match')}
                className="text-yellow-400 text-sm hover:underline"
              >
                Play More
              </button>
            </div>
            <div className="space-y-2">
              {matchHistory.slice(0, 5).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center gap-4 p-3 bg-surface-light rounded-lg border border-gray-800"
                >
                  <span className={`font-display font-bold text-sm w-16 text-center py-1 rounded
                    ${m.result === 'win' ? 'bg-green-900/30 text-green-400' :
                      m.result === 'draw' ? 'bg-yellow-900/30 text-yellow-400' :
                        'bg-red-900/30 text-red-400'}`}>
                    {m.result.toUpperCase()}
                  </span>
                  <span className="font-display font-bold text-lg">
                    {m.homeGoals} - {m.awayGoals}
                  </span>
                  <span className="text-yellow-400 text-sm font-bold ml-auto">
                    +{m.coinsEarned} 🪙
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  )
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-surface-light rounded-xl border border-gray-800 p-4">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{icon}</span>
        <span className="text-gray-400 text-sm">{label}</span>
      </div>
      <p className={`text-2xl font-display font-bold ${color}`}>{value}</p>
    </div>
  )
}

function QuickAction({ icon, label, description, onClick, color }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`bg-gradient-to-br ${color} border rounded-xl p-4 text-left
        hover:brightness-125 transition-all w-full`}
    >
      <span className="text-2xl block mb-2">{icon}</span>
      <p className="font-display font-bold text-sm">{label}</p>
      <p className="text-gray-400 text-xs">{description}</p>
    </motion.button>
  )
}
