import { useState, useEffect, useMemo } from 'react'
import PageTransition from '../components/layout/PageTransition'
import PlayerCard from '../components/cards/PlayerCard'
import CardGrid from '../components/cards/CardGrid'
import CardDetail from '../components/cards/CardDetail'
import { useGameStore } from '../store/gameStore'
import { getMarketPrice, getSellPrice } from '../utils/marketPricing'
import { formatCoins, generateId } from '../utils/helpers'
import players from '../data/players.json'

function generateMarketCards() {
  const shuffled = [...players].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 20).map((p) => ({
    ...p,
    instanceId: generateId(),
    marketPrice: getMarketPrice(p),
  }))
}

function getToday() {
  return new Date().toISOString().split('T')[0]
}

export default function Market() {
  const {
    coins, collection, spendCoins, addCards, sellCard,
    marketCards, marketRefreshDate, setMarketCards, removeMarketCard,
  } = useGameStore()
  const [selectedCard, setSelectedCard] = useState(null)
  const [mode, setMode] = useState('buy')
  const [sellSelectedCard, setSellSelectedCard] = useState(null)

  useEffect(() => {
    const today = getToday()
    if (marketRefreshDate !== today || marketCards.length === 0) {
      const newCards = generateMarketCards()
      setMarketCards(newCards, today)
    }
  }, [])

  const sellableCards = useMemo(() => {
    return collection.map((card) => ({
      ...card,
      sellPrice: getSellPrice(card),
    }))
  }, [collection])

  const handleBuy = (card) => {
    const price = card.marketPrice || getMarketPrice(card)
    if (coins < price) return

    const success = spendCoins(price)
    if (success) {
      addCards([{ ...card, instanceId: generateId() }])
      removeMarketCard(card.id)
      setSelectedCard(null)
    }
  }

  const handleSell = (card) => {
    const price = card.sellPrice || getSellPrice(card)
    sellCard(card.instanceId, price)
    setSellSelectedCard(null)
  }

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold">Transfer Market</h1>
            <p className="text-gray-400 text-sm">
              Market refreshes daily &middot; Today's listings
            </p>
          </div>

          <div className="flex bg-surface-light rounded-lg border border-gray-700 overflow-hidden">
            <button
              onClick={() => setMode('buy')}
              className={`px-4 py-2 text-sm font-medium transition-colors
                ${mode === 'buy' ? 'bg-yellow-400/10 text-yellow-400' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Buy Players
            </button>
            <button
              onClick={() => setMode('sell')}
              className={`px-4 py-2 text-sm font-medium transition-colors
                ${mode === 'sell' ? 'bg-yellow-400/10 text-yellow-400' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Sell Players
            </button>
          </div>
        </div>

        {mode === 'buy' && (
          <>
            {marketCards.length === 0 ? (
              <div className="text-center py-20 text-gray-500">
                <span className="text-5xl mb-4 block">🏪</span>
                <p className="text-lg">Market is empty. Come back tomorrow!</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center">
                {marketCards.map((card) => {
                  const price = card.marketPrice || getMarketPrice(card)
                  const canAfford = coins >= price
                  return (
                    <div key={card.instanceId || card.id} className="flex flex-col items-center gap-2">
                      <div className={!canAfford ? 'opacity-50' : ''}>
                        <PlayerCard
                          player={card}
                          size="md"
                          onClick={() => setSelectedCard(card)}
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-yellow-400 text-sm">🪙</span>
                        <span className={`text-sm font-bold ${canAfford ? 'text-yellow-400' : 'text-red-400'}`}>
                          {formatCoins(price)}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}

        {mode === 'sell' && (
          <CardGrid
            cards={sellableCards}
            onCardClick={setSellSelectedCard}
            emptyMessage="No cards to sell. Open some packs first!"
          />
        )}

        {selectedCard && mode === 'buy' && (
          <CardDetail
            player={selectedCard}
            onClose={() => setSelectedCard(null)}
            actions={
              <button
                onClick={() => handleBuy(selectedCard)}
                disabled={coins < (selectedCard.marketPrice || getMarketPrice(selectedCard))}
                className={`flex-1 px-4 py-2 rounded-lg font-semibold text-sm transition-colors
                  ${coins >= (selectedCard.marketPrice || getMarketPrice(selectedCard))
                    ? 'bg-green-600 hover:bg-green-500 text-white'
                    : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
              >
                Buy for {formatCoins(selectedCard.marketPrice || getMarketPrice(selectedCard))} 🪙
              </button>
            }
          />
        )}

        {sellSelectedCard && mode === 'sell' && (
          <CardDetail
            player={sellSelectedCard}
            onClose={() => setSellSelectedCard(null)}
            actions={
              <button
                onClick={() => handleSell(sellSelectedCard)}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg
                  font-semibold text-sm transition-colors"
              >
                Sell for {formatCoins(sellSelectedCard.sellPrice || getSellPrice(sellSelectedCard))} 🪙
              </button>
            }
          />
        )}
      </div>
    </PageTransition>
  )
}
