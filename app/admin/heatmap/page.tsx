"use client"

import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { parishData } from "@/lib/data"
import { cn } from "@/lib/utils"

function getHeatColor(surplus: number, demand: number) {
  const ratio = surplus / Math.max(demand, 0.1)
  
  if (ratio > 2) return "bg-amber-500/40 border-amber-500/50" // High surplus
  if (ratio > 1.2) return "bg-amber-500/20 border-amber-500/30" // Moderate surplus
  if (ratio < 0.5) return "bg-red-500/30 border-red-500/40" // High demand / urgent
  if (ratio < 0.8) return "bg-red-500/15 border-red-500/25" // Moderate demand
  return "bg-emerald-500/20 border-emerald-500/30" // Balanced
}

function getStatusLabel(surplus: number, demand: number) {
  const ratio = surplus / Math.max(demand, 0.1)
  
  if (ratio > 2) return { label: "High Surplus", color: "text-amber-400" }
  if (ratio > 1.2) return { label: "Surplus", color: "text-amber-400" }
  if (ratio < 0.5) return { label: "Urgent Demand", color: "text-red-400" }
  if (ratio < 0.8) return { label: "High Demand", color: "text-red-400" }
  return { label: "Balanced", color: "text-emerald-400" }
}

function ParishCard({ data }: { data: typeof parishData[0] }) {
  const heatColor = getHeatColor(data.surplus, data.demand)
  const status = getStatusLabel(data.surplus, data.demand)

  return (
    <Card className={cn("transition-all hover:scale-[1.02]", heatColor)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold">{data.parish}</h3>
          <span className={cn("text-xs font-medium", status.color)}>
            {status.label}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-amber-400">{data.surplus}</p>
            <p className="text-xs text-muted-foreground">Surplus (t)</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-emerald-400">{data.demand}</p>
            <p className="text-xs text-muted-foreground">Demand (t)</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-400">{data.activeDeliveries}</p>
            <p className="text-xs text-muted-foreground">Deliveries</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ParishHeatmapPage() {
  const { user } = useAuth()

  if (!user || user.role !== "admin") {
    return (
      <div className="flex h-screen bg-background">
        <AppSidebar />
        <main className="flex flex-1 items-center justify-center">
          <p className="text-muted-foreground">Please switch to Admin view</p>
        </main>
      </div>
    )
  }

  // Sort parishes by net surplus (surplus - demand)
  const sortedParishes = [...parishData].sort(
    (a, b) => (b.surplus - b.demand) - (a.surplus - a.demand)
  )

  const totalSurplus = parishData.reduce((sum, p) => sum + p.surplus, 0)
  const totalDemand = parishData.reduce((sum, p) => sum + p.demand, 0)
  const totalDeliveries = parishData.reduce((sum, p) => sum + p.activeDeliveries, 0)

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Parish Heatmap</h1>
            <p className="text-muted-foreground">
              Surplus vs demand visualization across Jamaica
            </p>
          </div>

          {/* Legend */}
          <Card className="mb-6">
            <CardContent className="py-4">
              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded bg-amber-500/40 border border-amber-500/50" />
                  <span className="text-sm text-muted-foreground">High Surplus</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded bg-amber-500/20 border border-amber-500/30" />
                  <span className="text-sm text-muted-foreground">Surplus</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded bg-emerald-500/20 border border-emerald-500/30" />
                  <span className="text-sm text-muted-foreground">Balanced</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded bg-red-500/15 border border-red-500/25" />
                  <span className="text-sm text-muted-foreground">High Demand</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded bg-red-500/30 border border-red-500/40" />
                  <span className="text-sm text-muted-foreground">Urgent</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Totals */}
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Surplus
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-amber-400">
                  {totalSurplus.toFixed(1)} tons
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Demand
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-emerald-400">
                  {totalDemand.toFixed(1)} tons
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Deliveries
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-blue-400">{totalDeliveries}</p>
              </CardContent>
            </Card>
          </div>

          {/* Parish Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedParishes.map((parish) => (
              <ParishCard key={parish.parish} data={parish} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
