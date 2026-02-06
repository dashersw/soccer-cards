import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import PackOpeningCard from '../components/cards/PackOpeningCard'
import CardDetail from '../components/cards/CardDetail'
import { useGameStore } from '../store/gameStore'
import { generatePack, getAllPackConfigs } from '../utils/packGenerator'
import { getQuickSellPrice } from '../utils/marketPricing'
import { formatCoins, rarityText } from '../utils/helpers'

const packIcons = { bronze: '🥉', silver: '🥈', gold: '🥇' }
const packColors = {
  bronze: 'from-amber-900 to-amber-700 border-amber-600',
  silver: 'from-gray-500 to-gray-400 border-gray-300',
  gold: 'from-yellow-600 to-yellow-400 border-yellow-300',
}

export default function PackStore() {
  const { coins, spendCoins, addCards, addPackOpen } = useGameStore()
  const [openedCards, setOpenedCards] = useState(null)
  const [revealedCount, setRevealedCount] = useState(0)
  const [selectedCard, setSelectedCard] = useState(null)
  const [isOpening, setIsOpening] = useState(false)

  const packs = getAllPackConfigs()

  const handleBuyPack = (tier) => {
    const config = packs.find((p) => p.tier === tier)
    if (!config) return
    if (coins < config.cost) return

    const success = spendCoins(config.cost)
    if (!success) return

    setIsOpening(true)
    setRevealedCount(0)

    // Short delay for the "opening" animation
    setTimeout(() => {
      const cards = generatePack(tier)
      setOpenedCards(cards)
      addPackOpen()
      setIsOpening(false)
    }, 800)
  }

  const handleReveal = () => {
    setRevealedCount((c) => c + 1)
  }

  const handleCollect = () => {
    if (openedCards) {
      addCards(openedCards)
    }
    setOpenedCards(null)
    setRevealedCount(0)
  }

  const allRevealed = openedCards && revealedCount >= openedCards.length

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold mb-2">Pack Store</h1>
        <p className="text-gray-400 mb-8">Open packs to discover new players for your collection.</p>

        {!openedCards && !isOpening && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {packs.map((pack) => {
              const canAfford = coins >= pack.cost
              return (
                <motion.div
                  key={pack.tier}
                  whileHover={canAfford ? { scale: 1.03 } : {}}
                  whileTap={canAfford ? { scale: 0.98 } : {}}
                  className={`relative rounded-2xl border-2 bg-gradient-to-br ${packColors[pack.tier]}
                    p-6 flex flex-col items-center gap-4 cursor-pointer transition-all
                    ${canAfford ? 'opacity-100' : 'opacity-50 cursor-not-allowed'}`}
                  onClick={() => canAfford && handleBuyPack(pack.tier)}
                >
                  <div className="text-6xl">{packIcons[pack.tier]}</div>
                  <div className="text-center">
                    <h3 className="font-display text-xl font-bold text-white">{pack.name}</h3>
                    <p className="text-white/70 text-sm mt-1">{pack.count} cards</p>
                    <p className="text-white/60 text-xs mt-0.5">
                      Guaranteed {pack.guaranteedMinRarity}+ card
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/30 rounded-full px-4 py-2">
                    <span className="text-yellow-400">🪙</span>
                    <span className="font-display font-bold text-yellow-400">
                      {formatCoins(pack.cost)}
                    </span>
                  </div>
                  {!canAfford && (
                    <p className="text-red-300 text-xs">Not enough coins</p>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}

        {/* Opening animation */}
        {isOpening && (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="text-6xl"
            >
              ⚽
            </motion.div>
            <p className="text-gray-400 mt-4 font-display">Opening pack...</p>
          </div>
        )}

        {/* Opened cards */}
        {openedCards && !isOpening && (
          <div className="flex flex-col items-center gap-8">
            <h2 className="font-display text-2xl font-bold text-yellow-400">
              {allRevealed ? 'Pack Complete!' : 'Tap cards to reveal'}
            </h2>

            <div className="flex flex-wrap justify-center gap-4">
              {openedCards.map((card, i) => (
                <PackOpeningCard
                  key={card.instanceId}
                  player={card}
                  index={i}
                  onReveal={handleReveal}
                />
              ))}
            </div>

            <AnimatePresence>
              {allRevealed && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-display
                    font-bold rounded-xl text-lg transition-colors"
                  onClick={handleCollect}
                >
                  Collect All Cards
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Card detail modal */}
        {selectedCard && (
          <CardDetail
            player={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}
      </div>
    </PageTransition>
  )
}
