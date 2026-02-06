import PlayerCard from './PlayerCard'

export default function CardGrid({ cards, onCardClick, size = 'md', emptyMessage = 'No cards to display' }) {
  if (!cards.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <span className="text-5xl mb-4">🃏</span>
        <p className="text-lg">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 justify-items-center">
      {cards.map((card) => (
        <PlayerCard
          key={card.instanceId || card.id}
          player={card}
          size={size}
          onClick={() => onCardClick?.(card)}
        />
      ))}
    </div>
  )
}
