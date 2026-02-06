import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const INITIAL_COINS = 10000

export const useGameStore = create(
  persist(
    (set, get) => ({
      coins: INITIAL_COINS,
      collection: [],
      squad: Array(11).fill(null),
      matchHistory: [],
      packHistory: [],
      hasClaimedStarter: false,
      marketRefreshDate: null,
      marketCards: [],

      // Coins
      addCoins: (amount) =>
        set((s) => ({ coins: s.coins + amount })),

      spendCoins: (amount) => {
        const { coins } = get()
        if (coins < amount) return false
        set({ coins: coins - amount })
        return true
      },

      // Collection
      addCards: (cards) =>
        set((s) => ({ collection: [...s.collection, ...cards] })),

      removeCard: (instanceId) =>
        set((s) => ({
          collection: s.collection.filter((c) => c.instanceId !== instanceId),
          squad: s.squad.map((c) =>
            c && c.instanceId === instanceId ? null : c
          ),
        })),

      sellCard: (instanceId, price) => {
        const { collection, squad } = get()
        const card = collection.find((c) => c.instanceId === instanceId)
        if (!card) return false
        set({
          collection: collection.filter((c) => c.instanceId !== instanceId),
          squad: squad.map((c) =>
            c && c.instanceId === instanceId ? null : c
          ),
          coins: get().coins + price,
        })
        return true
      },

      // Squad
      setSquadSlot: (index, card) =>
        set((s) => {
          const newSquad = [...s.squad]
          // Remove the card from any existing slot
          if (card) {
            const existingIdx = newSquad.findIndex(
              (c) => c && c.instanceId === card.instanceId
            )
            if (existingIdx !== -1) newSquad[existingIdx] = null
          }
          newSquad[index] = card
          return { squad: newSquad }
        }),

      clearSquad: () => set({ squad: Array(11).fill(null) }),

      // Match history
      addMatchResult: (result) =>
        set((s) => ({ matchHistory: [result, ...s.matchHistory].slice(0, 50) })),

      // Packs
      addPackOpen: () =>
        set((s) => ({
          packHistory: [...s.packHistory, new Date().toISOString()],
        })),

      // Starter
      claimStarter: () => set({ hasClaimedStarter: true }),

      // Market
      setMarketCards: (cards, date) =>
        set({ marketCards: cards, marketRefreshDate: date }),

      removeMarketCard: (id) =>
        set((s) => ({
          marketCards: s.marketCards.filter((c) => c.id !== id),
        })),

      // Reset
      resetGame: () =>
        set({
          coins: INITIAL_COINS,
          collection: [],
          squad: Array(11).fill(null),
          matchHistory: [],
          packHistory: [],
          hasClaimedStarter: false,
          marketRefreshDate: null,
          marketCards: [],
        }),
    }),
    {
      name: 'soccer-cards-storage',
    }
  )
)
