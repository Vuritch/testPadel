"use client"

import { useState } from "react"
import { Download, TrendingUp, CalendarDays, Banknote, Building2, Users, Calendar, FileText } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockCourts, mockBookings } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { RevenueChart } from "@/components/dashboard/charts/revenue-chart"
import { CourtPerformanceChart } from "@/components/dashboard/charts/court-performance-chart"

export function ManagerReportsPage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const [dateRange, setDateRange] = useState("this_month")

  const managerCourts = mockCourts.filter((c) => c.managerId === user?.id || c.managerId === "manager-1")
  const managerBookings = mockBookings.filter((b) => managerCourts.some((c) => c.id === b.courtId))

  const totalRevenue = managerBookings.reduce((sum, b) => (b.status === "completed" ? sum + b.amount : sum), 0)
  const totalBookings = managerBookings.length
  const cancelledBookings = managerBookings.filter((b) => b.status === "cancelled").length
  const noShowRate =
    Math.round((managerBookings.filter((b) => b.status === "no_show").length / totalBookings) * 100) || 0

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

  const reportStats = [
    {
      title: t("reports.totalRevenue"),
      value: `${totalRevenue.toLocaleString()} ${t("payments.egp")}`,
      change: 12.5,
      icon: <Banknote className="h-6 w-6" />,
      variant: "success" as const,
    },
    {
      title: t("dashboard.totalBookings"),
      value: totalBookings.toString(),
      change: 8.3,
      icon: <CalendarDays className="h-6 w-6" />,
      variant: "primary" as const,
    },
    {
      title: t("reports.cancellations"),
      value: cancelledBookings.toString(),
      change: -15.2,
      icon: <Users className="h-6 w-6" />,
      variant: "warning" as const,
    },
    {
      title: t("reports.noShowRate"),
      value: `${noShowRate}%`,
      change: -0.5,
      icon: <TrendingUp className="h-6 w-6" />,
      variant: "info" as const,
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("reports.title")}
        description={language === "ar" ? "تقارير وتحليلات ملاعبك" : "Reports and analytics for your courts"}
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/manager" }, { label: t("reports.title") }]}
        actions={
          <div className="flex items-center gap-2">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="h-10 w-[160px] rounded-xl">
                <Calendar className="me-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this_week">{t("common.thisWeek")}</SelectItem>
                <SelectItem value="this_month">{t("common.thisMonth")}</SelectItem>
                <SelectItem value="last_month">{language === "ar" ? "الشهر الماضي" : "Last Month"}</SelectItem>
                <SelectItem value="this_year">{language === "ar" ? "هذا العام" : "This Year"}</SelectItem>
              </SelectContent>
            </Select>
            <Button className="rounded-xl">
              <Download className="me-2 h-4 w-4" />
              {t("reports.export")}
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reportStats.map((stat, index) => (
          <AnimatedContainer key={index} animation="slide-up" delay={index * 50}>
            <StatCard
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
              variant={stat.variant}
            />
          </AnimatedContainer>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <AnimatedContainer animation="slide-up" delay={200}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader>
              <CardTitle>{t("dashboard.revenue")}</CardTitle>
              <CardDescription>
                {language === "ar" ? "تحليل الإيرادات الشهرية" : "Monthly revenue analysis"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueChart data={monthlyRevenue} />
            </CardContent>
          </Card>
        </AnimatedContainer>

        <AnimatedContainer animation="slide-up" delay={250}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader>
              <CardTitle>{language === "ar" ? "أداء الملاعب" : "Court Performance"}</CardTitle>
              <CardDescription>
                {language === "ar" ? "مقارنة أداء ملاعبك" : "Performance comparison of your courts"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CourtPerformanceChart data={courtPerformance} />
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>

      {/* Quick Reports */}
      <AnimatedContainer animation="slide-up" delay={300}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader>
            <CardTitle>{language === "ar" ? "التقارير السريعة" : "Quick Reports"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "قم بتحميل التقارير الجاهزة" : "Download ready-made reports"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Banknote,
                  label: language === "ar" ? "تقرير الإيرادات" : "Revenue Report",
                  desc: language === "ar" ? "إيرادات الشهر الحالي" : "Current month revenue",
                },
                {
                  icon: CalendarDays,
                  label: language === "ar" ? "تقرير الحجوزات" : "Bookings Report",
                  desc: language === "ar" ? "جميع الحجوزات" : "All bookings",
                },
                {
                  icon: Building2,
                  label: language === "ar" ? "تقرير الملاعب" : "Courts Report",
                  desc: language === "ar" ? "أداء الملاعب" : "Court performance",
                },
                {
                  icon: FileText,
                  label: language === "ar" ? "التقرير الشامل" : "Full Report",
                  desc: language === "ar" ? "جميع البيانات" : "All data combined",
                },
              ].map((report, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto flex-col items-start gap-2 rounded-xl p-5 hover:bg-accent bg-transparent text-start"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <report.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{report.label}</p>
                    <p className="text-xs text-muted-foreground">{report.desc}</p>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
