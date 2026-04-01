"use client"

import { useState } from "react"
import {
  Plus,
  Search,
  MapPin,
  Clock,
  ShoppingCart,
  CheckCircle2,
  Package,
  ArrowRight,
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useAuth } from "@/lib/auth-context"
import { produceListings, demandListings, findMatchingSupply } from "@/lib/data"
import { CROP_TYPES, PARISHES, STATUS_COLORS } from "@/lib/types"
import type { Produce, Demand, DemandStatus } from "@/lib/types"

function DemandStatusBadge({ status }: { status: DemandStatus }) {
  const labels: Record<DemandStatus, string> = {
    open: "Open",
    claimed: "Claimed",
    fulfilled: "Fulfilled",
    expired: "Expired",
  }

  return (
    <Badge variant="outline" className={STATUS_COLORS[status]}>
      {labels[status]}
    </Badge>
  )
}

function PostDemandDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Post Demand
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Post New Demand</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Crop Type</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select crop" />
              </SelectTrigger>
              <SelectContent>
                {CROP_TYPES.map((crop) => (
                  <SelectItem key={crop} value={crop.toLowerCase()}>
                    {crop}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Quantity Needed</Label>
              <Input type="number" placeholder="0" />
            </div>
            <div className="space-y-2">
              <Label>Unit</Label>
              <Select defaultValue="kg">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kg">Kilograms (kg)</SelectItem>
                  <SelectItem value="tons">Tons</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Deadline</Label>
            <Input type="date" />
          </div>
          <div className="space-y-2">
            <Label>Delivery Parish</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select parish" />
              </SelectTrigger>
              <SelectContent>
                {PARISHES.map((parish) => (
                  <SelectItem key={parish} value={parish.toLowerCase()}>
                    {parish}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Price Offer per kg (JMD)</Label>
            <Input type="number" placeholder="0" />
          </div>
          <Button className="w-full" onClick={() => setOpen(false)}>
            Post Demand
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function SupplyCard({ produce, onClaim }: { produce: Produce; onClaim: () => void }) {
  return (
    <Card className="overflow-hidden transition-all hover:border-primary/50">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-foreground">{produce.cropType}</h3>
            <p className="text-sm text-muted-foreground">{produce.farmerName}</p>
          </div>
          <Badge variant="outline" className={STATUS_COLORS[produce.status]}>
            {produce.status}
          </Badge>
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>{produce.quantity.toLocaleString()} {produce.unit}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{produce.parish}</span>
          </div>
          {produce.pricePerKg && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="font-medium text-foreground">J${produce.pricePerKg}/kg</span>
            </div>
          )}
        </div>
        {produce.status === "available" && (
          <Button className="mt-4 w-full" onClick={onClaim}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Claim Order
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

function DemandCard({ demand }: { demand: Demand }) {
  const matchingSupply = findMatchingSupply(demand)

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-foreground">{demand.cropType}</h3>
            <p className="text-sm text-muted-foreground">
              {demand.quantity.toLocaleString()} {demand.unit} needed
            </p>
          </div>
          <DemandStatusBadge status={demand.status} />
        </div>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{demand.parish}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Deadline: {new Date(demand.deadline).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground">Offer:</span>
            <span className="font-medium text-foreground">J${demand.priceOffer}/kg</span>
          </div>
        </div>
        {demand.status === "open" && matchingSupply.length > 0 && (
          <div className="mt-4 rounded-lg bg-emerald-500/10 p-3">
            <p className="text-xs font-medium text-emerald-400">
              {matchingSupply.length} matching supplier{matchingSupply.length > 1 ? "s" : ""} available
            </p>
          </div>
        )}
        {demand.status === "claimed" && (
          <div className="mt-4 rounded-lg bg-blue-500/10 p-3">
            <p className="text-xs font-medium text-blue-400">
              Order claimed - Awaiting delivery
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function BuyerDashboard() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedParish, setSelectedParish] = useState<string>("all")

  if (!user || user.role !== "buyer") {
    return (
      <div className="flex h-screen bg-background">
        <AppSidebar />
        <main className="flex flex-1 items-center justify-center">
          <p className="text-muted-foreground">Please switch to Buyer view</p>
        </main>
      </div>
    )
  }

  // Filter available supply
  const availableSupply = produceListings.filter((p) => {
    const matchesSearch = p.cropType.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesParish = selectedParish === "all" || p.parish === selectedParish
    return p.status === "available" && matchesSearch && matchesParish
  })

  // Filter demands for current buyer
  const myDemands = demandListings.filter((d) => d.buyerId === user.id)

  const stats = {
    openDemands: myDemands.filter((d) => d.status === "open").length,
    claimedOrders: myDemands.filter((d) => d.status === "claimed").length,
    availableNearby: produceListings.filter(
      (p) => p.status === "available" && p.parish === user.parish
    ).length,
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Find Supply</h1>
              <p className="text-muted-foreground">
                Browse available produce and manage your demands
              </p>
            </div>
            <PostDemandDialog />
          </div>

          {/* Stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Open Demands
                </CardTitle>
                <div className="h-2 w-2 rounded-full bg-amber-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-400">{stats.openDemands}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Claimed Orders
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-400">{stats.claimedOrders}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Available Nearby
                </CardTitle>
                <MapPin className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-400">{stats.availableNearby}</div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="supply" className="space-y-6">
            <TabsList>
              <TabsTrigger value="supply">Available Supply</TabsTrigger>
              <TabsTrigger value="demands">My Demands</TabsTrigger>
            </TabsList>

            <TabsContent value="supply" className="space-y-4">
              {/* Filters */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search crops..."
                    className="pl-9"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={selectedParish} onValueChange={setSelectedParish}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="All Parishes" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Parishes</SelectItem>
                    {PARISHES.map((parish) => (
                      <SelectItem key={parish} value={parish}>
                        {parish}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Supply Grid */}
              {availableSupply.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Package className="h-12 w-12 text-muted-foreground/50" />
                    <h3 className="mt-4 font-medium">No matching supply found</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Try adjusting your search or filters
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {availableSupply.map((produce) => (
                    <SupplyCard
                      key={produce.id}
                      produce={produce}
                      onClaim={() => {
                        // Simulated claim action
                        alert(`Claimed ${produce.quantity}kg of ${produce.cropType} from ${produce.farmerName}`)
                      }}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="demands" className="space-y-4">
              {myDemands.length === 0 ? (
                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <ShoppingCart className="h-12 w-12 text-muted-foreground/50" />
                    <h3 className="mt-4 font-medium">No demands posted</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Post a demand to let farmers know what you need
                    </p>
                    <PostDemandDialog />
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {myDemands.map((demand) => (
                    <DemandCard key={demand.id} demand={demand} />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
