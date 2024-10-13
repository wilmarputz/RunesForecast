'use client'

import { useState, useEffect, useCallback, useContext } from 'react'
import DarkModeToggle, { ThemeContext } from './DarkModeToggle'
import FilterDropdown from './FilterDropdown'
import RunesList from './RunesList'
import WalletSearch from './WalletSearch'
import RuneModal from './RuneModal'
import { fetchRuneInfo, fetchRuneMarketInfo, fetchHiroBalances } from '@/app/utils/api'

interface Rune {
  id: string
  name: string
  balance: number
  priceUSD: number
  priceSats: number
  marketCapUSD: number
  marketCapBTC: number
  supply: number
  current_supply: number
  symbol: string
}

interface HiroBalance {
  rune: {
    id: string;
    name: string;
    symbol: string;
  };
  balance: string;
}

export default function RunesForecast() {
  const { darkMode } = useContext(ThemeContext)
  const [portfolio, setPortfolio] = useState<Rune[]>([])
  const [sortedPortfolio, setSortedPortfolio] = useState<Rune[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedRune, setSelectedRune] = useState<Rune | null>(null)
  const [filter, setFilter] = useState({ type: 'marketCap', order: 'desc' })

  const fetchPortfolio = useCallback(async (address: string) => {
    setLoading(true);
    try {
      const hiroBalances = await fetchHiroBalances(address);

      console.log('Hiro Balances:', hiroBalances);

      const runesWithDetails = await Promise.all(
        hiroBalances.results.map(async (hiroBalance: HiroBalance) => {
          const runeName = hiroBalance.rune.name;

          let infoData, marketData;
          try {
            [infoData, marketData] = await Promise.all([
              fetchRuneInfo(runeName),
              fetchRuneMarketInfo(runeName)
            ]);
          } catch (error) {
            console.error(`Failed to fetch Ordiscan data for ${runeName}:`, error);
            infoData = { data: { id: hiroBalance.rune.id, symbol: hiroBalance.rune.symbol, mint_count_cap: '0', current_supply: '0' } };
            marketData = { data: { price_in_usd: 0, price_in_sats: 0, market_cap_in_usd: 0, market_cap_in_btc: 0 } };
          }

          const balance = parseFloat(hiroBalance.balance.replace('K', '000')).toFixed(2);
          const totalValue = (parseFloat(balance) * marketData.data.price_in_usd).toFixed(2);

          return {
            id: hiroBalance.rune.id,
            name: runeName,
            balance: balance,
            priceUSD: marketData.data.price_in_usd,
            priceSats: marketData.data.price_in_sats,
            marketCapUSD: marketData.data.market_cap_in_usd,
            marketCapBTC: marketData.data.market_cap_in_btc,
            supply: parseInt(infoData.data.mint_count_cap),
            current_supply: parseInt(infoData.data.current_supply),
            symbol: hiroBalance.rune.symbol,
            totalValue: totalValue
          };
        })
      );
      setPortfolio(runesWithDetails);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const sorted = [...portfolio].sort((a, b) => {
      if (filter.type === 'marketCap') {
        return filter.order === 'desc' ? b.marketCapUSD - a.marketCapUSD : a.marketCapUSD - b.marketCapUSD
      } else {
        return filter.order === 'desc' ? b.priceUSD - a.priceUSD : a.priceUSD - b.priceUSD
      }
    })
    setSortedPortfolio(sorted)
  }, [portfolio, filter])

  return (
    <div className={`min-h-screen p-4 md:p-6 ${darkMode ? 'bg-gradient-to-br from-gray-900 to-gray-800 text-white' : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>Runes Forecast</h1>
          <DarkModeToggle />
        </div>
        
        <WalletSearch onSearch={fetchPortfolio} />

        <div className="mb-4 flex justify-end">
          <FilterDropdown onFilterChange={(type, order) => setFilter({ type, order })} />
        </div>

        <RunesList
          runes={sortedPortfolio}
          loading={loading}
          onRuneClick={setSelectedRune}
        />

        {selectedRune && (
          <RuneModal
            rune={selectedRune}
            onClose={() => setSelectedRune(null)}
          />
        )}
      </div>
    </div>
  )
}