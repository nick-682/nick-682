"use client"

import { useState } from "react"
import {
  Truck,
  MapPin,
  Package,
  Clock,
  CheckCircle2,
  Navigation,
  ArrowRight,
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { deliveries } from "@/lib/data"
import { STATUS_COLORS } from "@/lib/types"
import type { Delivery, DeliveryStatus } from "@/lib/types"

function DeliveryStatusBadge({ status }: { status: DeliveryStatus }) {
  const labels: Record<DeliveryStatus, string> = {
    pending: "Pending",
    accepted: "Accepted",
    "picked-up": "Picked Up",
    delivered: "Delivered",
  }

  return (
    <Badge variant="outline" className={STATUS_COLORS[status]}>
      {labels[status]}
    </Badge>
  )
}

function DeliveryCard({
  delivery,
  onAccept,
  onPickup,
  onDeliver,
}: {
  delivery: Delivery
  onAccept: () => void
  onPickup: () => void
  onDeliver: () => void
}) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <div>
            <p className="text-sm text-muted-foreground">Delivery #{delivery.id}</p>
            <p className="font-semibold">{delivery.loadSize.toLocaleString()} kg</p>
          </div>
          <DeliveryStatusBadge status={delivery.status} />
        </div>

        {/* Route */}
        <div className="p-4">
          <div className="flex items-start gap-3">
            <div className="flex flex-col items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500/20">
                <MapPin className="h-4 w-4 text-amber-400" />
              </div>
              <div className="h-12 w-0.5 bg-border" />
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
                <MapPin className="h-4 w-4 text-emerald-400" />
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground">PICKUP</p>
                <p className="font-medium">{delivery.pickupParish}</p>
                <p className="text-sm text-muted-foreground">{delivery.pickupLocation}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">DROP-OFF</p>
                <p className="font-medium">{delivery.dropoffParish}</p>
                <p className="text-sm text-muted-foreground">{delivery.dropoffLocation}</p>
              </div>
            </div>
          </div>

          {/* Route Info */}
          <div className="mt-4 flex items-center gap-4 rounded-lg bg-muted/50 p-3">
            <div className="flex items-center gap-2">
              <Navigation className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{delivery.estimatedDistance} km</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{delivery.estimatedTime} min</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-border p-4">
          {delivery.status === "pending" && (
            <Button className="w-full" onClick={onAccept}>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Accept Delivery
            </Button>
          )}
          {delivery.status === "accepted" && (
            <Button className="w-full" onClick={onPickup}>
              <Package className="mr-2 h-4 w-4" />
              Confirm Pickup
            </Button>
          )}
          {delivery.status === "picked-up" && (
            <Button className="w-full" onClick={onDeliver}>
              <Truck className="mr-2 h-4 w-4" />
              Mark as Delivered
            </Button>
          )}
          {delivery.status === "delivered" && (
            <div className="flex items-center justify-center gap-2 text-emerald-400">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">Delivery Complete</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default function DriverDashboard() {
  const { user } = useAuth()
  const [localDeliveries, setLocalDeliveries] = useState(deliveries)

  if (!user || user.role !== "driver") {
    return (
      <div className="flex h-screen bg-background">
        <AppSidebar />
        <main className="flex flex-1 items-center justify-center">
          <p className="text-muted-foreground">Please switch to Driver view</p>
        </main>
      </div>
    )
  }

  // Filter deliveries for current driver
  const myDeliveries = localDeliveries.filter((d) => d.driverId === user.id)

  const stats = {
    pending: myDeliveries.filter((d) => d.status === "pending").length,
    active: myDeliveries.filter((d) => d.status === "accepted" || d.status === "picked-up").length,
    completed: myDeliveries.filter((d) => d.status === "delivered").length,
    totalDistance: myDeliveries.reduce((sum, d) => sum + d.estimatedDistance, 0),
  }

  const updateDeliveryStatus = (deliveryId: string, newStatus: DeliveryStatus) => {
    setLocalDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId
          ? {
              ...d,
              status: newStatus,
              ...(newStatus === "picked-up" ? { pickedUpAt: new Date().toISOString() } : {}),
              ...(newStatus === "delivered" ? { deliveredAt: new Date().toISOString() } : {}),
            }
          : d
      )
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <AppSidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">My Deliveries</h1>
            <p className="text-muted-foreground">
              Manage your delivery jobs and update status
            </p>
          </div>

          {/* Stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pending
                </CardTitle>
                <div className="h-2 w-2 rounded-full bg-amber-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-amber-400">{stats.pending}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Active
                </CardTitle>
                <Truck className="h-4 w-4 text-blue-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-400">{stats.active}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Completed
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-emerald-400">{stats.completed}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Distance
                </CardTitle>
                <Navigation className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalDistance} km</div>
              </CardContent>
            </Card>
          </div>

          {/* Delivery Cards */}
          <div>
            <h2 className="mb-4 text-lg font-semibold">Active Jobs</h2>
            {myDeliveries.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Truck className="h-12 w-12 text-muted-foreground/50" />
                  <h3 className="mt-4 font-medium">No delivery jobs</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    New jobs will appear here when assigned
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {myDeliveries.map((delivery) => (
                  <DeliveryCard
                    key={delivery.id}
                    delivery={delivery}
                    onAccept={() => updateDeliveryStatus(delivery.id, "accepted")}
                    onPickup={() => updateDeliveryStatus(delivery.id, "picked-up")}
                    onDeliver={() => updateDeliveryStatus(delivery.id, "delivered")}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
