import { DollarSign, TrendingUp, PieChart } from 'lucide-react'
import { useState, useContext } from 'react'
import { ThemeContext } from './DarkModeToggle'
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
  const { darkMode } = useContext(ThemeContext)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const value = parseFloat((rune.balance * rune.priceUSD).toFixed(2));

  return (
    <div
      onClick={onClick}
      className={`rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer ${
        darkMode
          ? 'bg-gradient-to-br from-gray-800 to-gray-700 text-white'
          : 'bg-gradient-to-br from-white to-gray-100 text-gray-900'
      }`}
    >
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-2xl font-bold">{rune.name}</h2>
        <span className={`text-sm font-medium px-2 py-1 rounded-full ${
          darkMode ? 'bg-gray-700' : 'bg-gray-200'
        }`}>{rune.symbol}</span>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <DollarSign size={14} className="mr-1" aria-hidden="true" /> Your Balance
          </span>
          <span className={`text-3xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
            {formatCurrency(value)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <TrendingUp size={14} className="mr-1" aria-hidden="true" /> Price per Token
          </span>
          <div className="text-right">
            <span className="text-lg font-semibold">${rune.priceUSD}</span>
            <span className={`text-sm block ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{formatNumber(rune.priceSats)} sats</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className={`flex items-center text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <PieChart size={14} className="mr-1" aria-hidden="true" /> Market Cap
          </span>
          <div className="text-right">
            <span className="text-lg font-semibold">{formatCurrency(rune.marketCapUSD)}</span>
            <span className={`text-sm block ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{formatNumber(rune.marketCapBTC)} BTC</span>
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