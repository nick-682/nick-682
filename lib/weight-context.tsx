"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { KG_TO_LB, type WeightUnit } from "./types"

interface WeightContextType {
  unit: WeightUnit
  setUnit: (unit: WeightUnit) => void
  convertWeight: (valueInKg: number) => number
  formatWeight: (valueInKg: number, showUnit?: boolean) => string
  getUnitLabel: () => string
  getPriceLabel: () => string
}

const WeightContext = createContext<WeightContextType | null>(null)

export function WeightProvider({ children }: { children: ReactNode }) {
  const [unit, setUnit] = useState<WeightUnit>("kg")

  const convertWeight = (valueInKg: number): number => {
    if (unit === "lb") {
      return valueInKg * KG_TO_LB
    }
    return valueInKg
  }

  const formatWeight = (valueInKg: number, showUnit = true): string => {
    const converted = convertWeight(valueInKg)
    const formatted = converted.toLocaleString(undefined, {
      maximumFractionDigits: 1,
    })
    return showUnit ? `${formatted} ${unit}` : formatted
  }

  const getUnitLabel = (): string => unit

  const getPriceLabel = (): string => (unit === "kg" ? "/kg" : "/lb")

  return (
    <WeightContext.Provider
      value={{
        unit,
        setUnit,
        convertWeight,
        formatWeight,
        getUnitLabel,
        getPriceLabel,
      }}
    >
      {children}
    </WeightContext.Provider>
  )
}

export function useWeight() {
  const context = useContext(WeightContext)
  if (!context) {
    throw new Error("useWeight must be used within a WeightProvider")
  }
  return context
}
