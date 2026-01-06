"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Building2,
  CalendarDays,
  Users,
  CreditCard,
  FileText,
  Settings,
  LogOut,
  Moon,
  Sun,
  Globe,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown,
  Shield,
  QrCode,
  ClipboardList,
  HelpCircle,
  User,
  ChevronLeft,
  ChevronRight,
  Command,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { SessionExpiredDialog } from "@/components/dashboard/session-expired-dialog"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Badge } from "@/components/ui/badge"

interface NavItem {
  href: string
  icon: React.ElementType
  labelKey: string
  roles: string[]
  badge?: string
}

const navItems: NavItem[] = [
  { href: "/dashboard/admin", icon: LayoutDashboard, labelKey: "dashboard.title", roles: ["admin"] },
  { href: "/dashboard/manager", icon: LayoutDashboard, labelKey: "dashboard.title", roles: ["manager"] },
  { href: "/dashboard/player", icon: LayoutDashboard, labelKey: "dashboard.title", roles: ["player"] },
  { href: "/dashboard/admin/users", icon: Users, labelKey: "dashboard.userManagement", roles: ["admin"] },
  { href: "/dashboard/admin/courts", icon: Building2, labelKey: "courts.title", roles: ["admin"] },
  { href: "/dashboard/admin/bookings", icon: CalendarDays, labelKey: "bookings.title", roles: ["admin"] },
  { href: "/dashboard/admin/payments", icon: CreditCard, labelKey: "payments.title", roles: ["admin"] },
  { href: "/dashboard/admin/reports", icon: FileText, labelKey: "dashboard.reports", roles: ["admin"] },
  { href: "/dashboard/admin/audit-logs", icon: ClipboardList, labelKey: "dashboard.auditLogs", roles: ["admin"] },
  { href: "/dashboard/manager/courts", icon: Building2, labelKey: "dashboard.myCourts", roles: ["manager"] },
  {
    href: "/dashboard/manager/bookings",
    icon: CalendarDays,
    labelKey: "bookings.title",
    roles: ["manager"],
    badge: "3",
  },
  { href: "/dashboard/manager/check-in", icon: QrCode, labelKey: "dashboard.checkIn", roles: ["manager"] },
  { href: "/dashboard/manager/revenue", icon: CreditCard, labelKey: "dashboard.myRevenue", roles: ["manager"] },
  { href: "/dashboard/manager/reports", icon: FileText, labelKey: "dashboard.reports", roles: ["manager"] },
  {
    href: "/dashboard/player/bookings",
    icon: CalendarDays,
    labelKey: "dashboard.myBookings",
    roles: ["player"],
    badge: "2",
  },
  { href: "/dashboard/player/browse", icon: Building2, labelKey: "courts.title", roles: ["player"] },
  { href: "/dashboard/player/favorites", icon: Sparkles, labelKey: "dashboard.favorites", roles: ["player"] },
  { href: "/dashboard/player/payments", icon: CreditCard, labelKey: "dashboard.paymentHistory", roles: ["player"] },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, t, direction } = useLanguage()
  const { theme, setTheme } = useTheme()
  const { user, logout, isAuthenticated, isLoading, sessionExpired, setSessionExpired } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [notifications] = useState(3)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login")
    }
  }, [isAuthenticated, isLoading, router])

  const filteredNavItems = navItems.filter((item) => user && item.roles.includes(user.role))

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground animate-pulse">
            {language === "ar" ? "جاري التحميل..." : "Loading..."}
          </p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)

  const CollapseIcon =
    direction === "rtl"
      ? sidebarCollapsed
        ? ChevronLeft
        : ChevronRight
      : sidebarCollapsed
        ? ChevronRight
        : ChevronLeft

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex h-screen overflow-hidden bg-background">
        <SessionExpiredDialog open={sessionExpired} onOpenChange={setSessionExpired} />

        {/* Sidebar - Desktop */}
        <aside
          className={cn(
            "hidden shrink-0 border-e border-border bg-sidebar transition-all duration-300 lg:block",
            sidebarCollapsed ? "w-[72px]" : "w-64",
          )}
        >
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary shadow-sm">
                  <span className="text-base font-bold text-primary-foreground">م</span>
                </div>
                {!sidebarCollapsed && (
                  <span className="text-lg font-bold text-sidebar-foreground">
                    {language === "ar" ? "ملعبي" : "Mal3aby"}
                  </span>
                )}
              </Link>
            </div>

            {/* Role Badge */}
            {!sidebarCollapsed && (
              <div className="border-b border-sidebar-border px-4 py-3">
                <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 px-3 py-2.5">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-sidebar-foreground">{t(`role.${user.role}`)}</span>
                </div>
              </div>
            )}

            {/* Navigation */}
            <nav className="flex-1 space-y-1 overflow-y-auto p-3">
              {filteredNavItems.map((item) => {
                const isActive = pathname === item.href
                const NavLink = (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                      sidebarCollapsed && "justify-center px-2",
                    )}
                  >
                    <item.icon className={cn("h-5 w-5 shrink-0", isActive && "text-primary-foreground")} />
                    {!sidebarCollapsed && (
                      <>
                        <span className="flex-1">{t(item.labelKey)}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className={cn(
                              "h-5 min-w-[20px] justify-center text-xs",
                              isActive
                                ? "bg-primary-foreground/20 text-primary-foreground"
                                : "bg-primary/10 text-primary",
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                  </Link>
                )

                if (sidebarCollapsed) {
                  return (
                    <Tooltip key={item.href}>
                      <TooltipTrigger asChild>{NavLink}</TooltipTrigger>
                      <TooltipContent side={direction === "rtl" ? "left" : "right"} className="flex items-center gap-2">
                        {t(item.labelKey)}
                        {item.badge && (
                          <Badge variant="secondary" className="h-5">
                            {item.badge}
                          </Badge>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  )
                }

                return NavLink
              })}
            </nav>

            {/* Footer */}
            <div className="border-t border-sidebar-border p-3 space-y-1">
              {sidebarCollapsed ? (
                <>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href="/dashboard/settings"
                        className="flex items-center justify-center rounded-xl p-2.5 text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                      >
                        <Settings className="h-5 w-5" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side={direction === "rtl" ? "left" : "right"}>{t("nav.settings")}</TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Link
                        href="/dashboard/help"
                        className="flex items-center justify-center rounded-xl p-2.5 text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                      >
                        <HelpCircle className="h-5 w-5" />
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side={direction === "rtl" ? "left" : "right"}>
                      {language === "ar" ? "المساعدة" : "Help"}
                    </TooltipContent>
                  </Tooltip>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={logout}
                        className="flex w-full items-center justify-center rounded-xl p-2.5 text-destructive transition-colors hover:bg-destructive/10"
                      >
                        <LogOut className="h-5 w-5" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side={direction === "rtl" ? "left" : "right"}>{t("nav.logout")}</TooltipContent>
                  </Tooltip>
                </>
              ) : (
                <>
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                  >
                    <Settings className="h-5 w-5" />
                    {t("nav.settings")}
                  </Link>
                  <Link
                    href="/dashboard/help"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
                  >
                    <HelpCircle className="h-5 w-5" />
                    {language === "ar" ? "المساعدة" : "Help"}
                  </Link>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                  >
                    <LogOut className="h-5 w-5" />
                    {t("nav.logout")}
                  </button>
                </>
              )}
            </div>

            {/* Collapse Toggle */}
            <div className="border-t border-sidebar-border p-3">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-center rounded-xl"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                <CollapseIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <aside className="fixed inset-y-0 start-0 w-72 border-e border-border bg-sidebar animate-slide-down">
              <div className="flex h-full flex-col">
                <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
                  <Link href="/" className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
                      <span className="text-base font-bold text-primary-foreground">م</span>
                    </div>
                    <span className="text-lg font-bold text-sidebar-foreground">
                      {language === "ar" ? "ملعبي" : "Mal3aby"}
                    </span>
                  </Link>
                  <Button variant="ghost" size="icon" className="rounded-lg" onClick={() => setSidebarOpen(false)}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>

                <div className="border-b border-sidebar-border px-4 py-3">
                  <div className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 px-3 py-2.5">
                    <Shield className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-sidebar-foreground">{t(`role.${user.role}`)}</span>
                  </div>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto p-3">
                  {filteredNavItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-sidebar-foreground hover:bg-sidebar-accent",
                        )}
                      >
                        <item.icon className="h-5 w-5" />
                        <span className="flex-1">{t(item.labelKey)}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className={cn(
                              "h-5 min-w-[20px] justify-center",
                              isActive
                                ? "bg-primary-foreground/20 text-primary-foreground"
                                : "bg-primary/10 text-primary",
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    )
                  })}
                </nav>

                <div className="border-t border-sidebar-border p-3 space-y-1">
                  <Link
                    href="/dashboard/settings"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
                  >
                    <Settings className="h-5 w-5" />
                    {t("nav.settings")}
                  </Link>
                  <Link
                    href="/dashboard/help"
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
                  >
                    <HelpCircle className="h-5 w-5" />
                    {language === "ar" ? "المساعدة" : "Help"}
                  </Link>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10"
                  >
                    <LogOut className="h-5 w-5" />
                    {t("nav.logout")}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Top Navbar */}
          <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-card/50 backdrop-blur-xl px-4 lg:px-6">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="rounded-lg lg:hidden" onClick={() => setSidebarOpen(true)}>
                <Menu className="h-5 w-5" />
              </Button>

              {/* Search */}
              <div className="relative hidden md:block">
                <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder={t("common.search")}
                  className="h-10 w-72 rounded-xl border-transparent bg-muted/50 ps-10 focus:border-primary focus:bg-background"
                />
                <kbd className="absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none hidden h-6 select-none items-center gap-1 rounded-md border bg-background px-1.5 font-mono text-xs text-muted-foreground sm:flex">
                  <Command className="h-3 w-3" />K
                </kbd>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-lg"
                onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
              >
                <Globe className="h-4 w-4" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="rounded-lg"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
              </Button>

              <Button variant="ghost" size="icon" className="relative rounded-lg" asChild>
                <Link href="/dashboard/notifications">
                  <Bell className="h-4 w-4" />
                  {notifications > 0 && (
                    <span className="absolute -end-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {notifications}
                    </span>
                  )}
                </Link>
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 rounded-xl px-2 hover:bg-accent">
                    <Avatar className="h-8 w-8 border-2 border-primary/20">
                      <AvatarImage src={user.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">{initials}</AvatarFallback>
                    </Avatar>
                    <div className="hidden text-start md:block">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{t(`role.${user.role}`)}</p>
                    </div>
                    <ChevronDown className="h-4 w-4 text-muted-foreground hidden md:block" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="rounded-lg">
                    <Link href="/dashboard/profile">
                      <User className="me-2 h-4 w-4" />
                      {t("nav.profile")}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="rounded-lg">
                    <Link href="/dashboard/settings">
                      <Settings className="me-2 h-4 w-4" />
                      {t("nav.settings")}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="rounded-lg">
                    <Link href="/dashboard/notifications">
                      <Bell className="me-2 h-4 w-4" />
                      {language === "ar" ? "الإشعارات" : "Notifications"}
                      {notifications > 0 && (
                        <Badge className="ms-auto h-5" variant="secondary">
                          {notifications}
                        </Badge>
                      )}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="rounded-lg text-destructive focus:text-destructive">
                    <LogOut className="me-2 h-4 w-4" />
                    {t("nav.logout")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="container mx-auto p-4 md:p-6 lg:p-8">{children}</div>
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}
