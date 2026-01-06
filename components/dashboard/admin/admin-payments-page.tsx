"use client"

import { useState } from "react"
import { CreditCard, Search, Download, Banknote, Wallet, Eye, MoreHorizontal, RefreshCcw } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/providers/language-provider"
import { mockPayments } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatusBadge } from "@/components/ui/status-badge"
import { StatCard } from "@/components/ui/stat-card"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { EmptyState } from "@/components/ui/empty-state"
import { format } from "date-fns"
import { ar, enUS } from "date-fns/locale"

export function AdminPaymentsPage() {
  const { language, t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [methodFilter, setMethodFilter] = useState<string>("all")

  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch = payment.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || payment.status === statusFilter
    const matchesMethod = methodFilter === "all" || payment.method === methodFilter
    return matchesSearch && matchesStatus && matchesMethod
  })

  const totalRevenue = mockPayments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0)
  const pendingAmount = mockPayments.filter((p) => p.status === "pending").reduce((sum, p) => sum + p.amount, 0)
  const refundedAmount = mockPayments.filter((p) => p.status === "refunded").reduce((sum, p) => sum + p.amount, 0)

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "completed":
        return "success"
      case "pending":
        return "warning"
      case "failed":
        return "destructive"
      case "refunded":
        return "info"
      default:
        return "default"
    }
  }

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

  const getMethodLabel = (method: string) => {
    const labels = {
      card: { ar: "بطاقة", en: "Card" },
      wallet: { ar: "محفظة", en: "Wallet" },
      cash: { ar: "نقداً", en: "Cash" },
    }
    return labels[method as keyof typeof labels]?.[language] || method
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      completed: { ar: "مكتمل", en: "Completed" },
      pending: { ar: "معلق", en: "Pending" },
      failed: { ar: "فاشل", en: "Failed" },
      refunded: { ar: "مسترد", en: "Refunded" },
    }
    return labels[status as keyof typeof labels]?.[language] || status
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("payments.title")}
        description={language === "ar" ? "إدارة جميع المدفوعات على المنصة" : "Manage all payments on the platform"}
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/admin" }, { label: t("payments.title") }]}
        actions={
          <Button variant="outline" className="rounded-xl bg-transparent">
            <Download className="me-2 h-4 w-4" />
            {t("reports.export")}
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <AnimatedContainer animation="slide-up" delay={50}>
          <StatCard
            title={language === "ar" ? "إجمالي الإيرادات" : "Total Revenue"}
            value={`${totalRevenue.toLocaleString()} ${t("payments.egp")}`}
            icon={<Banknote className="h-6 w-6" />}
            variant="success"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={100}>
          <StatCard
            title={language === "ar" ? "معلق" : "Pending"}
            value={`${pendingAmount.toLocaleString()} ${t("payments.egp")}`}
            icon={<CreditCard className="h-6 w-6" />}
            variant="warning"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={150}>
          <StatCard
            title={language === "ar" ? "مسترد" : "Refunded"}
            value={`${refundedAmount.toLocaleString()} ${t("payments.egp")}`}
            icon={<RefreshCcw className="h-6 w-6" />}
            variant="info"
          />
        </AnimatedContainer>
      </div>

      {/* Filters */}
      <AnimatedContainer animation="slide-up" delay={200}>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder={language === "ar" ? "ابحث برقم الدفع..." : "Search by payment ID..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 rounded-xl ps-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-10 w-[140px] rounded-xl">
                    <SelectValue placeholder={t("payments.status")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("common.all")}</SelectItem>
                    <SelectItem value="completed">{language === "ar" ? "مكتمل" : "Completed"}</SelectItem>
                    <SelectItem value="pending">{language === "ar" ? "معلق" : "Pending"}</SelectItem>
                    <SelectItem value="failed">{language === "ar" ? "فاشل" : "Failed"}</SelectItem>
                    <SelectItem value="refunded">{language === "ar" ? "مسترد" : "Refunded"}</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={methodFilter} onValueChange={setMethodFilter}>
                  <SelectTrigger className="h-10 w-[140px] rounded-xl">
                    <SelectValue placeholder={language === "ar" ? "طريقة الدفع" : "Method"} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("common.all")}</SelectItem>
                    <SelectItem value="card">{language === "ar" ? "بطاقة" : "Card"}</SelectItem>
                    <SelectItem value="wallet">{language === "ar" ? "محفظة" : "Wallet"}</SelectItem>
                    <SelectItem value="cash">{language === "ar" ? "نقداً" : "Cash"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Payments Table */}
      <AnimatedContainer animation="slide-up" delay={250}>
        <Card className="border-border/50 shadow-smooth overflow-hidden">
          {filteredPayments.length === 0 ? (
            <EmptyState
              icon={CreditCard}
              title={language === "ar" ? "لا توجد مدفوعات" : "No payments found"}
              description={language === "ar" ? "جرب تغيير معايير البحث" : "Try adjusting your search criteria"}
              className="py-16"
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>{language === "ar" ? "رقم الدفع" : "Payment ID"}</TableHead>
                    <TableHead>{language === "ar" ? "رقم الحجز" : "Booking ID"}</TableHead>
                    <TableHead>{t("payments.amount")}</TableHead>
                    <TableHead>{language === "ar" ? "طريقة الدفع" : "Method"}</TableHead>
                    <TableHead>{t("payments.status")}</TableHead>
                    <TableHead>{t("common.date")}</TableHead>
                    <TableHead className="text-end">{t("common.actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.map((payment) => (
                    <TableRow key={payment.id} className="group">
                      <TableCell className="font-mono text-xs">{payment.id}</TableCell>
                      <TableCell className="font-mono text-xs">{payment.bookingId}</TableCell>
                      <TableCell className="font-semibold">
                        {payment.amount} {t("payments.egp")}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getMethodIcon(payment.method)}
                          <span>{getMethodLabel(payment.method)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge variant={getStatusVariant(payment.status)} dot>
                          {getStatusLabel(payment.status)}
                        </StatusBadge>
                      </TableCell>
                      <TableCell>
                        {format(payment.createdAt, "dd MMM yyyy HH:mm", { locale: language === "ar" ? ar : enUS })}
                      </TableCell>
                      <TableCell className="text-end">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem className="rounded-lg">
                              <Eye className="me-2 h-4 w-4" />
                              {t("common.view")}
                            </DropdownMenuItem>
                            {payment.status === "completed" && (
                              <DropdownMenuItem className="rounded-lg text-warning">
                                <RefreshCcw className="me-2 h-4 w-4" />
                                {language === "ar" ? "استرداد" : "Refund"}
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </Card>
      </AnimatedContainer>
    </div>
  )
}
