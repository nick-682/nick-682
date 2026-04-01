"use client"

import { Scale } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useWeight } from "@/lib/weight-context"
import type { WeightUnit } from "@/lib/types"

export function WeightToggle() {
  const { unit, setUnit } = useWeight()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Scale className="h-4 w-4" />
          <span className="uppercase">{unit}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem 
          onClick={() => setUnit("kg")}
          className={unit === "kg" ? "bg-accent" : ""}
        >
          Kilograms (kg)
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setUnit("lb")}
          className={unit === "lb" ? "bg-accent" : ""}
        >
          Pounds (lb)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function WeightToggleCompact() {
  const { unit, setUnit } = useWeight()

  const toggleUnit = () => {
    setUnit(unit === "kg" ? "lb" : "kg")
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleUnit}
      className="gap-1.5 px-2 text-xs"
    >
      <Scale className="h-3.5 w-3.5" />
      <span className="uppercase">{unit}</span>
    </Button>
  )
}
