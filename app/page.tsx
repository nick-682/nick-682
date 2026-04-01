"use client"

import { useState } from "react"
import {
  Plus,
  Package,
  CheckCircle2,
  Truck,
  AlertTriangle,
  TrendingDown,
  Search,
  MapPin,
  Building2,
  Calendar,
  DollarSign,
  Users,
  ChevronRight,
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/lib/auth-context"
import { useWeight } from "@/lib/weight-context"
import { WeightToggle } from "@/components/weight-toggle"
import { produceListings, parishData, demandListings } from "@/lib/data"
import { CROP_TYPES, PARISHES, STATUS_COLORS } from "@/lib/types"
import type { Produce, ProduceStatus, Demand } from "@/lib/types"

function StatusBadge({ status }: { status: ProduceStatus }) {
  const labels: Record<ProduceStatus, string> = {
    available: "Available",
    matched: "Matched",
    "in-transit": "In Transit",
    delivered: "Delivered",
    storage: "Storage",
    processing: "Processing",
  }

  return (
    <Badge variant="outline" className={STATUS_COLORS[status]}>
      {labels[status]}
    </Badge>
  )
}

function AddProduceDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Produce</span>
          <span className="sm:hidden">Add</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Produce</DialogTitle>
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
              <Label>Quantity</Label>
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
            <Label>Harvest Date</Label>
            <Input type="date" />
          </div>
          <div className="space-y-2">
            <Label>Parish Location</Label>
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
            <Label>Price per kg (JMD)</Label>
            <Input type="number" placeholder="0" />
          </div>
          <Button className="w-full" onClick={() => setOpen(false)}>
            Submit Produce
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ProduceCard({ produce }: { produce: Produce }) {
  const { formatWeight, unit, convertWeight } = useWeight()
  
  // Convert price per kg to price per lb if needed
  const displayPrice = unit === "lb" && produce.pricePerKg 
    ? Math.round(produce.pricePerKg / 2.20462) 
    : produce.pricePerKg
  
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-foreground">{produce.cropType}</h3>
            <p className="text-sm text-muted-foreground">
              {formatWeight(produce.quantity)}
            </p>
          </div>
          <StatusBadge status={produce.status} />
        </div>
        <div className="mt-3 space-y-1.5 text-sm sm:mt-4 sm:space-y-2">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Harvest</span>
            <span className="text-right">{new Date(produce.harvestDate).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Parish</span>
            <span className="text-right">{produce.parish}</span>
          </div>
          {displayPrice && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Price/{unit}</span>
              <span className="text-right">J${displayPrice}</span>
            </div>
          )}
        </div>
        {produce.status === "matched" && produce.matchedBuyerId && (
          <div className="mt-3 rounded-lg bg-emerald-500/10 p-2 sm:mt-4 sm:p-3">
            <p className="text-xs font-medium text-emerald-400">
              Matched with buyer - Awaiting pickup
            </p>
          </div>
        )}
        {produce.status === "in-transit" && (
          <div className="mt-3 rounded-lg bg-blue-500/10 p-2 sm:mt-4 sm:p-3">
            <p className="text-xs font-medium text-blue-400">
              Currently in transit to buyer
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function BuyerCard({ demand, onContact }: { demand: Demand; onContact: (demand: Demand) => void }) {
  const { formatWeight, unit } = useWeight()
  const daysUntilDeadline = Math.ceil(
    (new Date(demand.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
  )
  const isUrgent = daysUntilDeadline <= 2
  
  // Convert price per kg to price per lb if needed
  const displayPrice = unit === "lb" ? Math.round(demand.priceOffer / 2.20462) : demand.priceOffer

  return (
    <Card className={`overflow-hidden transition-colors ${isUrgent ? "border-amber-500/50" : ""}`}>
      <CardContent className="p-3 sm:p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
              <h3 className="truncate font-semibold text-foreground">{demand.buyerName}</h3>
            </div>
            <p className="mt-1 text-sm text-muted-foreground capitalize">{demand.buyerType}</p>
          </div>
          {isUrgent && (
            <Badge variant="outline" className="shrink-0 border-amber-500/50 bg-amber-500/10 text-amber-400">
              Urgent
            </Badge>
          )}
        </div>

        <div className="mt-3 rounded-lg bg-muted/50 p-2 sm:mt-4 sm:p-3">
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">{demand.cropType}</span>
            <span className="text-sm text-muted-foreground">
              {formatWeight(demand.quantity)}
            </span>
          </div>
        </div>

        <div className="mt-3 space-y-1.5 text-sm sm:space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span>{demand.parish}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 shrink-0" />
            <span>
              Need by {new Date(demand.deadline).toLocaleDateString()}
              {isUrgent && <span className="ml-1 text-amber-400">({daysUntilDeadline}d left)</span>}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="font-medium text-emerald-400">
              J${displayPrice}/{unit} offered
            </span>
          </div>
        </div>

        <Button 
          className="mt-3 w-full gap-2 sm:mt-4" 
          size="sm"
          onClick={() => onContact(demand)}
        >
          Contact Buyer
          <ChevronRight className="h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

function MarketRecommendation({ parish }: { parish: string }) {
  const data = parishData.find((p) => p.parish === parish)
  if (!data) return null

  const isHighSupply = data.surplus > data.demand * 1.5
  const isLowSupply = data.surplus < data.demand * 0.5

  if (!isHighSupply && !isLowSupply) return null

  return (
    <Card className={isHighSupply ? "border-amber-500/30 bg-amber-500/5" : "border-emerald-500/30 bg-emerald-500/5"}>
      <CardContent className="flex items-start gap-3 p-3 sm:p-4">
        {isHighSupply ? (
          <>
            <TrendingDown className="h-5 w-5 shrink-0 text-amber-400" />
            <div className="min-w-0">
              <p className="font-medium text-amber-400">High Supply in Your Area</p>
              <p className="mt-1 text-sm text-muted-foreground">
                There&apos;s significant surplus in {parish}. Consider exploring buyers in Kingston or St. Andrew.
              </p>
            </div>
          </>
        ) : (
          <>
            <AlertTriangle className="h-5 w-5 shrink-0 text-emerald-400" />
            <div className="min-w-0">
              <p className="font-medium text-emerald-400">High Demand Opportunity</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Demand is outpacing supply in {parish}. Good opportunity for premium pricing.
              </p>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function FindBuyersSection({ userParish }: { userParish: string }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [parishFilter, setParishFilter] = useState<string>("my-parish")
  const [cropFilter, setCropFilter] = useState<string>("all")
  const [contactedBuyer, setContactedBuyer] = useState<Demand | null>(null)

  // Get open demands
  const openDemands = demandListings.filter((d) => d.status === "open")

  // Apply filters
  const filteredDemands = openDemands.filter((demand) => {
    const matchesSearch =
      searchTerm === "" ||
      demand.buyerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      demand.cropType.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesParish =
      parishFilter === "all" ||
      (parishFilter === "my-parish" && demand.parish === userParish) ||
      demand.parish === parishFilter

    const matchesCrop = cropFilter === "all" || demand.cropType === cropFilter

    return matchesSearch && matchesParish && matchesCrop
  })

  // Get unique crop types from open demands
  const availableCrops = [...new Set(openDemands.map((d) => d.cropType))]

  // Count buyers in user's parish
  const buyersInMyParish = openDemands.filter((d) => d.parish === userParish).length

  const handleContact = (demand: Demand) => {
    setContactedBuyer(demand)
  }

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-3 sm:p-4">
            <div className="rounded-lg bg-emerald-500/10 p-2">
              <Users className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground sm:text-sm">Active Buyers</p>
              <p className="text-lg font-bold sm:text-xl">{openDemands.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3 sm:p-4">
            <div className="rounded-lg bg-blue-500/10 p-2">
              <MapPin className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground sm:text-sm">In Your Parish</p>
              <p className="text-lg font-bold sm:text-xl">{buyersInMyParish}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="sm:col-span-2 lg:col-span-1">
          <CardContent className="flex items-center gap-3 p-3 sm:p-4">
            <div className="rounded-lg bg-amber-500/10 p-2">
              <DollarSign className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground sm:text-sm">Avg. Price Offer</p>
              <p className="text-lg font-bold sm:text-xl">
                J${Math.round(openDemands.reduce((acc, d) => acc + d.priceOffer, 0) / openDemands.length || 0)}/kg
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search buyers or crops..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Select value={parishFilter} onValueChange={setParishFilter}>
            <SelectTrigger className="w-full sm:w-[160px]">
              <SelectValue placeholder="Parish" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="my-parish">My Parish ({userParish})</SelectItem>
              <SelectItem value="all">All Parishes</SelectItem>
              {PARISHES.map((parish) => (
                <SelectItem key={parish} value={parish}>
                  {parish}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={cropFilter} onValueChange={setCropFilter}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <SelectValue placeholder="Crop" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Crops</SelectItem>
              {availableCrops.map((crop) => (
                <SelectItem key={crop} value={crop}>
                  {crop}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Buyer Cards Grid */}
      {filteredDemands.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-8 sm:py-12">
            <Users className="h-10 w-10 text-muted-foreground/50 sm:h-12 sm:w-12" />
            <h3 className="mt-4 font-medium">No buyers found</h3>
            <p className="mt-1 text-center text-sm text-muted-foreground">
              {parishFilter === "my-parish"
                ? `No active buyers in ${userParish}. Try searching all parishes.`
                : "Try adjusting your search or filters"}
            </p>
            {parishFilter === "my-parish" && (
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setParishFilter("all")}
              >
                View All Parishes
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {filteredDemands.map((demand) => (
            <BuyerCard key={demand.id} demand={demand} onContact={handleContact} />
          ))}
        </div>
      )}

      {/* Contact Dialog */}
      <Dialog open={!!contactedBuyer} onOpenChange={(open) => !open && setContactedBuyer(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Contact Buyer</DialogTitle>
          </DialogHeader>
          {contactedBuyer && (
            <div className="space-y-4 py-4">
              <div className="rounded-lg bg-muted/50 p-4">
                <h4 className="font-semibold">{contactedBuyer.buyerName}</h4>
                <p className="text-sm text-muted-foreground capitalize">{contactedBuyer.buyerType}</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Looking for</span>
                  <span className="font-medium">{contactedBuyer.cropType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Quantity</span>
                  <span>{contactedBuyer.quantity.toLocaleString()} {contactedBuyer.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price Offer</span>
                  <span className="font-medium text-emerald-400">J${contactedBuyer.priceOffer}/kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location</span>
                  <span>{contactedBuyer.parish}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Deadline</span>
                  <span>{new Date(contactedBuyer.deadline).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="space-y-2 pt-2">
                <Button className="w-full">
                  Send Offer to Buyer
                </Button>
                <Button variant="outline" className="w-full" onClick={() => setContactedBuyer(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function FarmerDashboard() {
  const { user } = useAuth()

  if (!user || user.role !== "farmer") {
    return (
      <div className="flex min-h-screen flex-col bg-background lg:flex-row">
        <AppSidebar />
        <main className="flex flex-1 items-center justify-center p-4">
          <p className="text-muted-foreground">Please switch to Farmer view</p>
        </main>
      </div>
    )
  }

  // Filter produce for current farmer
  const myProduce = produceListings.filter((p) => p.farmerId === user.id)

  const stats = {
    total: myProduce.length,
    available: myProduce.filter((p) => p.status === "available").length,
    matched: myProduce.filter((p) => p.status === "matched").length,
    inTransit: myProduce.filter((p) => p.status === "in-transit").length,
  }

  return (
    <div className="flex min-h-screen flex-col bg-background lg:flex-row">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div>
              <h1 className="text-xl font-bold text-foreground sm:text-2xl">Welcome, {user.name.split(" ")[0]}</h1>
              <p className="text-sm text-muted-foreground sm:text-base">
                {user.parish} Parish
              </p>
            </div>
            <AddProduceDialog />
          </div>

          {/* Market Recommendation */}
          <div className="mb-4 sm:mb-6">
            <MarketRecommendation parish={user.parish} />
          </div>

          {/* Tabs for My Produce and Find Buyers */}
          <Tabs defaultValue="my-produce" className="space-y-4 sm:space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="my-produce" className="gap-2">
                <Package className="h-4 w-4" />
                <span className="hidden sm:inline">My Produce</span>
                <span className="sm:hidden">Produce</span>
              </TabsTrigger>
              <TabsTrigger value="find-buyers" className="gap-2">
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">Find Buyers</span>
                <span className="sm:hidden">Buyers</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="my-produce" className="space-y-4 sm:space-y-6">
              {/* Stats Cards */}
              <div className="grid gap-3 grid-cols-2 lg:grid-cols-4 sm:gap-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between p-3 pb-1 sm:p-6 sm:pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">
                      Total Listings
                    </CardTitle>
                    <Package className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                    <div className="text-xl font-bold sm:text-2xl">{stats.total}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between p-3 pb-1 sm:p-6 sm:pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">
                      Available
                    </CardTitle>
                    <div className="h-2 w-2 rounded-full bg-amber-400" />
                  </CardHeader>
                  <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                    <div className="text-xl font-bold text-amber-400 sm:text-2xl">{stats.available}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between p-3 pb-1 sm:p-6 sm:pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">
                      Matched
                    </CardTitle>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  </CardHeader>
                  <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                    <div className="text-xl font-bold text-emerald-400 sm:text-2xl">{stats.matched}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between p-3 pb-1 sm:p-6 sm:pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground sm:text-sm">
                      In Transit
                    </CardTitle>
                    <Truck className="h-4 w-4 text-blue-400" />
                  </CardHeader>
                  <CardContent className="p-3 pt-0 sm:p-6 sm:pt-0">
                    <div className="text-xl font-bold text-blue-400 sm:text-2xl">{stats.inTransit}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Produce Grid */}
              <div>
                <h2 className="mb-3 text-base font-semibold sm:mb-4 sm:text-lg">Your Listings</h2>
                {myProduce.length === 0 ? (
                  <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-8 sm:py-12">
                      <Package className="h-10 w-10 text-muted-foreground/50 sm:h-12 sm:w-12" />
                      <h3 className="mt-4 font-medium">No produce listed</h3>
                      <p className="mt-1 text-center text-sm text-muted-foreground">
                        Add your first produce to start receiving matches
                      </p>
                      <div className="mt-4">
                        <AddProduceDialog />
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
                    {myProduce.map((produce) => (
                      <ProduceCard key={produce.id} produce={produce} />
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="find-buyers">
              <FindBuyersSection userParish={user.parish} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
