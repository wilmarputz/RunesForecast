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
    <form onSubmit={handleSearch} className="mb-4">
      <div className="relative">
        <input
          type="text"
          value={walletAddress}
          onChange={(e) => {
            setWalletAddress(e.target.value)
            setError('')
          }}
          placeholder="Enter bc1 wallet address"
          className={`w-full p-2 pr-10 text-sm rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all dark:bg-gray-700 dark:text-white ${
            error ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
          }`}
        />
        <button
          type="submit"
          className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          disabled={!validateWalletAddress(walletAddress)}
        >
          <Search size={16} />
        </button>
      </div>
      {error && <p className="mt-1 text-red-500 text-xs">{error}</p>}
    </form>
  )
}