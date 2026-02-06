import { NavLink } from 'react-router-dom'
import { useGameStore } from '../../store/gameStore'
import { formatCoins } from '../../utils/helpers'

const navItems = [
  { to: '/', label: 'Home', icon: '⚽' },
  { to: '/packs', label: 'Packs', icon: '📦' },
  { to: '/collection', label: 'Collection', icon: '🃏' },
  { to: '/squad', label: 'Squad', icon: '👥' },
  { to: '/match', label: 'Match', icon: '🏟️' },
  { to: '/market', label: 'Market', icon: '🏪' },
]

export default function Navbar() {
  const coins = useGameStore((s) => s.coins)

  return (
    <nav className="bg-surface border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center gap-1">
            <span className="font-display text-xl font-bold text-yellow-400 mr-4 tracking-wide">
              SOCCER CARDS
            </span>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-yellow-400/10 text-yellow-400'
                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                    }`
                  }
                >
                  <span className="mr-1.5">{item.icon}</span>
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 bg-surface-light rounded-full px-4 py-1.5">
            <span className="text-yellow-400 text-lg">🪙</span>
            <span className="font-bold text-yellow-400 font-display">
              {formatCoins(coins)}
            </span>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="flex md:hidden items-center gap-1 pb-2 overflow-x-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-yellow-400/10 text-yellow-400'
                    : 'text-gray-400 hover:text-gray-200'
                }`
              }
            >
              <span className="mr-1">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  )
}
