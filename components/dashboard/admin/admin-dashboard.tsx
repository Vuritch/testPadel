"use client"

import { Users, Building2, CalendarDays, Banknote, Percent, ArrowUpRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useLanguage } from "@/components/providers/language-provider"
import { analyticsData, mockBookings, mockCourts } from "@/lib/mock-data"
import { RevenueChart } from "@/components/dashboard/charts/revenue-chart"
import { BookingsChart } from "@/components/dashboard/charts/bookings-chart"
import { UserGrowthChart } from "@/components/dashboard/charts/user-growth-chart"
import { TopCourtsTable } from "@/components/dashboard/tables/top-courts-table"
import { RecentBookingsTable } from "@/components/dashboard/tables/recent-bookings-table"
import { StatCard } from "@/components/ui/stat-card"
import { PageHeader } from "@/components/ui/page-header"
import { AnimatedContainer } from "@/components/ui/animated-container"

export function AdminDashboard() {
  const { language, t } = useLanguage()

  const kpiCards = [
    {
      title: t("dashboard.totalRevenue"),
      value: `${analyticsData.totalRevenue.toLocaleString()} ${t("payments.egp")}`,
      change: 12.5,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <Banknote className="h-6 w-6" />,
      variant: "primary" as const,
    },
    {
      title: t("dashboard.totalBookings"),
      value: analyticsData.totalBookings.toLocaleString(),
      change: 8.2,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <CalendarDays className="h-6 w-6" />,
      variant: "success" as const,
    },
    {
      title: t("dashboard.totalUsers"),
      value: analyticsData.totalUsers.toLocaleString(),
      change: 15.3,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <Users className="h-6 w-6" />,
      variant: "info" as const,
    },
    {
      title: t("dashboard.totalCourts"),
      value: mockCourts.length.toString(),
      change: 2,
      changeLabel: language === "ar" ? "ملاعب جديدة" : "new courts",
      icon: <Building2 className="h-6 w-6" />,
      variant: "warning" as const,
    },
    {
      title: t("dashboard.occupancyRate"),
      value: `${analyticsData.occupancyRate}%`,
      change: -2.1,
      changeLabel: language === "ar" ? "من الشهر الماضي" : "from last month",
      icon: <Percent className="h-6 w-6" />,
      variant: "default" as const,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title={`${t("dashboard.welcome")}، ${language === "ar" ? "أحمد" : "Ahmed"}`}
        description={language === "ar" ? "نظرة عامة على أداء المنصة" : "Overview of platform performance"}
        actions={
          <Button asChild className="rounded-xl">
            <Link href="/dashboard/admin/reports">
              {language === "ar" ? "عرض التقارير" : "View Reports"}
              <ArrowUpRight className="ms-2 h-4 w-4" />
            </Link>
          </Button>
        }
      />

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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
                <CardTitle>{t("dashboard.revenue")}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "الإيرادات الشهرية للمنصة" : "Monthly platform revenue"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/admin/reports">{language === "ar" ? "التفاصيل" : "Details"}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <RevenueChart data={analyticsData.monthlyRevenue} />
            </CardContent>
          </Card>
        </AnimatedContainer>

        <AnimatedContainer animation="slide-up" delay={150}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{language === "ar" ? "نمو المستخدمين" : "User Growth"}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "تطور عدد المستخدمين المسجلين" : "Registered users growth over time"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/admin/users">{language === "ar" ? "إدارة" : "Manage"}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <UserGrowthChart data={analyticsData.userGrowth} />
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>

      {/* Bookings Status */}
      <AnimatedContainer animation="slide-up" delay={200}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>{language === "ar" ? "حالة الحجوزات" : "Bookings Status"}</CardTitle>
              <CardDescription>
                {language === "ar" ? "توزيع الحجوزات حسب الحالة" : "Distribution of bookings by status"}
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
              <Link href="/dashboard/admin/bookings">{language === "ar" ? "عرض الكل" : "View All"}</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <BookingsChart data={analyticsData.bookingsByStatus} />
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Tables Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedContainer animation="slide-up" delay={250}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t("dashboard.topCourts")}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "أفضل الملاعب من حيث الحجوزات والإيرادات" : "Top courts by bookings and revenue"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/admin/courts">{language === "ar" ? "عرض الكل" : "View All"}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <TopCourtsTable data={analyticsData.topCourts} />
            </CardContent>
          </Card>
        </AnimatedContainer>

        <AnimatedContainer animation="slide-up" delay={300}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t("dashboard.recentBookings")}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "آخر الحجوزات على المنصة" : "Latest bookings on the platform"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/admin/bookings">{language === "ar" ? "عرض الكل" : "View All"}</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <RecentBookingsTable data={mockBookings.slice(0, 5)} />
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>
    </div>
  )
}
