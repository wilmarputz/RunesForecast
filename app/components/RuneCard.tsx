import { DollarSign, TrendingUp, PieChart } from 'lucide-react'
import { useState } from 'react'
import RuneModal from './RuneModal'

interface RuneCardProps {
  rune: {
    id: string
    name: string
    priceUSD: number
    priceSats: number
    marketCapUSD: number
    marketCapBTC: number
    balance: number
    symbol: string
    supply: number
    current_supply: number
  }
  onClick: () => void
}

const formatNumber = (num: number, decimals: number = 2) => {
  if (isNaN(num)) return 'Invalid';
  
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

const formatCurrency = (num: number, decimals: number = 2) => {
  if (isNaN(num)) return 'Invalid';
  
  if (num < 0.01) return '<$0.01';
  return '$' + formatNumber(num, decimals);
}

export default function RuneCard({ rune, onClick }: RuneCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const value = parseFloat((rune.balance * rune.priceUSD).toFixed(2));

  return (
    <div
      onClick={onClick}
      className="bg-card text-card-foreground rounded-md shadow-sm p-3 hover:shadow-md transition-shadow cursor-pointer text-sm"
    >
      <h2 className="text-base font-semibold mb-2 text-gray-900 dark:text-white">{rune.name} {rune.symbol}</h2>
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400 flex items-center">
            <DollarSign size={14} className="mr-1" aria-hidden="true" /> Balance:
          </span>
          <span className="text-lg font-bold text-gray-900 dark:text-white">
            {formatCurrency(value)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400 flex items-center">
            <TrendingUp size={14} className="mr-1" aria-hidden="true" /> Price:
          </span>
          <span className="text-gray-900 dark:text-white">
            ${rune.priceUSD} / {formatNumber(rune.priceSats)} sats
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 dark:text-gray-400 flex items-center">
            <PieChart size={14} className="mr-1" aria-hidden="true" /> Market Cap:
          </span>
          <span className="text-gray-700 dark:text-gray-300">
            {formatCurrency(rune.marketCapUSD)} / {formatNumber(rune.marketCapBTC)} BTC
          </span>
        </div>
      </div>
      {isModalOpen && (
        <RuneModal
          rune={rune}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  )
}