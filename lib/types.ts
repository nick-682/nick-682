// FarmFlow Types - Agricultural Logistics Platform for Jamaica

export type Parish =
  | "Kingston"
  | "St. Andrew"
  | "St. Thomas"
  | "Portland"
  | "St. Mary"
  | "St. Ann"
  | "Trelawny"
  | "St. James"
  | "Hanover"
  | "Westmoreland"
  | "St. Elizabeth"
  | "Manchester"
  | "Clarendon"
  | "St. Catherine"

export type UserRole = "farmer" | "buyer" | "driver" | "admin"

export type ProduceStatus = "available" | "matched" | "in-transit" | "delivered" | "storage" | "processing"

export type DemandStatus = "open" | "claimed" | "fulfilled" | "expired"

export type DeliveryStatus = "pending" | "accepted" | "picked-up" | "delivered"

export type UrgencyLevel = "low" | "medium" | "high" | "critical"

export type WeightUnit = "kg" | "lb"

// Conversion constants
export const KG_TO_LB = 2.20462
export const LB_TO_KG = 0.453592

export interface User {
  id: string
  name: string
  role: UserRole
  parish: Parish
  phone?: string
  email?: string
}

export interface Produce {
  id: string
  farmerId: string
  farmerName: string
  cropType: string
  quantity: number
  unit: "kg" | "lb"
  harvestDate: string
  parish: Parish
  status: ProduceStatus
  pricePerKg?: number
  matchedBuyerId?: string
  matchedDemandId?: string
  createdAt: string
}

export interface Demand {
  id: string
  buyerId: string
  buyerName: string
  buyerType: "supermarket" | "hotel" | "vendor" | "restaurant"
  cropType: string
  quantity: number
  unit: "kg" | "lb"
  deadline: string
  parish: Parish
  priceOffer: number
  status: DemandStatus
  matchedProduceIds?: string[]
  createdAt: string
}

export interface Delivery {
  id: string
  driverId: string
  driverName: string
  produceId: string
  demandId?: string
  pickupParish: Parish
  dropoffParish: Parish
  pickupLocation: string
  dropoffLocation: string
  loadSize: number
  status: DeliveryStatus
  estimatedDistance: number
  estimatedTime: number
  assignedAt: string
  pickedUpAt?: string
  deliveredAt?: string
}

export interface Transaction {
  id: string
  type: "match" | "delivery" | "storage" | "processing"
  produceId: string
  farmerId: string
  farmerName: string
  buyerId?: string
  buyerName?: string
  cropType: string
  quantity: number
  fromParish: Parish
  toParish: Parish
  status: string
  timestamp: string
}

export interface ParishData {
  parish: Parish
  surplus: number
  demand: number
  activeDeliveries: number
}

export interface SystemMetrics {
  totalSurplus: number
  totalDemand: number
  activeDeliveries: number
  wastePrevented: number
  matchRate: number
  avgDeliveryTime: number
}

export interface FlowStep {
  step: number
  title: string
  description: string
  status: "pending" | "active" | "completed"
  data?: {
    quantity?: number
    cropType?: string
    fromParish?: Parish
    toParish?: Parish
    matched?: number
    remaining?: number
  }
}

export const PARISHES: Parish[] = [
  "Kingston",
  "St. Andrew",
  "St. Thomas",
  "Portland",
  "St. Mary",
  "St. Ann",
  "Trelawny",
  "St. James",
  "Hanover",
  "Westmoreland",
  "St. Elizabeth",
  "Manchester",
  "Clarendon",
  "St. Catherine",
]

export const CROP_TYPES = [
  "Tomatoes",
  "Scotch Bonnet Peppers",
  "Callaloo",
  "Ackee",
  "Plantains",
  "Yams",
  "Bananas",
  "Mangoes",
  "Pineapples",
  "Coconuts",
  "Breadfruit",
  "Cassava",
]

export const STATUS_COLORS: Record<string, string> = {
  available: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  matched: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  "in-transit": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  delivered: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  storage: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  processing: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  open: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  claimed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  fulfilled: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  expired: "bg-red-500/20 text-red-400 border-red-500/30",
  pending: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  accepted: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  "picked-up": "bg-blue-500/20 text-blue-400 border-blue-500/30",
}
