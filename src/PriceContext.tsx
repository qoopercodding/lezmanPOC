import { createContext, useContext, useState, type ReactNode } from 'react'

export interface PriceData {
  radio: number
  fiber150: number
  fiber250: number
  heroTitle: string
  heroSubtitle: string
}

interface PriceContextType {
  prices: PriceData
  setPrices: (update: Partial<PriceData>) => void
}

const PriceContext = createContext<PriceContextType | null>(null)

const defaultPrices: PriceData = {
  radio: 40,
  fiber150: 40,
  fiber250: 60,
  heroTitle: 'Szybki Internet dla Leżajska',
  heroSubtitle: 'Światłowód i internet radiowy. Działamy od 1994 roku.',
}

export function PriceProvider({ children }: { children: ReactNode }) {
  const [prices, _setPrices] = useState<PriceData>(defaultPrices)

  const setPrices = (update: Partial<PriceData>) => {
    _setPrices(prev => ({ ...prev, ...update }))
  }

  return (
    <PriceContext.Provider value={{ prices, setPrices }}>
      {children}
    </PriceContext.Provider>
  )
}

export function usePrices() {
  const ctx = useContext(PriceContext)
  if (!ctx) throw new Error('usePrices must be used within PriceProvider')
  return ctx
}
