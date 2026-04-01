"use client"

import { useState, createContext, useContext } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Tractor,
  ShoppingCart,
  Truck,
  BarChart3,
  PlayCircle,
  Settings,
  LogOut,
  Leaf,
  User,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { UserRole } from "@/lib/types"

// Sidebar context for sharing collapsed state
const SidebarContext = createContext<{
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
}>({
  collapsed: false,
  setCollapsed: () => {},
})

export const useSidebar = () => useContext(SidebarContext)

const roleNavigation: Record<UserRole, { name: string; href: string; icon: React.ElementType }[]> = {
  farmer: [
    { name: "My Produce", href: "/", icon: Tractor },
  ],
  buyer: [
    { name: "Find Supply", href: "/buyer", icon: ShoppingCart },
  ],
  driver: [
    { name: "My Deliveries", href: "/driver", icon: Truck },
  ],
  admin: [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Parish Heatmap", href: "/admin/heatmap", icon: BarChart3 },
    { name: "Flow Simulation", href: "/admin/simulation", icon: PlayCircle },
  ],
}

export function AppSidebar() {
  const pathname = usePathname()
  const { user, switchUserRole } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  if (!user) return null

  const navigation = roleNavigation[user.role] || []

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex h-screen shrink-0 flex-col border-r border-border bg-sidebar transition-all duration-300",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Logo & Collapse Toggle */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-3">
          <div className={cn("flex items-center gap-2", collapsed && "justify-center w-full")}>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Leaf className="h-5 w-5 text-primary-foreground" />
            </div>
            {!collapsed && (
              <span className="text-lg font-semibold text-sidebar-foreground">
                FarmFlow
              </span>
            )}
          </div>
          {!collapsed && (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              onClick={() => setCollapsed(true)}
            >
              <PanelLeftClose className="h-4 w-4" />
              <span className="sr-only">Collapse sidebar</span>
            </Button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {collapsed && (
          <div className="flex justify-center border-b border-sidebar-border py-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              onClick={() => setCollapsed(false)}
            >
              <PanelLeft className="h-4 w-4" />
              <span className="sr-only">Expand sidebar</span>
            </Button>
          </div>
        )}

        {/* Role Switcher (Demo) */}
        {!collapsed && (
          <div className="border-b border-sidebar-border px-4 py-3">
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
              View as
            </label>
            <Select value={user.role} onValueChange={(value) => switchUserRole(value as UserRole)}>
              <SelectTrigger className="h-9 bg-sidebar-accent/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="farmer">
                  <div className="flex items-center gap-2">
                    <Tractor className="h-4 w-4" />
                    Farmer
                  </div>
                </SelectItem>
                <SelectItem value="buyer">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="h-4 w-4" />
                    Buyer
                  </div>
                </SelectItem>
                <SelectItem value="driver">
                  <div className="flex items-center gap-2">
                    <Truck className="h-4 w-4" />
                    Driver
                  </div>
                </SelectItem>
                <SelectItem value="admin">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4" />
                    Admin
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Collapsed Role Switcher */}
        {collapsed && (
          <div className="border-b border-sidebar-border py-3">
            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="mx-auto flex h-10 w-10 text-sidebar-foreground hover:bg-sidebar-accent"
                    >
                      {user.role === "farmer" && <Tractor className="h-5 w-5" />}
                      {user.role === "buyer" && <ShoppingCart className="h-5 w-5" />}
                      {user.role === "driver" && <Truck className="h-5 w-5" />}
                      {user.role === "admin" && <BarChart3 className="h-5 w-5" />}
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent side="right">Switch Role</TooltipContent>
              </Tooltip>
              <DropdownMenuContent side="right" align="start">
                <DropdownMenuItem onClick={() => switchUserRole("farmer")}>
                  <Tractor className="mr-2 h-4 w-4" />
                  Farmer
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchUserRole("buyer")}>
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Buyer
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchUserRole("driver")}>
                  <Truck className="mr-2 h-4 w-4" />
                  Driver
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchUserRole("admin")}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Admin
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navigation.map((item) =>
            collapsed ? (
              <Tooltip key={item.name}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg transition-colors mx-auto",
                      pathname === item.href
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">{item.name}</TooltipContent>
              </Tooltip>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          )}
        </nav>

        {/* User Menu */}
        <div className="border-t border-sidebar-border p-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              {collapsed ? (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="mx-auto flex h-10 w-10 text-sidebar-foreground hover:bg-sidebar-accent"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-primary/20 text-primary text-xs">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">{user.name}</TooltipContent>
                </Tooltip>
              ) : (
                <Button
                  variant="ghost"
                  className="h-auto w-full justify-start gap-3 px-3 py-2 text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs capitalize text-sidebar-foreground/60">
                      {user.role} - {user.parish}
                    </span>
                  </div>
                </Button>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent align={collapsed ? "center" : "start"} side={collapsed ? "right" : "top"} className="w-56">
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </TooltipProvider>
  )
}
