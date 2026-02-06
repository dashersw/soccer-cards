const countryFlags = {
  BR: '🇧🇷', FR: '🇫🇷', AR: '🇦🇷', DE: '🇩🇪', ES: '🇪🇸', IT: '🇮🇹', PT: '🇵🇹',
  EN: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', NL: '🇳🇱', BE: '🇧🇪', HR: '🇭🇷', NG: '🇳🇬', SN: '🇸🇳',
  CM: '🇨🇲', GH: '🇬🇭', EG: '🇪🇬', MA: '🇲🇦', JP: '🇯🇵', KR: '🇰🇷',
  CO: '🇨🇴', UY: '🇺🇾', CL: '🇨🇱', MX: '🇲🇽', US: '🇺🇸', CA: '🇨🇦',
  PL: '🇵🇱', AT: '🇦🇹', CH: '🇨🇭', SE: '🇸🇪', DK: '🇩🇰', NO: '🇳🇴',
  RS: '🇷🇸', TR: '🇹🇷', CI: '🇨🇮', ML: '🇲🇱', AU: '🇦🇺',
}

export function getFlag(code) {
  return countryFlags[code] || '🏳️'
}

export function formatCoins(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K'
  return n.toString()
}

export function rarityGradient(rarity) {
  const gradients = {
    bronze: 'from-amber-900 via-amber-700 to-yellow-800',
    silver: 'from-gray-400 via-gray-300 to-gray-500',
    gold: 'from-yellow-500 via-yellow-300 to-amber-500',
    elite: 'from-purple-700 via-purple-500 to-violet-600',
    legend: 'from-red-700 via-orange-500 to-red-600',
  }
  return gradients[rarity] || gradients.bronze
}

export function rarityBg(rarity) {
  const bgs = {
    bronze: 'bg-amber-900/30',
    silver: 'bg-gray-400/20',
    gold: 'bg-yellow-500/20',
    elite: 'bg-purple-600/20',
    legend: 'bg-red-600/20',
  }
  return bgs[rarity] || bgs.bronze
}

export function rarityBorder(rarity) {
  const borders = {
    bronze: 'border-amber-700',
    silver: 'border-gray-400',
    gold: 'border-yellow-400',
    elite: 'border-purple-500',
    legend: 'border-red-500',
  }
  return borders[rarity] || borders.bronze
}

export function rarityText(rarity) {
  const texts = {
    bronze: 'text-amber-600',
    silver: 'text-gray-300',
    gold: 'text-yellow-400',
    elite: 'text-purple-400',
    legend: 'text-red-400',
  }
  return texts[rarity] || texts.bronze
}

export function generateId() {
  return Math.random().toString(36).substring(2, 11)
}

export function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val))
}
