import RuneCard from './RuneCard'

interface Rune {
  id: string
  name: string
  priceUSD: number
  priceSats: number
  marketCapUSD: number
  marketCapBTC: number
  balance: number
  supply: number
  current_supply: number // Novo campo adicionado
  symbol: string
}

interface RunesListProps {
  runes: Rune[]
  loading: boolean
  onRuneClick: (rune: Rune) => void
}

export default function RunesList({ runes, loading, onRuneClick }: RunesListProps) {
  if (loading) {
    return (
      <div className="text-center mt-4">
        <svg className="animate-spin h-8 w-8 text-blue-500 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {runes.map((rune) => (
        <RuneCard
          key={rune.id}
          rune={rune}
          onClick={() => onRuneClick(rune)}
        />
      ))}
    </div>
  )
}