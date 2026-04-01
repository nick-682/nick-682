// FarmFlow Mock Data - Agricultural Logistics Platform for Jamaica

import type {
  User,
  Produce,
  Demand,
  Delivery,
  Transaction,
  ParishData,
  SystemMetrics,
  FlowStep,
} from "./types"

// Users
export const users: User[] = [
  { id: "f1", name: "Marcus Brown", role: "farmer", parish: "St. Elizabeth", phone: "876-555-0101" },
  { id: "f2", name: "Denise Campbell", role: "farmer", parish: "Manchester", phone: "876-555-0102" },
  { id: "f3", name: "Trevor Williams", role: "farmer", parish: "St. Ann", phone: "876-555-0103" },
  { id: "f4", name: "Sharon Mitchell", role: "farmer", parish: "Clarendon", phone: "876-555-0104" },
  { id: "b1", name: "Kingston Fresh Market", role: "buyer", parish: "Kingston", phone: "876-555-0201" },
  { id: "b2", name: "Sandals Resort", role: "buyer", parish: "St. James", phone: "876-555-0202" },
  { id: "b3", name: "Hi-Lo Supermarket", role: "buyer", parish: "St. Andrew", phone: "876-555-0203" },
  { id: "b4", name: "Pegasus Hotel", role: "buyer", parish: "Kingston", phone: "876-555-0204" },
  { id: "d1", name: "Kevin Thompson", role: "driver", parish: "St. Catherine", phone: "876-555-0301" },
  { id: "d2", name: "Michael Grant", role: "driver", parish: "Kingston", phone: "876-555-0302" },
  { id: "a1", name: "Admin User", role: "admin", parish: "Kingston", phone: "876-555-0401" },
]

// Available Produce - Realistic weights for small/medium farmers
export const produceListings: Produce[] = [
  {
    id: "p1",
    farmerId: "f1",
    farmerName: "Marcus Brown",
    cropType: "Tomatoes",
    quantity: 150,
    unit: "kg",
    harvestDate: "2026-03-23",
    parish: "St. Elizabeth",
    status: "available",
    pricePerKg: 180,
    createdAt: "2026-03-23T08:00:00Z",
  },
  {
    id: "p2",
    farmerId: "f2",
    farmerName: "Denise Campbell",
    cropType: "Scotch Bonnet Peppers",
    quantity: 45,
    unit: "kg",
    harvestDate: "2026-03-22",
    parish: "Manchester",
    status: "matched",
    pricePerKg: 450,
    matchedBuyerId: "b1",
    matchedDemandId: "d1",
    createdAt: "2026-03-22T10:00:00Z",
  },
  {
    id: "p3",
    farmerId: "f3",
    farmerName: "Trevor Williams",
    cropType: "Callaloo",
    quantity: 80,
    unit: "kg",
    harvestDate: "2026-03-24",
    parish: "St. Ann",
    status: "available",
    pricePerKg: 120,
    createdAt: "2026-03-24T06:00:00Z",
  },
  {
    id: "p4",
    farmerId: "f1",
    farmerName: "Marcus Brown",
    cropType: "Yams",
    quantity: 220,
    unit: "kg",
    harvestDate: "2026-03-20",
    parish: "St. Elizabeth",
    status: "in-transit",
    pricePerKg: 220,
    matchedBuyerId: "b2",
    createdAt: "2026-03-20T09:00:00Z",
  },
  {
    id: "p5",
    farmerId: "f4",
    farmerName: "Sharon Mitchell",
    cropType: "Plantains",
    quantity: 175,
    unit: "kg",
    harvestDate: "2026-03-21",
    parish: "Clarendon",
    status: "available",
    pricePerKg: 150,
    createdAt: "2026-03-21T07:00:00Z",
  },
  {
    id: "p6",
    farmerId: "f2",
    farmerName: "Denise Campbell",
    cropType: "Mangoes",
    quantity: 95,
    unit: "kg",
    harvestDate: "2026-03-19",
    parish: "Manchester",
    status: "storage",
    pricePerKg: 200,
    createdAt: "2026-03-19T11:00:00Z",
  },
  {
    id: "p7",
    farmerId: "f3",
    farmerName: "Trevor Williams",
    cropType: "Bananas",
    quantity: 130,
    unit: "kg",
    harvestDate: "2026-03-22",
    parish: "St. Ann",
    status: "matched",
    pricePerKg: 90,
    matchedBuyerId: "b3",
    createdAt: "2026-03-22T08:00:00Z",
  },
  {
    id: "p8",
    farmerId: "f4",
    farmerName: "Sharon Mitchell",
    cropType: "Ackee",
    quantity: 35,
    unit: "kg",
    harvestDate: "2026-03-24",
    parish: "Clarendon",
    status: "available",
    pricePerKg: 550,
    createdAt: "2026-03-24T05:00:00Z",
  },
]

// Buyer Demands - Realistic quantities
export const demandListings: Demand[] = [
  {
    id: "d1",
    buyerId: "b1",
    buyerName: "Kingston Fresh Market",
    buyerType: "supermarket",
    cropType: "Tomatoes",
    quantity: 100,
    unit: "kg",
    deadline: "2026-03-26",
    parish: "Kingston",
    priceOffer: 200,
    status: "open",
    createdAt: "2026-03-23T09:00:00Z",
  },
  {
    id: "d2",
    buyerId: "b2",
    buyerName: "Sandals Resort",
    buyerType: "hotel",
    cropType: "Callaloo",
    quantity: 25,
    unit: "kg",
    deadline: "2026-03-25",
    parish: "St. James",
    priceOffer: 150,
    status: "open",
    createdAt: "2026-03-23T10:00:00Z",
  },
  {
    id: "d3",
    buyerId: "b3",
    buyerName: "Hi-Lo Supermarket",
    buyerType: "supermarket",
    cropType: "Bananas",
    quantity: 75,
    unit: "kg",
    deadline: "2026-03-27",
    parish: "St. Andrew",
    priceOffer: 100,
    status: "claimed",
    matchedProduceIds: ["p7"],
    createdAt: "2026-03-22T14:00:00Z",
  },
  {
    id: "d4",
    buyerId: "b4",
    buyerName: "Pegasus Hotel",
    buyerType: "hotel",
    cropType: "Ackee",
    quantity: 15,
    unit: "kg",
    deadline: "2026-03-28",
    parish: "Kingston",
    priceOffer: 600,
    status: "open",
    createdAt: "2026-03-24T08:00:00Z",
  },
  {
    id: "d5",
    buyerId: "b1",
    buyerName: "Kingston Fresh Market",
    buyerType: "supermarket",
    cropType: "Yams",
    quantity: 120,
    unit: "kg",
    deadline: "2026-03-26",
    parish: "Kingston",
    priceOffer: 250,
    status: "open",
    createdAt: "2026-03-23T11:00:00Z",
  },
  {
    id: "d6",
    buyerId: "b2",
    buyerName: "Sandals Resort",
    buyerType: "hotel",
    cropType: "Plantains",
    quantity: 40,
    unit: "kg",
    deadline: "2026-03-25",
    parish: "St. James",
    priceOffer: 180,
    status: "open",
    createdAt: "2026-03-23T12:00:00Z",
  },
]

// Deliveries
export const deliveries: Delivery[] = [
  {
    id: "del1",
    driverId: "d1",
    driverName: "Kevin Thompson",
    produceId: "p4",
    demandId: "d5",
    pickupParish: "St. Elizabeth",
    dropoffParish: "Kingston",
    pickupLocation: "Brown Farm, Junction Road",
    dropoffLocation: "Kingston Fresh Market, Half Way Tree",
    loadSize: 220,
    status: "picked-up",
    estimatedDistance: 95,
    estimatedTime: 120,
    assignedAt: "2026-03-24T06:00:00Z",
    pickedUpAt: "2026-03-24T08:00:00Z",
  },
  {
    id: "del2",
    driverId: "d2",
    driverName: "Michael Grant",
    produceId: "p2",
    demandId: "d1",
    pickupParish: "Manchester",
    dropoffParish: "Kingston",
    pickupLocation: "Campbell Farms, Mandeville",
    dropoffLocation: "Kingston Fresh Market, Half Way Tree",
    loadSize: 45,
    status: "pending",
    estimatedDistance: 65,
    estimatedTime: 90,
    assignedAt: "2026-03-24T09:00:00Z",
  },
  {
    id: "del3",
    driverId: "d1",
    driverName: "Kevin Thompson",
    produceId: "p7",
    demandId: "d3",
    pickupParish: "St. Ann",
    dropoffParish: "St. Andrew",
    pickupLocation: "Williams Estate, Ocho Rios",
    dropoffLocation: "Hi-Lo Supermarket, Liguanea",
    loadSize: 130,
    status: "accepted",
    estimatedDistance: 55,
    estimatedTime: 75,
    assignedAt: "2026-03-24T07:00:00Z",
  },
]

// Active Transactions
export const transactions: Transaction[] = [
  {
    id: "t1",
    type: "match",
    produceId: "p1",
    farmerId: "f1",
    farmerName: "Marcus Brown",
    buyerId: "b1",
    buyerName: "Kingston Fresh Market",
    cropType: "Tomatoes",
    quantity: 100,
    fromParish: "St. Elizabeth",
    toParish: "Kingston",
    status: "Matched - Awaiting pickup",
    timestamp: "2026-03-24T10:30:00Z",
  },
  {
    id: "t2",
    type: "delivery",
    produceId: "p4",
    farmerId: "f1",
    farmerName: "Marcus Brown",
    buyerId: "b2",
    buyerName: "Sandals Resort",
    cropType: "Yams",
    quantity: 220,
    fromParish: "St. Elizabeth",
    toParish: "St. James",
    status: "In Transit",
    timestamp: "2026-03-24T08:00:00Z",
  },
  {
    id: "t3",
    type: "storage",
    produceId: "p6",
    farmerId: "f2",
    farmerName: "Denise Campbell",
    cropType: "Mangoes",
    quantity: 95,
    fromParish: "Manchester",
    toParish: "Manchester",
    status: "Routed to Cold Storage",
    timestamp: "2026-03-23T15:00:00Z",
  },
  {
    id: "t4",
    type: "match",
    produceId: "p7",
    farmerId: "f3",
    farmerName: "Trevor Williams",
    buyerId: "b3",
    buyerName: "Hi-Lo Supermarket",
    cropType: "Bananas",
    quantity: 75,
    fromParish: "St. Ann",
    toParish: "St. Andrew",
    status: "Driver Assigned",
    timestamp: "2026-03-24T07:00:00Z",
  },
  {
    id: "t5",
    type: "match",
    produceId: "p2",
    farmerId: "f2",
    farmerName: "Denise Campbell",
    buyerId: "b1",
    buyerName: "Kingston Fresh Market",
    cropType: "Scotch Bonnet Peppers",
    quantity: 45,
    fromParish: "Manchester",
    toParish: "Kingston",
    status: "Pending Driver",
    timestamp: "2026-03-24T09:00:00Z",
  },
  {
    id: "t6",
    type: "processing",
    produceId: "p5",
    farmerId: "f4",
    farmerName: "Sharon Mitchell",
    cropType: "Plantains",
    quantity: 50,
    fromParish: "Clarendon",
    toParish: "Clarendon",
    status: "Sent to Processing Plant",
    timestamp: "2026-03-23T16:00:00Z",
  },
]

// Parish Data (in metric tons)
export const parishData: ParishData[] = [
  { parish: "Kingston", surplus: 0.5, demand: 12.5, activeDeliveries: 3 },
  { parish: "St. Andrew", surplus: 1.2, demand: 8.3, activeDeliveries: 2 },
  { parish: "St. Thomas", surplus: 3.5, demand: 1.2, activeDeliveries: 1 },
  { parish: "Portland", surplus: 4.2, demand: 2.1, activeDeliveries: 1 },
  { parish: "St. Mary", surplus: 5.8, demand: 1.8, activeDeliveries: 2 },
  { parish: "St. Ann", surplus: 6.5, demand: 4.5, activeDeliveries: 3 },
  { parish: "Trelawny", surplus: 4.1, demand: 2.8, activeDeliveries: 1 },
  { parish: "St. James", surplus: 2.3, demand: 9.2, activeDeliveries: 4 },
  { parish: "Hanover", surplus: 3.8, demand: 1.5, activeDeliveries: 1 },
  { parish: "Westmoreland", surplus: 5.2, demand: 2.4, activeDeliveries: 2 },
  { parish: "St. Elizabeth", surplus: 9.8, demand: 1.1, activeDeliveries: 3 },
  { parish: "Manchester", surplus: 7.2, demand: 2.3, activeDeliveries: 2 },
  { parish: "Clarendon", surplus: 6.8, demand: 3.1, activeDeliveries: 2 },
  { parish: "St. Catherine", surplus: 4.5, demand: 6.8, activeDeliveries: 3 },
]

// System Metrics
export const systemMetrics: SystemMetrics = {
  totalSurplus: 19.4,
  totalDemand: 8.1,
  activeDeliveries: 8,
  wastePrevented: 42.5,
  matchRate: 78,
  avgDeliveryTime: 95,
}

// Flow Simulation Steps
export const flowSimulationSteps: FlowStep[] = [
  {
    step: 1,
    title: "Farmer Uploads Produce",
    description: "Marcus Brown uploads 150 kg of tomatoes from St. Elizabeth",
    status: "completed",
    data: {
      quantity: 150,
      cropType: "Tomatoes",
      fromParish: "St. Elizabeth",
    },
  },
  {
    step: 2,
    title: "System Matches to Buyers",
    description: "100 kg matched to Kingston Fresh Market based on location and price",
    status: "completed",
    data: {
      matched: 100,
      remaining: 50,
      toParish: "Kingston",
    },
  },
  {
    step: 3,
    title: "Excess Routed to Storage",
    description: "Remaining 50 kg routed to cold storage facility in Manchester",
    status: "completed",
    data: {
      quantity: 50,
      toParish: "Manchester",
    },
  },
  {
    step: 4,
    title: "Driver Assigned",
    description: "Kevin Thompson assigned for pickup and delivery",
    status: "active",
    data: {
      fromParish: "St. Elizabeth",
      toParish: "Kingston",
    },
  },
]

// Helper functions
export function getProduceByFarmer(farmerId: string): Produce[] {
  return produceListings.filter((p) => p.farmerId === farmerId)
}

export function getDemandsByBuyer(buyerId: string): Demand[] {
  return demandListings.filter((d) => d.buyerId === buyerId)
}

export function getDeliveriesByDriver(driverId: string): Delivery[] {
  return deliveries.filter((d) => d.driverId === driverId)
}

export function findMatchingSupply(demand: Demand): Produce[] {
  return produceListings.filter(
    (p) =>
      p.cropType === demand.cropType &&
      p.status === "available" &&
      p.quantity >= demand.quantity * 0.5
  )
}

export function getParishDistance(from: string, to: string): number {
  const distances: Record<string, Record<string, number>> = {
    "St. Elizabeth": { Kingston: 95, "St. Andrew": 90, "St. James": 75, Manchester: 35 },
    Manchester: { Kingston: 65, "St. Andrew": 60, "St. James": 90, "St. Elizabeth": 35 },
    "St. Ann": { Kingston: 55, "St. Andrew": 50, "St. James": 45, "St. Elizabeth": 85 },
    Clarendon: { Kingston: 45, "St. Andrew": 40, "St. James": 95, "St. Elizabeth": 55 },
  }
  return distances[from]?.[to] || 50
}
