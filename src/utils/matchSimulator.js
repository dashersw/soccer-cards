import players from '../data/players.json'
import { generateId } from './helpers'

const POSITIONS_433 = ['GK', 'LB', 'CB', 'CB', 'RB', 'CM', 'CM', 'CM', 'LW', 'RW', 'ST']

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function getSquadRating(squad) {
  const filled = squad.filter(Boolean)
  if (filled.length === 0) return 0
  return Math.round(filled.reduce((sum, c) => sum + c.overall, 0) / filled.length)
}

function getSquadStats(squad) {
  const filled = squad.filter(Boolean)
  if (filled.length === 0) return { pace: 0, shooting: 0, passing: 0, defending: 0, dribbling: 0, physical: 0 }

  const totals = { pace: 0, shooting: 0, passing: 0, defending: 0, dribbling: 0, physical: 0 }
  for (const card of filled) {
    for (const stat of Object.keys(totals)) {
      totals[stat] += card.stats[stat]
    }
  }
  const count = filled.length
  return Object.fromEntries(Object.entries(totals).map(([k, v]) => [k, Math.round(v / count)]))
}

export function generateAISquad(playerRating = 70) {
  // Build an AI squad around the player's level (+-10)
  const targetMin = Math.max(48, playerRating - 12)
  const targetMax = Math.min(99, playerRating + 8)

  const eligible = players.filter((p) => p.overall >= targetMin && p.overall <= targetMax)
  const squad = []

  for (const pos of POSITIONS_433) {
    const posPlayers = eligible.filter((p) => p.position === pos)
    const pool = posPlayers.length ? posPlayers : eligible
    const pick = pickRandom(pool)
    squad.push({ ...pick, instanceId: generateId() })
  }

  return squad
}

function generateEvents(homeStats, awayStats, homeSquad, awaySquad) {
  const events = []
  const minutes = [5, 12, 18, 23, 31, 37, 42, 48, 55, 62, 68, 73, 78, 83, 88, 90]

  for (const minute of minutes) {
    const roll = Math.random()

    // Determine which team attacks
    const homeAttackChance = (homeStats.passing + homeStats.dribbling) /
      (homeStats.passing + homeStats.dribbling + awayStats.passing + awayStats.dribbling)
    const isHomeAttack = Math.random() < homeAttackChance

    const attackStats = isHomeAttack ? homeStats : awayStats
    const defendStats = isHomeAttack ? awayStats : homeStats
    const attackSquad = isHomeAttack ? homeSquad : awaySquad
    const team = isHomeAttack ? 'home' : 'away'

    if (roll < 0.15) {
      // Goal chance
      const goalChance = (attackStats.shooting * 0.6 + attackStats.pace * 0.2 + attackStats.dribbling * 0.2) /
        (defendStats.defending * 0.5 + defendStats.physical * 0.3 + defendStats.pace * 0.2) * 0.45

      if (Math.random() < goalChance) {
        const scorers = attackSquad.filter((p) => p && ['ST', 'LW', 'RW', 'CAM', 'CM'].includes(p.position))
        const scorer = scorers.length ? pickRandom(scorers) : pickRandom(attackSquad.filter(Boolean))
        events.push({ minute, type: 'goal', team, player: scorer?.name || 'Unknown' })
      } else {
        events.push({ minute, type: 'save', team: team === 'home' ? 'away' : 'home', player: '' })
      }
    } else if (roll < 0.25) {
      // Foul
      events.push({ minute, type: 'foul', team: team === 'home' ? 'away' : 'home', player: '' })
    } else if (roll < 0.32) {
      // Shot on target
      events.push({ minute, type: 'shot', team, player: '' })
    }
  }

  return events.sort((a, b) => a.minute - b.minute)
}

export function simulateMatch(playerSquad, aiSquad) {
  const homeStats = getSquadStats(playerSquad)
  const awayStats = getSquadStats(aiSquad)
  const homeRating = getSquadRating(playerSquad)
  const awayRating = getSquadRating(aiSquad)

  const events = generateEvents(homeStats, awayStats, playerSquad, aiSquad)

  const homeGoals = events.filter((e) => e.type === 'goal' && e.team === 'home').length
  const awayGoals = events.filter((e) => e.type === 'goal' && e.team === 'away').length

  let result, coinsEarned
  if (homeGoals > awayGoals) {
    result = 'win'
    coinsEarned = 500 + (homeGoals - awayGoals) * 200
  } else if (homeGoals < awayGoals) {
    result = 'loss'
    coinsEarned = 100
  } else {
    result = 'draw'
    coinsEarned = 250
  }

  return {
    id: generateId(),
    date: new Date().toISOString(),
    homeRating,
    awayRating,
    homeGoals,
    awayGoals,
    events,
    result,
    coinsEarned,
  }
}

export { getSquadRating, getSquadStats }
