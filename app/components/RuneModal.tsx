'use client'

import { useState } from 'react'
import { X, ToggleLeft, ToggleRight } from 'lucide-react'
import { Bar, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/app/components/ui/dialog'
import { motion } from 'framer-motion';

interface RuneModalProps {
  rune: {
    id: string
    name: string
    priceUSD: number
    priceSats: number
    marketCapUSD: number
    marketCapBTC: number
    supply: number
    current_supply: number // Novo campo adicionado
    balance: number
    symbol: string
  }
  onClose: () => void
}

const formatNumber = (num: number | undefined, decimals: number = 2) => {
  if (num === undefined) return 'N/A';
  if (isNaN(num)) return 'Invalid';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

const PercentageChange = ({ original, new: newValue }: { original: number; new: number }) => {
  const percentChange = ((newValue - original) / original) * 100
  const isPositive = percentChange >= 0
  return (
    <span className={`flex items-center ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
      {isPositive ? '+' : '-'}
      {Math.abs(percentChange).toFixed(2)}%
    </span>
  )
}

export default function RuneModal({ rune, onClose }: RuneModalProps) {
  const [priceChange, setPriceChange] = useState(0)
  const [isSlider, setIsSlider] = useState(true)

  const handlePriceChange = (value: number) => {
    setPriceChange(value)
  }

  const simulatePrice = (changePercentage: number) => {
    const multiplier = 1 + changePercentage / 100
    return {
      priceUSD: rune.priceUSD * multiplier,
      priceSats: rune.priceSats * multiplier,
      marketCapUSD: rune.marketCapUSD * multiplier,
      marketCapBTC: rune.marketCapBTC * multiplier,
      balanceUSD: rune.balance * rune.priceUSD * multiplier,
      balanceBTC: (rune.balance * rune.priceUSD * multiplier) / (rune.marketCapBTC * multiplier / rune.marketCapUSD)
    }
  }

  const simulated = simulatePrice(priceChange)
  const chartData = [
    { name: 'Price', original: rune.priceUSD, new: simulated.priceUSD },
    { name: 'Market Cap', original: rune.marketCapUSD, new: simulated.marketCapUSD },
    { name: 'Balance', original: rune.balance * rune.priceUSD, new: simulated.balanceUSD }
  ]

  return (
    <Dialog open={true} onOpenChange={() => onClose()}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <DialogContent className="sm:max-w-[90vw] md:max-w-[80vw] lg:max-w-[70vw] xl:max-w-[60vw] bg-background text-foreground p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold mb-4">Detalhes da Runa {rune.symbol}</DialogTitle>
          </DialogHeader>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Fechar</span>
          </button>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-muted rounded-lg p-2">
              <h3 className="font-semibold mb-1">Market Cap</h3>
              <p className="text-muted-foreground">USD: ${formatNumber(rune.marketCapUSD)}</p>
              <p className="text-muted-foreground">BTC: {formatNumber(rune.marketCapBTC, 4)}</p>
            </div>
            <div className="bg-muted rounded-lg p-2">
              <h3 className="font-semibold mb-1">Supply</h3>
              <p className="text-muted-foreground">Current: {formatNumber(rune.current_supply)}</p>
            </div>
            <div className="bg-muted rounded-lg p-2">
              <h3 className="font-semibold mb-1">Balance</h3>
              <p className="text-muted-foreground">USD: ${formatNumber(rune.balance * rune.priceUSD)}</p>
              <p className="text-muted-foreground">BTC: {formatNumber((rune.balance * rune.priceUSD) / (rune.marketCapBTC / rune.marketCapUSD), 4)}</p>
            </div>
          </div>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="priceChange" className="text-sm font-semibold">Mudança de Preço</label>
              <button onClick={() => setIsSlider(!isSlider)} className="text-blue-500 hover:text-blue-600">
                {isSlider ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
              </button>
            </div>
            {isSlider ? (
              <input
                type="range"
                id="priceChange"
                min="-100"
                max="1000"
                value={priceChange}
                onChange={(e) => handlePriceChange(e.target.value)}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
              />
            ) : (
              <input
                type="number"
                id="priceChange"
                min="-100"
                max="1000"
                value={priceChange}
                onChange={(e) => handlePriceChange(e.target.value)}
                className="w-full p-1 text-sm border rounded bg-muted"
                placeholder="Digite a mudança de preço"
              />
            )}
            <p className="text-right text-xs text-muted-foreground mt-1">{priceChange ? `${priceChange}%` : '0%'}</p>
          </div>
          <div className="bg-muted rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Resultados Simulados</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {chartData.map((item) => (
                <div key={item.name} className="bg-background rounded-lg p-2">
                  <h4 className="font-semibold mb-1">{item.name}</h4>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xs text-muted-foreground">Original</p>
                      <p className="font-medium">${formatNumber(item.original)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">New</p>
                      <p className="font-medium">${formatNumber(item.new)}</p>
                    </div>
                    <PercentageChange original={item.original} new={item.new} />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="original" fill="#8884d8" name="Original" />
                  <Bar dataKey="new" fill="#82ca9d" name="New" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </motion.div>
    </Dialog>
  )
}