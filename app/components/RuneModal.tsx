'use client'

import { useState } from 'react'
import { ToggleLeft, ToggleRight } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/app/components/ui/dialog'
import { Card, CardContent } from '@/app/components/ui/card'
import { motion } from 'framer-motion'

interface RuneModalProps {
  rune: {
    id: string
    name: string
    priceUSD: number
    priceSats: number
    marketCapUSD: number
    marketCapBTC: number
    supply: number
    current_supply: number
    balance: number
    symbol: string
  }
  onClose: () => void
}

const formatNumber = (num: number, decimals: number = 2) => {
  if (num === undefined) return 'N/A'
  if (isNaN(num)) return 'Invalid'
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
}

const formatCurrency = (num: number) => {
  if (isNaN(num)) return 'Invalid'
  if (num < 0.001) return `$${num.toFixed(6)}`; // Exibir com 6 casas decimais
  if (num < 0.01) return `$${num.toExponential(2)}`;
  if (num < 1000) return `$${formatNumber(num, 2)}`
  if (num < 1000000) return `$${formatNumber(num / 1000, 2)}K`
  if (num < 1000000000) return `$${formatNumber(num / 1000000, 2)}M`
  return `$${formatNumber(num / 1000000000, 2)}B`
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
      marketCapUSD: rune.marketCapUSD * multiplier,
      balanceUSD: rune.balance * rune.priceUSD * multiplier,
    }
  }

  const simulated = simulatePrice(priceChange)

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
            <DialogTitle className="text-2xl font-bold mb-4">{rune.name} {rune.symbol}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-1">Market Cap</h3>
                <p className="text-muted-foreground">USD: {formatCurrency(rune.marketCapUSD)}</p>
                <p className="text-muted-foreground">BTC: {formatNumber(rune.marketCapBTC, 4)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-1">Supply</h3>
                <p className="text-muted-foreground">Current: {formatNumber(rune.current_supply)}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-1">Balance</h3>
                <p className="text-muted-foreground">USD: {formatCurrency(rune.balance * rune.priceUSD)}</p>
                <p className="text-muted-foreground">Tokens: {formatNumber(rune.balance)}</p>
              </CardContent>
            </Card>
          </div>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="priceChange" className="text-sm font-semibold">Price Change</label>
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
                onChange={(e) => handlePriceChange(Number(e.target.value))}
                className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
              />
            ) : (
              <input
                type="number"
                id="priceChange"
                min="-100"
                max="1000"
                value={priceChange}
                onChange={(e) => handlePriceChange(Number(e.target.value))}
                className="w-full p-1 text-sm border rounded bg-muted"
                placeholder="Enter price change"
              />
            )}
            <p className="text-right text-xs text-muted-foreground mt-1">{priceChange}%</p>
          </div>
          <div className="bg-muted rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Simulated Results</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <h4 className="font-semibold mb-2">Price</h4>
                  <div className="flex flex-col space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Original:</span>
                      <span className="font-medium">${(rune.priceUSD)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">New:</span>
                      <span className="font-medium">${(simulated.priceUSD)}</span>
                    </div>
                    <div className="flex justify-end">
                      <PercentageChange original={rune.priceUSD} new={simulated.priceUSD} />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h4 className="font-semibold mb-2">Market Cap</h4>
                  <div className="flex flex-col space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Original:</span>
                      <span className="font-medium">{formatCurrency(rune.marketCapUSD)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">New:</span>
                      <span className="font-medium">{formatCurrency(simulated.marketCapUSD)}</span>
                    </div>
                    <div className="flex justify-end">
                      <PercentageChange original={rune.marketCapUSD} new={simulated.marketCapUSD} />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <h4 className="font-semibold mb-2">Balance</h4>
                  <div className="flex flex-col space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Original:</span>
                      <span className="font-medium">{formatCurrency(rune.balance * rune.priceUSD)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">New:</span>
                      <span className="font-medium">{formatCurrency(simulated.balanceUSD)}</span>
    </div>
                    <div className="flex justify-end">
                      <PercentageChange original={rune.balance * rune.priceUSD} new={simulated.balanceUSD} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </motion.div>
    </Dialog>
  )
}