import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/layout/PageTransition'
import PlayByPlay from '../components/match/PlayByPlay'
import MatchResult from '../components/match/MatchResult'
import PlayerCard from '../components/cards/PlayerCard'
import { useGameStore } from '../store/gameStore'
import { simulateMatch, generateAISquad, getSquadRating } from '../utils/matchSimulator'

export default function Match() {
  const navigate = useNavigate()
  const { squad, addCoins, addMatchResult, matchHistory } = useGameStore()
  const [matchState, setMatchState] = useState('idle') // idle | playing | result
  const [matchResult, setResult] = useState(null)
  const [aiSquad, setAiSquad] = useState(null)

  const squadRating = getSquadRating(squad)
  const filledCount = squad.filter(Boolean).length
  const canPlay = filledCount >= 5

  const startMatch = () => {
    const ai = generateAISquad(squadRating || 65)
    setAiSquad(ai)
    const result = simulateMatch(squad, ai)
    setResult(result)
    setMatchState('playing')
  }

  const handleMatchComplete = useCallback(() => {
    if (matchResult) {
      addCoins(matchResult.coinsEarned)
      addMatchResult(matchResult)
      setMatchState('result')
    }
  }, [matchResult, addCoins, addMatchResult])

  const handlePlayAgain = () => {
    setMatchState('idle')
    setResult(null)
    setAiSquad(null)
  }

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-display font-bold mb-2">Match Day</h1>
        <p className="text-gray-400 mb-8">
          Put your squad to the test against AI opponents.
        </p>

        {matchState === 'idle' && (
          <div className="space-y-8">
            {/* Squad preview */}
            <div className="bg-surface-light rounded-2xl border border-gray-800 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-bold text-lg">Your Squad</h3>
                <span className="text-yellow-400 font-display font-bold">
                  Rating: {squadRating || '—'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 justify-center mb-4">
                {squad.map((player, i) =>
                  player ? (
                    <PlayerCard key={i} player={player} size="sm" />
                  ) : (
                    <div
                      key={i}
                      className="w-32 h-48 rounded-xl border-2 border-dashed border-gray-700
                        flex items-center justify-center text-gray-600 text-sm"
                    >
                      Empty
                    </div>
                  )
                )}
              </div>

              {!canPlay && (
                <div className="text-center">
                  <p className="text-red-400 text-sm mb-2">
                    You need at least 5 players in your squad to play.
                  </p>
                  <button
                    onClick={() => navigate('/squad')}
                    className="px-4 py-2 bg-surface-lighter text-gray-300 rounded-lg text-sm
                      hover:bg-gray-700 transition-colors"
                  >
                    Build Squad
                  </button>
                </div>
              )}

              {canPlay && (
                <div className="text-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={startMatch}
                    className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-500
                      hover:from-green-500 hover:to-green-400 text-white rounded-xl
                      font-display font-bold text-xl shadow-lg shadow-green-900/50 transition-all"
                  >
                    Play Match
                  </motion.button>
                </div>
              )}
            </div>

            {/* Match history */}
            {matchHistory.length > 0 && (
              <div className="bg-surface-light rounded-2xl border border-gray-800 p-6">
                <h3 className="font-display font-bold text-lg mb-4">Recent Matches</h3>
                <div className="space-y-2">
                  {matchHistory.slice(0, 10).map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center gap-4 p-3 bg-surface rounded-lg"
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
                      <span className="text-gray-500 text-xs flex-1">
                        Rating {m.homeRating} vs {m.awayRating}
                      </span>
                      <span className="text-yellow-400 text-sm font-bold">
                        +{m.coinsEarned} 🪙
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {matchState === 'playing' && matchResult && (
          <div className="space-y-6">
            <div className="flex items-center justify-center gap-8 bg-surface-light rounded-2xl border border-gray-800 p-6">
              <div className="text-center">
                <p className="text-gray-400 text-sm">Your Team</p>
                <p className="text-3xl font-display font-bold">
                  {matchResult.events.filter((e) => e.type === 'goal' && e.team === 'home').length}
                </p>
              </div>
              <span className="text-gray-600 font-display text-xl">vs</span>
              <div className="text-center">
                <p className="text-gray-400 text-sm">Opponent</p>
                <p className="text-3xl font-display font-bold">
                  {matchResult.events.filter((e) => e.type === 'goal' && e.team === 'away').length}
                </p>
              </div>
            </div>

            <div className="bg-surface-light rounded-2xl border border-gray-800 p-6">
              <h3 className="font-display font-bold mb-4">Play by Play</h3>
              <PlayByPlay
                events={matchResult.events}
                isPlaying={matchState === 'playing'}
                onComplete={handleMatchComplete}
              />
            </div>
          </div>
        )}

        {matchState === 'result' && matchResult && (
          <MatchResult
            result={matchResult}
            onPlayAgain={handlePlayAgain}
            onGoHome={() => navigate('/')}
          />
        )}
      </div>
    </PageTransition>
  )
}
