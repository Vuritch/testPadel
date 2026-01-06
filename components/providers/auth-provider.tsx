"use client"

import type * as React from "react"
import { createContext, useContext, useState, useCallback, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

export type UserRole = "admin" | "manager" | "player"

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  avatar?: string
  createdAt: Date
  managerAccount?: {
    businessName: string
    license: string
    licenseVerified: boolean
  }
  subscription?: {
    plan: "starter" | "pro" | "enterprise"
    status: "active" | "cancelled" | "expired"
    courtsLimit: number
  }
  isSubscriptionActive?: boolean
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  registerManager: (data: ManagerRegisterData) => Promise<void>
  logout: () => void
  updateUser: (data: Partial<User>) => void
  sessionExpired: boolean
  setSessionExpired: (expired: boolean) => void
}

interface RegisterData {
  name: string
  email: string
  phone?: string
  password: string
}

interface ManagerRegisterData {
  name: string
  email: string
  phone?: string
  password: string
  businessName: string
  businessNameEn: string
  description: string
  descriptionEn: string
  license: string
  subscriptionPlan: "starter" | "pro" | "enterprise"
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockUsers: User[] = [
  {
    id: "admin-1",
    name: "أحمد محمود",
    email: "admin@mal3aby.com",
    phone: "+201234567890",
    role: "admin",
    createdAt: new Date("2024-01-01"),
  },
  {
    id: "manager-1",
    name: "محمد علي",
    email: "manager@mal3aby.com",
    phone: "+201234567891",
    role: "manager",
    createdAt: new Date("2024-02-01"),
    managerAccount: {
      businessName: "أكاديمية الإمارات الرياضية",
      license: "LICENSE-001-EG",
      licenseVerified: true,
    },
    subscription: {
      plan: "pro",
      status: "active",
      courtsLimit: 10,
    },
    isSubscriptionActive: true,
  },
  {
    id: "manager-2",
    name: "خالد حسن",
    email: "manager2@mal3aby.com",
    phone: "+201234567892",
    role: "manager",
    createdAt: new Date("2024-02-15"),
    managerAccount: {
      businessName: "ملاعب القاهرة المتميزة",
      license: "LICENSE-002-EG",
      licenseVerified: true,
    },
    subscription: {
      plan: "starter",
      status: "active",
      courtsLimit: 3,
    },
    isSubscriptionActive: true,
  },
  {
    id: "player-1",
    name: "يوسف أحمد",
    email: "player@mal3aby.com",
    phone: "+201234567893",
    role: "player",
    createdAt: new Date("2024-03-01"),
  },
  {
    id: "player-2",
    name: "عمر سعيد",
    email: "player2@mal3aby.com",
    phone: "+201234567894",
    role: "player",
    createdAt: new Date("2024-03-15"),
  },
  {
    id: "player-3",
    name: "كريم محمود",
    email: "player3@mal3aby.com",
    phone: "+201234567895",
    role: "player",
    createdAt: new Date("2024-04-01"),
  },
]

function setAuthCookie(user: User) {
  const expires = new Date()
  expires.setTime(expires.getTime() + 7 * 24 * 60 * 60 * 1000)
  const cookieValue = `${encodeURIComponent("mal3aby_user")}=${encodeURIComponent(JSON.stringify(user))}; expires=${expires.toUTCString()}; path=/; SameSite=Strict`
  document.cookie = cookieValue
}

function clearAuthCookie() {
  document.cookie = "mal3aby_user=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Strict;"
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [sessionExpired, setSessionExpired] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const storedUser = localStorage.getItem("mal3aby_user")
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser({ ...parsed, createdAt: new Date(parsed.createdAt) })
      } catch {
        localStorage.removeItem("mal3aby_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = useCallback(
    async (email: string, _password: string) => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const foundUser = mockUsers.find((u) => u.email === email)
      if (foundUser) {
        setUser(foundUser)
        localStorage.setItem("mal3aby_user", JSON.stringify(foundUser))
        setAuthCookie(foundUser)
        setSessionExpired(false)

        const dashboardPath =
          foundUser.role === "admin"
            ? "/dashboard/admin"
            : foundUser.role === "manager"
              ? "/dashboard/manager"
              : "/dashboard/player"

        router.push(dashboardPath)
      } else {
        throw new Error("Invalid credentials")
      }
      setIsLoading(false)
    },
    [router],
  )

  const register = useCallback(
    async (data: RegisterData) => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newUser: User = {
        id: `player-${Date.now()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        role: "player",
        createdAt: new Date(),
      }

      setUser(newUser)
      localStorage.setItem("mal3aby_user", JSON.stringify(newUser))
      setAuthCookie(newUser)
      router.push("/dashboard/player")
      setIsLoading(false)
    },
    [router],
  )

  const registerManager = useCallback(
    async (data: ManagerRegisterData) => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const planLimits: Record<string, number> = {
        starter: 3,
        pro: 10,
        enterprise: 50,
      }

      const newManager: User = {
        id: `manager-${Date.now()}`,
        name: data.name,
        email: data.email,
        phone: data.phone,
        role: "manager",
        createdAt: new Date(),
        managerAccount: {
          businessName: data.businessName,
          license: data.license,
          licenseVerified: false,
        },
        subscription: {
          plan: data.subscriptionPlan,
          status: "active",
          courtsLimit: planLimits[data.subscriptionPlan],
        },
        isSubscriptionActive: true,
      }

      setUser(newManager)
      localStorage.setItem("mal3aby_user", JSON.stringify(newManager))
      setAuthCookie(newManager)
      router.push("/dashboard/manager/setup")
      setIsLoading(false)
    },
    [router],
  )

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem("mal3aby_user")
    clearAuthCookie()
    router.push("/")
  }, [router])

  const updateUser = useCallback((data: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null
      const updated = { ...prev, ...data }
      localStorage.setItem("mal3aby_user", JSON.stringify(updated))
      return updated
    })
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        registerManager,
        logout,
        updateUser,
        sessionExpired,
        setSessionExpired,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
