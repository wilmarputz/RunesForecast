'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { validate } from 'bitcoin-address-validation';

interface WalletSearchProps {
  onSearch: (address: string) => void
}

export default function WalletSearch({ onSearch }: WalletSearchProps) {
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
          className={`w-full p-3 pr-12 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-800 dark:text-white ${
            error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          disabled={!validateWalletAddress(walletAddress)}
        >
          <Search size={20} />
        </button>
      </div>
      {error && <p className="mt-2 text-red-500 text-sm">{error}</p>}
    </form>
  )
}