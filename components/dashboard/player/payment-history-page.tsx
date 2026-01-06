"use client"

import type React from "react"

import {
  CreditCard,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  Receipt,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Download,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockPayments, mockBookings } from "@/lib/mock-data"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { EmptyState } from "@/components/ui/empty-state"

const statusConfig: Record<string, { color: string; icon: React.ElementType; bg: string }> = {
  pending: { color: "text-warning", icon: Clock, bg: "bg-warning/10" },
  completed: { color: "text-success", icon: CheckCircle2, bg: "bg-success/10" },
  failed: { color: "text-destructive", icon: XCircle, bg: "bg-destructive/10" },
  refunded: { color: "text-muted-foreground", icon: Receipt, bg: "bg-muted" },
}

export function PaymentHistoryPage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()

  const playerBookings = mockBookings.filter((b) => b.playerId === user?.id || b.playerId === "player-1")
  const playerPayments = mockPayments.filter((p) => playerBookings.some((b) => b.id === p.bookingId))

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      pending: { ar: "في الانتظار", en: "Pending" },
      completed: { ar: "مكتمل", en: "Completed" },
      failed: { ar: "فشل", en: "Failed" },
      refunded: { ar: "مسترد", en: "Refunded" },
    }
    return labels[status]?.[language] || status
  }

  const getMethodLabel = (method: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      card: { ar: "بطاقة ائتمان", en: "Credit Card" },
      wallet: { ar: "محفظة إلكترونية", en: "E-Wallet" },
      cash: { ar: "نقداً", en: "Cash" },
    }
    return labels[method]?.[language] || method
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date)
  }

  const completedPayments = playerPayments.filter((p) => p.status === "completed")
  const totalSpent = completedPayments.reduce((sum, p) => sum + p.amount, 0)
  const pendingPayments = playerPayments.filter((p) => p.status === "pending")
  const pendingAmount = pendingPayments.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={t("dashboard.paymentHistory")}
          description={language === "ar" ? "سجل جميع معاملاتك المالية" : "Record of all your financial transactions"}
          action={
            <Button variant="outline" className="rounded-xl gap-2 bg-transparent">
              <Download className="h-4 w-4" />
              {language === "ar" ? "تصدير" : "Export"}
            </Button>
          }
        />
      </AnimatedContainer>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <AnimatedContainer animation="fade-up" delay={100}>
          <StatCard
            title={language === "ar" ? "إجمالي المدفوعات" : "Total Spent"}
            value={`${totalSpent.toLocaleString()} ${t("payments.egp")}`}
            icon={Wallet}
            trend={{ value: 12, isPositive: false }}
            iconColor="text-primary"
            iconBg="bg-primary/10"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="fade-up" delay={150}>
          <StatCard
            title={language === "ar" ? "معاملات ناجحة" : "Successful"}
            value={completedPayments.length.toString()}
            icon={CheckCircle2}
            iconColor="text-success"
            iconBg="bg-success/10"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="fade-up" delay={200}>
          <StatCard
            title={language === "ar" ? "في الانتظار" : "Pending"}
            value={`${pendingAmount.toLocaleString()} ${t("payments.egp")}`}
            subtitle={`${pendingPayments.length} ${language === "ar" ? "معاملات" : "transactions"}`}
            icon={Clock}
            iconColor="text-warning"
            iconBg="bg-warning/10"
          />
        </AnimatedContainer>
      </div>

      {/* Payments List */}
      <AnimatedContainer animation="fade-up" delay={250}>
        <Card className="glass-card border-0 overflow-hidden">
          <CardHeader className="border-b border-border/50 bg-muted/30">
            <CardTitle className="text-lg flex items-center gap-2">
              <Receipt className="h-5 w-5 text-primary" />
              {language === "ar" ? "سجل المعاملات" : "Transaction History"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {playerPayments.length === 0 ? (
              <div className="p-8">
                <EmptyState
                  icon={CreditCard}
                  title={language === "ar" ? "لا توجد معاملات" : "No transactions yet"}
                  description={
                    language === "ar"
                      ? "ستظهر معاملاتك هنا بعد إتمام أول حجز"
                      : "Your transactions will appear here after your first booking"
                  }
                />
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {playerPayments.map((payment, index) => {
                  const booking = playerBookings.find((b) => b.id === payment.bookingId)
                  const config = statusConfig[payment.status]
                  const StatusIcon = config.icon

                  return (
                    <div
                      key={payment.id}
                      className="group flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl ${config.bg} transition-transform group-hover:scale-110 duration-300`}
                        >
                          <StatusIcon className={`h-6 w-6 ${config.color}`} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {booking ? (language === "ar" ? booking.courtName : booking.courtNameEn) : "Unknown"}
                          </p>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3.5 w-3.5" />
                              {formatDate(payment.createdAt)}
                            </span>
                            <span className="flex items-center gap-1">
                              <CreditCard className="h-3.5 w-3.5" />
                              {getMethodLabel(payment.method)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-end">
                          <div className="flex items-center gap-1">
                            {payment.status === "completed" ? (
                              <ArrowUpRight className="h-4 w-4 text-destructive" />
                            ) : payment.status === "refunded" ? (
                              <ArrowDownRight className="h-4 w-4 text-success" />
                            ) : null}
                            <p className="text-lg font-bold">
                              {payment.amount}{" "}
                              <span className="text-sm font-normal text-muted-foreground">{t("payments.egp")}</span>
                            </p>
                          </div>
                          <Badge variant="outline" className={`${config.bg} ${config.color} border-0 text-xs mt-1`}>
                            {getStatusLabel(payment.status)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
