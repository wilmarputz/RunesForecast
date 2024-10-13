'use client'

import { useState } from 'react'
import { Filter, Check } from 'lucide-react'

interface FilterDropdownProps {
  onFilterChange: (type: string, order: string) => void
}

export default function FilterDropdown({ onFilterChange }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null)

  const handleFilterClick = (type: string, order: string) => {
    onFilterChange(type, order)
    setSelectedFilter(`${type}-${order}`)
    setIsOpen(false)
  }

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex justify-center w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 dark:focus:ring-offset-gray-800 focus:ring-blue-500 dark:focus:ring-blue-400 transition-colors duration-300"
      >
        <Filter size={20} className="mr-2" />
        Filtrar
      </button>
      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 dark:divide-gray-700">
          <div className="py-1">
            {[ 
              { label: 'Market Cap (Alto para Baixo)', value: 'marketCap-desc' },
              { label: 'Market Cap (Baixo para Alto)', value: 'marketCap-asc' },
              { label: 'Preço (Alto para Baixo)', value: 'price-desc' },
              { label: 'Preço (Baixo para Alto)', value: 'price-asc' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => handleFilterClick(...option.value.split('-') as [string, string])}
                className="flex items-center justify-between w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
              >
                {option.label}
                {selectedFilter === option.value && <Check size={16} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}