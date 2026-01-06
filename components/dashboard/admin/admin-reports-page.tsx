"use client"

import { useState } from "react"
import { Download, TrendingUp, Users, CalendarDays, Banknote, Building2, Calendar } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/providers/language-provider"
import { analyticsData } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { RevenueChart } from "@/components/dashboard/charts/revenue-chart"
import { UserGrowthChart } from "@/components/dashboard/charts/user-growth-chart"
import { BookingsChart } from "@/components/dashboard/charts/bookings-chart"

export function AdminReportsPage() {
  const { language, t } = useLanguage()
  const [dateRange, setDateRange] = useState("this_month")

  const reportStats = [
    {
      title: t("reports.totalRevenue"),
      value: `${analyticsData.totalRevenue.toLocaleString()} ${t("payments.egp")}`,
      change: 12.5,
      icon: <Banknote className="h-6 w-6" />,
      variant: "success" as const,
    },
    {
      title: t("reports.netProfit"),
      value: `${Math.round(analyticsData.totalRevenue * 0.3).toLocaleString()} ${t("payments.egp")}`,
      change: 8.3,
      icon: <TrendingUp className="h-6 w-6" />,
      variant: "primary" as const,
    },
    {
      title: t("reports.cancellations"),
      value: "250",
      change: -15.2,
      icon: <CalendarDays className="h-6 w-6" />,
      variant: "warning" as const,
    },
    {
      title: t("reports.noShowRate"),
      value: "2.8%",
      change: -0.5,
      icon: <Users className="h-6 w-6" />,
      variant: "info" as const,
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("reports.title")}
        description={
          language === "ar" ? "تقارير وتحليلات شاملة للمنصة" : "Comprehensive platform reports and analytics"
        }
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/admin" }, { label: t("reports.title") }]}
        actions={
          <div className="flex items-center gap-2">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="h-10 w-[180px] rounded-xl">
                <Calendar className="me-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">{t("common.today")}</SelectItem>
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
              <RevenueChart data={analyticsData.monthlyRevenue} />
            </CardContent>
          </Card>
        </AnimatedContainer>

        <AnimatedContainer animation="slide-up" delay={250}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader>
              <CardTitle>{language === "ar" ? "نمو المستخدمين" : "User Growth"}</CardTitle>
              <CardDescription>{language === "ar" ? "تطور قاعدة المستخدمين" : "User base evolution"}</CardDescription>
            </CardHeader>
            <CardContent>
              <UserGrowthChart data={analyticsData.userGrowth} />
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>

      <AnimatedContainer animation="slide-up" delay={300}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader>
            <CardTitle>{language === "ar" ? "توزيع الحجوزات" : "Bookings Distribution"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "توزيع الحجوزات حسب الحالة" : "Bookings distribution by status"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BookingsChart data={analyticsData.bookingsByStatus} />
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Quick Reports */}
      <AnimatedContainer animation="slide-up" delay={350}>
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
                { icon: Banknote, label: language === "ar" ? "تقرير الإيرادات" : "Revenue Report" },
                { icon: Users, label: language === "ar" ? "تقرير المستخدمين" : "Users Report" },
                { icon: Building2, label: language === "ar" ? "تقرير الملاعب" : "Courts Report" },
                { icon: CalendarDays, label: language === "ar" ? "تقرير الحجوزات" : "Bookings Report" },
              ].map((report, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto flex-col gap-3 rounded-xl p-6 hover:bg-accent bg-transparent"
                >
                  <report.icon className="h-8 w-8 text-primary" />
                  <span className="text-sm font-medium">{report.label}</span>
                  <Download className="h-4 w-4 text-muted-foreground" />
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
