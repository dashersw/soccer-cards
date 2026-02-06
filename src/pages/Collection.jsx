import { useState, useMemo } from 'react'
import PageTransition from '../components/layout/PageTransition'
import CardGrid from '../components/cards/CardGrid'
import CardDetail from '../components/cards/CardDetail'
import { useGameStore } from '../store/gameStore'
import { getSellPrice, getQuickSellPrice } from '../utils/marketPricing'
import { formatCoins } from '../utils/helpers'

const POSITIONS = ['ALL', 'GK', 'CB', 'LB', 'RB', 'CDM', 'CM', 'CAM', 'LW', 'RW', 'ST']
const RARITIES = ['all', 'bronze', 'silver', 'gold', 'elite', 'legend']
const SORT_OPTIONS = [
  { value: 'overall-desc', label: 'Overall (High)' },
  { value: 'overall-asc', label: 'Overall (Low)' },
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'rarity-desc', label: 'Rarity (Best)' },
]

const RARITY_ORDER = { bronze: 0, silver: 1, gold: 2, elite: 3, legend: 4 }

export default function Collection() {
  const { collection, sellCard } = useGameStore()
  const [selectedCard, setSelectedCard] = useState(null)
  const [posFilter, setPosFilter] = useState('ALL')
  const [rarityFilter, setRarityFilter] = useState('all')
  const [sortBy, setSortBy] = useState('overall-desc')
  const [search, setSearch] = useState('')

  const filteredCards = useMemo(() => {
    let cards = [...collection]

    if (search) {
      const s = search.toLowerCase()
      cards = cards.filter(
        (c) =>
          c.name.toLowerCase().includes(s) ||
          c.club.toLowerCase().includes(s)
      )
    }

    if (posFilter !== 'ALL') {
      cards = cards.filter((c) => c.position === posFilter)
    }

    if (rarityFilter !== 'all') {
      cards = cards.filter((c) => c.rarity === rarityFilter)
    }

    const [field, dir] = sortBy.split('-')
    cards.sort((a, b) => {
      let valA, valB
      if (field === 'overall') {
        valA = a.overall; valB = b.overall
      } else if (field === 'name') {
        valA = a.name; valB = b.name
        return dir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA)
      } else if (field === 'rarity') {
        valA = RARITY_ORDER[a.rarity]; valB = RARITY_ORDER[b.rarity]
      }
      return dir === 'asc' ? valA - valB : valB - valA
    })

    return cards
  }, [collection, posFilter, rarityFilter, sortBy, search])

  const handleSell = (card) => {
    const price = getQuickSellPrice(card)
    sellCard(card.instanceId, price)
    setSelectedCard(null)
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Collection</h1>
            <p className="text-gray-400 text-sm">{collection.length} cards owned</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Search */}
          <input
            type="text"
            placeholder="Search player or club..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-surface-light border border-gray-700 rounded-lg px-3 py-2 text-sm
              text-gray-200 placeholder-gray-500 focus:border-yellow-400/50 focus:outline-none
              w-48"
          />

          {/* Position filter */}
          <select
            value={posFilter}
            onChange={(e) => setPosFilter(e.target.value)}
            className="bg-surface-light border border-gray-700 rounded-lg px-3 py-2 text-sm
              text-gray-200 focus:border-yellow-400/50 focus:outline-none"
          >
            {POSITIONS.map((p) => (
              <option key={p} value={p}>
                {p === 'ALL' ? 'All Positions' : p}
              </option>
            ))}
          </select>

          {/* Rarity filter */}
          <select
            value={rarityFilter}
            onChange={(e) => setRarityFilter(e.target.value)}
            className="bg-surface-light border border-gray-700 rounded-lg px-3 py-2 text-sm
              text-gray-200 focus:border-yellow-400/50 focus:outline-none capitalize"
          >
            {RARITIES.map((r) => (
              <option key={r} value={r} className="capitalize">
                {r === 'all' ? 'All Rarities' : r.charAt(0).toUpperCase() + r.slice(1)}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface-light border border-gray-700 rounded-lg px-3 py-2 text-sm
              text-gray-200 focus:border-yellow-400/50 focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Cards grid */}
        <CardGrid
          cards={filteredCards}
          onCardClick={setSelectedCard}
          emptyMessage="No cards yet. Open some packs!"
        />

        {/* Card detail */}
        {selectedCard && (
          <CardDetail
            player={selectedCard}
            onClose={() => setSelectedCard(null)}
            actions={
              <button
                onClick={() => handleSell(selectedCard)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg
                  font-semibold text-sm transition-colors"
              >
                Quick Sell ({formatCoins(getQuickSellPrice(selectedCard))} 🪙)
              </button>
            }
          />
        )}
      </div>
    </PageTransition>
  )
}
