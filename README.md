# Soccer Cards

A fantasy soccer trading card game built with React. Collect player cards, build your ultimate squad, and compete in simulated matches to earn coins.

## Features

- **Pack Opening** — Buy Bronze, Silver, or Gold packs and reveal cards with animated 3D flips. Higher-tier packs guarantee better rarity pulls.
- **Card Collection** — Browse all owned cards in a filterable, sortable grid. View detailed stats with radar charts. Quick-sell duplicates for coins.
- **Squad Builder** — Drag players into a 4-3-3 formation on a visual pitch. Position compatibility hints and live squad rating.
- **Match Simulation** — Play against AI opponents scaled to your level. Watch a play-by-play feed with goals, saves, and fouls. Earn coins based on results.
- **Transfer Market** — A daily-rotating market of 20 cards to buy. Sell your own cards at market value.
- **Home Dashboard** — Overview of your coins, collection size, squad rating, and win/draw/loss record. Claim a free starter pack to get going.

## Player Database

200 fictional soccer players across 20 clubs, 36 nationalities, and 10 positions, distributed by rarity:

| Rarity | Overall | Count |
|--------|---------|-------|
| Bronze | 48–64   | ~80   |
| Silver | 65–74   | ~60   |
| Gold   | 75–84   | ~40   |
| Elite  | 85–89   | ~14   |
| Legend  | 90–99   | ~6    |

## Tech Stack

- **React 18** + **Vite**
- **TailwindCSS v4** — dark theme with rarity-colored accents
- **Zustand** — state management with localStorage persistence
- **Framer Motion** — card flips, page transitions, match animations
- **React Router** — client-side routing

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
  data/players.json          200 fictional player cards
  store/gameStore.js          Zustand store with localStorage persistence
  components/
    cards/                    PlayerCard, CardGrid, CardDetail, PackOpeningCard
    layout/                   Navbar, PageTransition
    squad/                    Formation, PositionSlot
    match/                    PlayByPlay, MatchResult
  pages/                      Home, PackStore, Collection, SquadBuilder, Match, Market
  utils/
    packGenerator.js          Random card generation with rarity weights
    matchSimulator.js         Stat-based match engine with event generation
    marketPricing.js          Price calculations for buy/sell
    helpers.js                Formatters, flags, rarity colors
```

## How Matches Work

The match engine averages your squad's six stats (pace, shooting, passing, defending, dribbling, physical) and compares them against the AI opponent across 16 simulated minutes. Possession is driven by passing + dribbling ratios, goal conversion by shooting vs. defending, and event types are determined by weighted random rolls. Results and coin rewards are computed up front, then revealed with an animated play-by-play feed.

## License

MIT
