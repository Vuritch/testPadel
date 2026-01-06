"use client"

import { Building2, CalendarDays, Banknote, Percent, ArrowUpRight, QrCode, Star, MapPin } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockCourts, mockBookings } from "@/lib/mock-data"
import { RevenueChart } from "@/components/dashboard/charts/revenue-chart"
import { RecentBookingsTable } from "@/components/dashboard/tables/recent-bookings-table"
import { CourtPerformanceChart } from "@/components/dashboard/charts/court-performance-chart"
import { StatCard } from "@/components/ui/stat-card"
import { PageHeader } from "@/components/ui/page-header"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { StatusBadge } from "@/components/ui/status-badge"

export function ManagerDashboard() {
  const { language, t } = useLanguage()
  const { user } = useAuth()

  const managerCourts = mockCourts.filter((c) => c.managerId === user?.id || c.managerId === "manager-1")
  const managerBookings = mockBookings.filter((b) => managerCourts.some((c) => c.id === b.courtId))

  const totalRevenue = managerBookings.reduce((sum, b) => (b.status === "completed" ? sum + b.amount : sum), 0)
  const totalBookings = managerBookings.length
  const todayBookings = managerBookings.filter(
    (b) => b.status === "confirmed" && new Date(b.date).toDateString() === new Date().toDateString(),
  ).length

  const monthlyRevenue = [
    { month: "يناير", revenue: 12000 },
    { month: "فبراير", revenue: 15000 },
    { month: "مارس", revenue: 18000 },
    { month: "أبريل", revenue: 22000 },
    { month: "مايو", revenue: 25000 },
    { month: "يونيو", revenue: 28000 },
  ]

  const courtPerformance = managerCourts.map((court) => ({
    name: language === "ar" ? court.name : court.nameEn,
    bookings: court.totalBookings,
    revenue: court.totalBookings * ((court.peakPrice + court.offPeakPrice) / 2),
  }))

  const kpiCards = [
    {
      title: t("dashboard.myRevenue"),
      value: `${totalRevenue.toLocaleString()} ${t("payments.egp")}`,
      change: 8.5,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <Banknote className="h-6 w-6" />,
      variant: "primary" as const,
    },
    {
      title: t("dashboard.totalBookings"),
      value: totalBookings.toString(),
      change: 12.3,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <CalendarDays className="h-6 w-6" />,
      variant: "success" as const,
    },
    {
      title: t("dashboard.myCourts"),
      value: managerCourts.length.toString(),
      change: 1,
      changeLabel: language === "ar" ? "ملعب جديد" : "new court",
      icon: <Building2 className="h-6 w-6" />,
      variant: "info" as const,
    },
    {
      title: t("dashboard.occupancyRate"),
      value: "72%",
      change: -3.2,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <Percent className="h-6 w-6" />,
      variant: "warning" as const,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title={`${t("dashboard.welcome")}، ${user?.name || (language === "ar" ? "محمد" : "Mohamed")}`}
        description={language === "ar" ? "نظرة عامة على ملاعبك وحجوزاتك" : "Overview of your courts and bookings"}
        actions={
          <Button asChild className="rounded-xl shadow-glow">
            <Link href="/dashboard/manager/check-in">
              <QrCode className="me-2 h-4 w-4" />
              {t("dashboard.checkIn")}
            </Link>
          </Button>
        }
      />

      {/* Today's Alert */}
      {todayBookings > 0 && (
        <AnimatedContainer animation="slide-down">
          <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <CalendarDays className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {language === "ar"
                      ? `لديك ${todayBookings} حجوزات اليوم`
                      : `You have ${todayBookings} bookings today`}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {language === "ar" ? "تأكد من تسجيل حضور اللاعبين" : "Make sure to check-in players"}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/manager/bookings">{language === "ar" ? "عرض الحجوزات" : "View Bookings"}</Link>
              </Button>
            </CardContent>
          </Card>
        </AnimatedContainer>
      )}

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi, index) => (
          <AnimatedContainer key={index} animation="slide-up" delay={index * 50}>
            <StatCard
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
              changeLabel={kpi.changeLabel}
              icon={kpi.icon}
              variant={kpi.variant}
            />
          </AnimatedContainer>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedContainer animation="slide-up" delay={100}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t("dashboard.myRevenue")}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "إيراداتك الشهرية من جميع الملاعب" : "Your monthly revenue from all courts"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/manager/revenue">{language === "ar" ? "التفاصيل" : "Details"}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <RevenueChart data={monthlyRevenue} />
            </CardContent>
          </Card>
        </AnimatedContainer>

        <AnimatedContainer animation="slide-up" delay={150}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{language === "ar" ? "أداء الملاعب" : "Court Performance"}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "مقارنة الحجوزات بين ملاعبك" : "Comparison of bookings between your courts"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/manager/courts">{language === "ar" ? "إدارة" : "Manage"}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <CourtPerformanceChart data={courtPerformance} />
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>

      {/* My Courts Preview */}
      <AnimatedContainer animation="slide-up" delay={200}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>{t("dashboard.myCourts")}</CardTitle>
              <CardDescription>
                {language === "ar" ? "ملاعبك المسجلة على المنصة" : "Your courts registered on the platform"}
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
              <Link href="/dashboard/manager/courts">
                {language === "ar" ? "عرض الكل" : "View All"}
                <ArrowUpRight className="ms-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {managerCourts.map((court, index) => (
                <AnimatedContainer key={court.id} animation="scale-in" delay={index * 50}>
                  <div className="group flex gap-4 rounded-xl border border-border/50 p-4 transition-all duration-300 hover:border-primary/30 hover:shadow-sm">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                      <img
                        src={court.images[0] || "/placeholder.svg"}
                        alt={language === "ar" ? court.name : court.nameEn}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate">
                        {language === "ar" ? court.name : court.nameEn}
                      </h3>
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {language === "ar" ? court.city : court.cityEn}
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                          <span className="font-medium">{court.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-primary font-medium">
                          {court.totalBookings} {language === "ar" ? "حجز" : "bookings"}
                        </span>
                        <StatusBadge variant={court.status === "active" ? "success" : "default"} dot>
                          {court.status === "active"
                            ? language === "ar"
                              ? "نشط"
                              : "Active"
                            : language === "ar"
                              ? "غير نشط"
                              : "Inactive"}
                        </StatusBadge>
                      </div>
                    </div>
                  </div>
                </AnimatedContainer>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Recent Bookings */}
      <AnimatedContainer animation="slide-up" delay={250}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>{t("dashboard.recentBookings")}</CardTitle>
              <CardDescription>
                {language === "ar" ? "آخر الحجوزات على ملاعبك" : "Latest bookings on your courts"}
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
              <Link href="/dashboard/manager/bookings">{language === "ar" ? "عرض الكل" : "View All"}</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <RecentBookingsTable data={managerBookings.slice(0, 5)} />
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
