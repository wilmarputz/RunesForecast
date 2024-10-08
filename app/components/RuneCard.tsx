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
      className="bg-gray-800 text-gray-100 rounded-md shadow-sm p-4 hover:shadow-md transition-shadow cursor-pointer text-sm border border-gray-700"
    >
      <h2 className="text-lg font-semibold mb-3 text-white">{rune.name}</h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 flex items-center">
            <DollarSign size={16} className="mr-2" aria-hidden="true" /> Balance:
          </span>
          <span className="text-xl font-bold text-white">
            {formatCurrency(value)}
          </span>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center">
              <TrendingUp size={16} className="mr-2" aria-hidden="true" /> Price:
            </span>
            <span className="text-lg text-white">
              ${formatNumber(rune.priceUSD, 6)}
            </span>
          </div>
          <div className="text-right text-xs text-gray-400 mt-1">
            {formatNumber(rune.priceSats)} sats
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center">
              <PieChart size={16} className="mr-2" aria-hidden="true" /> Market Cap:
            </span>
            <span className="text-white">
              {formatCurrency(rune.marketCapUSD)}
            </span>
          </div>
          <div className="text-right text-xs text-gray-400 mt-1">
            {formatNumber(rune.marketCapBTC, 2)} BTC
          </div>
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