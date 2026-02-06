const BASE_PRICES = {
  bronze: 100,
  silver: 300,
  gold: 1000,
  elite: 5000,
  legend: 15000,
}

export function getMarketPrice(player) {
  const base = BASE_PRICES[player.rarity] || 100
  const overallMultiplier = 1 + (player.overall - 50) * 0.02
  const price = Math.round(base * overallMultiplier)
  return Math.max(50, price)
}

export function getSellPrice(player) {
  const market = getMarketPrice(player)
  const factor = 0.6 + Math.random() * 0.2 // 60-80%
  return Math.round(market * factor)
}

export function getQuickSellPrice(player) {
  const prices = {
    bronze: 25,
    silver: 75,
    gold: 250,
    elite: 1000,
    legend: 5000,
  }
  return prices[player.rarity] || 25
}
