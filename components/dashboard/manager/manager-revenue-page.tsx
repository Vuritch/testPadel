"use client"

import { useState } from "react"
import { Download, Banknote, TrendingUp, CreditCard, Calendar, Wallet } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockCourts, mockBookings, mockPayments } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { StatusBadge } from "@/components/ui/status-badge"
import { RevenueChart } from "@/components/dashboard/charts/revenue-chart"
import { format } from "date-fns"
import { ar, enUS } from "date-fns/locale"

export function ManagerRevenuePage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const [dateRange, setDateRange] = useState("this_month")

  const managerCourts = mockCourts.filter((c) => c.managerId === user?.id || c.managerId === "manager-1")
  const managerBookings = mockBookings.filter((b) => managerCourts.some((c) => c.id === b.courtId))
  const managerPayments = mockPayments.filter((p) => managerBookings.some((b) => b.id === p.bookingId))

  const totalRevenue = managerPayments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0)
  const pendingAmount = managerPayments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0)
  const platformFee = Math.round(totalRevenue * 0.1)
  const netRevenue = totalRevenue - platformFee

  const monthlyRevenue = [
    { month: "يناير", revenue: 12000 },
    { month: "فبراير", revenue: 15000 },
    { month: "مارس", revenue: 18000 },
    { month: "أبريل", revenue: 22000 },
    { month: "مايو", revenue: 25000 },
    { month: "يونيو", revenue: 28000 },
  ]

  const getMethodIcon = (method: string) => {
    switch (method) {
      case "card":
        return <CreditCard className="h-4 w-4" />
      case "wallet":
        return <Wallet className="h-4 w-4" />
      case "cash":
        return <Banknote className="h-4 w-4" />
      default:
        return <CreditCard className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("dashboard.myRevenue")}
        description={language === "ar" ? "تتبع إيراداتك ومدفوعاتك" : "Track your revenue and payments"}
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/manager" }, { label: t("dashboard.myRevenue") }]}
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
              </SelectContent>
            </Select>
            <Button variant="outline" className="rounded-xl bg-transparent">
              <Download className="me-2 h-4 w-4" />
              {t("reports.export")}
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatedContainer animation="slide-up" delay={50}>
          <StatCard
            title={language === "ar" ? "إجمالي الإيرادات" : "Total Revenue"}
            value={`${totalRevenue.toLocaleString()} ${t("payments.egp")}`}
            change={12.5}
            icon={<Banknote className="h-6 w-6" />}
            variant="success"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={100}>
          <StatCard
            title={language === "ar" ? "صافي الإيرادات" : "Net Revenue"}
            value={`${netRevenue.toLocaleString()} ${t("payments.egp")}`}
            change={10.2}
            icon={<TrendingUp className="h-6 w-6" />}
            variant="primary"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={150}>
          <StatCard
            title={language === "ar" ? "رسوم المنصة" : "Platform Fee"}
            value={`${platformFee.toLocaleString()} ${t("payments.egp")}`}
            changeLabel="10%"
            icon={<CreditCard className="h-6 w-6" />}
            variant="info"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={200}>
          <StatCard
            title={language === "ar" ? "معلق" : "Pending"}
            value={`${pendingAmount.toLocaleString()} ${t("payments.egp")}`}
            icon={<Wallet className="h-6 w-6" />}
            variant="warning"
          />
        </AnimatedContainer>
      </div>

      {/* Revenue Chart */}
      <AnimatedContainer animation="slide-up" delay={250}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader>
            <CardTitle>{language === "ar" ? "تحليل الإيرادات" : "Revenue Analysis"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "إيراداتك الشهرية من جميع الملاعب" : "Your monthly revenue from all courts"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueChart data={monthlyRevenue} />
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Revenue by Court */}
      <AnimatedContainer animation="slide-up" delay={300}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader>
            <CardTitle>{language === "ar" ? "الإيرادات حسب الملعب" : "Revenue by Court"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "توزيع الإيرادات على ملاعبك" : "Revenue distribution across your courts"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {managerCourts.map((court, index) => {
                const courtRevenue = court.totalBookings * ((court.peakPrice + court.offPeakPrice) / 2)
                const percentage = Math.round((courtRevenue / totalRevenue) * 100) || 0
                return (
                  <div key={court.id} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{language === "ar" ? court.name : court.nameEn}</span>
                      <span className="text-muted-foreground">
                        {courtRevenue.toLocaleString()} {t("payments.egp")} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Recent Payments */}
      <AnimatedContainer animation="slide-up" delay={350}>
        <Card className="border-border/50 shadow-smooth overflow-hidden">
          <CardHeader>
            <CardTitle>{language === "ar" ? "آخر المدفوعات" : "Recent Payments"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "أحدث المدفوعات على ملاعبك" : "Latest payments on your courts"}
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>{language === "ar" ? "رقم الدفع" : "Payment ID"}</TableHead>
                    <TableHead>{t("payments.amount")}</TableHead>
                    <TableHead>{language === "ar" ? "الطريقة" : "Method"}</TableHead>
                    <TableHead>{t("payments.status")}</TableHead>
                    <TableHead>{t("common.date")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {managerPayments.slice(0, 5).map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-mono text-xs">{payment.id}</TableCell>
                      <TableCell className="font-semibold">
                        {payment.amount} {t("payments.egp")}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getMethodIcon(payment.method)}
                          <span className="capitalize">{payment.method}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge variant={payment.status === "completed" ? "success" : "warning"} dot>
                          {payment.status === "completed"
                            ? language === "ar"
                              ? "مكتمل"
                              : "Completed"
                            : language === "ar"
                              ? "معلق"
                              : "Pending"}
                        </StatusBadge>
                      </TableCell>
                      <TableCell>
                        {format(payment.createdAt, "dd MMM yyyy", { locale: language === "ar" ? ar : enUS })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
