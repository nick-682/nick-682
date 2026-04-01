"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { User, UserRole } from "./types"
import { users } from "./data"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isFarmer: () => boolean
  isBuyer: () => boolean
  isDriver: () => boolean
  isAdmin: () => boolean
  switchUserRole: (role: UserRole) => void
  getUserByRole: (role: UserRole) => User | undefined
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  // Default to farmer view
  const [user, setUser] = useState<User | null>(users.find(u => u.role === "farmer") || null)

  const isFarmer = () => user?.role === "farmer"
  const isBuyer = () => user?.role === "buyer"
  const isDriver = () => user?.role === "driver"
  const isAdmin = () => user?.role === "admin"

  const getUserByRole = (role: UserRole) => users.find(u => u.role === role)

  const switchUserRole = (role: UserRole) => {
    const newUser = getUserByRole(role)
    if (newUser) {
      setUser(newUser)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isFarmer,
        isBuyer,
        isDriver,
        isAdmin,
        switchUserRole,
        getUserByRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
