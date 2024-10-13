'use client'

import { useState, useContext } from 'react'
import { Search } from 'lucide-react'
import { validate } from 'bitcoin-address-validation'
import { ThemeContext } from './DarkModeToggle'

interface WalletSearchProps {
  onSearch: (address: string) => void
}

export default function WalletSearch({ onSearch }: WalletSearchProps) {
  const { darkMode } = useContext(ThemeContext)
  const [walletAddress, setWalletAddress] = useState('')
  const [error, setError] = useState('')

  const validateWalletAddress = (address: string) => {
    return validate(address);
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateWalletAddress(walletAddress)) {
      onSearch(walletAddress)
      setError('')
    } else {
      setError('Invalid wallet address. Please enter a valid bc1 address.')
    }
  }

  return (
    <form onSubmit={handleSearch} className="mb-6">
      <div className="relative">
        <input
          type="text"
          value={walletAddress}
          onChange={(e) => {
            setWalletAddress(e.target.value)
            setError('')
          }}
          placeholder="Enter bc1 wallet address"
          className={`w-full p-3 pr-12 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-all ${
            darkMode
              ? 'bg-gray-800 text-white border-gray-700 placeholder-gray-500'
              : 'bg-white text-gray-900 border-gray-300 placeholder-gray-400'
          } ${error ? 'border-red-500' : ''}`}
        />
        <button
          type="submit"
          className={`absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-lg transition-colors ${
            darkMode
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
          disabled={!validateWalletAddress(walletAddress)}
        >
          <Search size={20} />
        </button>
      </div>
      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
    </form>
  )
}