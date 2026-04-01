"use client"

import {
  Package,
  Truck,
  TrendingUp,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { systemMetrics, transactions, parishData } from "@/lib/data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts"

function TransactionCard({ transaction }: { transaction: typeof transactions[0] }) {
  const typeColors = {
    match: "bg-emerald-500/20 text-emerald-400",
    delivery: "bg-blue-500/20 text-blue-400",
    storage: "bg-purple-500/20 text-purple-400",
    processing: "bg-orange-500/20 text-orange-400",
  }

  return (
    <div className="flex items-center justify-between border-b border-border py-3 last:border-0">
      <div className="flex items-center gap-3">
        <Badge variant="outline" className={typeColors[transaction.type]}>
          {transaction.type}
        </Badge>
        <div>
          <p className="font-medium">
            {transaction.quantity.toLocaleString()} kg {transaction.cropType}
          </p>
          <p className="text-sm text-muted-foreground">
            {transaction.fromParish} → {transaction.toParish}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium">{transaction.status}</p>
        <p className="text-xs text-muted-foreground">
          {new Date(transaction.timestamp).toLocaleTimeString()}
        </p>
      </div>
    </div>
  )
}

function ParishChart() {
  const chartData = parishData
    .map((p) => ({
      name: p.parish.replace("St. ", "St."),
      surplus: p.surplus,
      demand: p.demand,
      net: p.surplus - p.demand,
    }))
    .sort((a, b) => b.net - a.net)
    .slice(0, 8)

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle className="text-base">Surplus vs Demand by Parish</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 80 }}>
              <XAxis type="number" tickFormatter={(v) => `${v}t`} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
                formatter={(value: number, name: string) => [
                  `${value.toFixed(1)} tons`,
                  name === "surplus" ? "Surplus" : "Demand",
                ]}
              />
              <Bar dataKey="surplus" fill="hsl(45, 70%, 50%)" radius={[0, 4, 4, 0]} />
              <Bar dataKey="demand" fill="hsl(145, 60%, 45%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-amber-500" />
            <span className="text-sm text-muted-foreground">Surplus</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded bg-primary" />
            <span className="text-sm text-muted-foreground">Demand</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function AdminDashboard() {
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

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              System overview and logistics monitoring
            </p>
          </div>

          {/* Key Metrics */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Surplus
                </CardTitle>
                <Package className="h-4 w-4 text-amber-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{systemMetrics.totalSurplus} tons</div>
                <p className="mt-1 flex items-center text-xs text-amber-400">
                  <ArrowUpRight className="mr-1 h-3 w-3" />
                  High supply in rural parishes
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active Deliveries
                </CardTitle>
                <Truck className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-400">
                  {systemMetrics.activeDeliveries}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Avg. {systemMetrics.avgDeliveryTime} min delivery time
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Match Rate
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-400">
                  {systemMetrics.matchRate}%
                </div>
                <p className="mt-1 flex items-center text-xs text-emerald-400">
                  <ArrowUpRight className="mr-1 h-3 w-3" />
                  +5% from last week
                </p>
              </CardContent>
            </Card>
            <Card className="bg-emerald-500/10 border-emerald-500/30">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-emerald-400">
                  Waste Prevented
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-400">
                  {systemMetrics.wastePrevented} tons
                </div>
                <p className="mt-1 text-xs text-emerald-400/80">
                  Cumulative impact this month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts and Transactions */}
          <div className="grid gap-6 lg:grid-cols-3">
            <ParishChart />

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent className="max-h-80 overflow-y-auto">
                {transactions.map((t) => (
                  <TransactionCard key={t.id} transaction={t} />
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
