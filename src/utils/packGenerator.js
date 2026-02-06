import players from '../data/players.json'
import { generateId } from './helpers'

const PACK_CONFIG = {
  bronze: {
    name: 'Bronze Pack',
    cost: 500,
    count: 5,
    guaranteedMinRarity: 'bronze',
    weights: { bronze: 70, silver: 25, gold: 4, elite: 0.8, legend: 0.2 },
  },
  silver: {
    name: 'Silver Pack',
    cost: 2500,
    count: 5,
    guaranteedMinRarity: 'silver',
    weights: { bronze: 30, silver: 45, gold: 20, elite: 4, legend: 1 },
  },
  gold: {
    name: 'Gold Pack',
    cost: 7500,
    count: 5,
    guaranteedMinRarity: 'gold',
    weights: { bronze: 10, silver: 20, gold: 45, elite: 18, legend: 7 },
  },
}

const RARITY_ORDER = ['bronze', 'silver', 'gold', 'elite', 'legend']

function getPlayersByRarity(rarity) {
  return players.filter((p) => p.rarity === rarity)
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function rollRarity(weights) {
  const total = Object.values(weights).reduce((a, b) => a + b, 0)
  let roll = Math.random() * total
  for (const [rarity, weight] of Object.entries(weights)) {
    roll -= weight
    if (roll <= 0) return rarity
  }
  return 'bronze'
}

function createCardInstance(player) {
  return {
    ...player,
    instanceId: generateId(),
  }
}

export function getPackConfig(tier) {
  return PACK_CONFIG[tier]
}

export function getAllPackConfigs() {
  return Object.entries(PACK_CONFIG).map(([tier, config]) => ({
    tier,
    ...config,
  }))
}

export function generatePack(tier) {
  const config = PACK_CONFIG[tier]
  if (!config) throw new Error(`Unknown pack tier: ${tier}`)

  const cards = []
  const guaranteedIdx = RARITY_ORDER.indexOf(config.guaranteedMinRarity)

  // First card is guaranteed minimum rarity
  const guaranteedRarity = RARITY_ORDER[
    Math.min(
      RARITY_ORDER.length - 1,
      guaranteedIdx + (Math.random() < 0.15 ? 1 : 0)
    )
  ]
  const guaranteedPool = getPlayersByRarity(guaranteedRarity)
  if (guaranteedPool.length) {
    cards.push(createCardInstance(pickRandom(guaranteedPool)))
  }

  // Remaining cards based on weights
  while (cards.length < config.count) {
    const rarity = rollRarity(config.weights)
    const pool = getPlayersByRarity(rarity)
    if (pool.length) {
      cards.push(createCardInstance(pickRandom(pool)))
    }
  }

  // Sort: highest rarity last (for dramatic reveal)
  cards.sort(
    (a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity)
  )

  return cards
}
