"use client"

import { useState } from "react"
import { CalendarDays, Search, Download, Eye, MoreHorizontal, CheckCircle, XCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/providers/language-provider"
import { mockBookings } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatusBadge } from "@/components/ui/status-badge"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { EmptyState } from "@/components/ui/empty-state"
import { format } from "date-fns"
import { ar, enUS } from "date-fns/locale"

export function AdminBookingsPage() {
  const { language, t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredBookings = mockBookings.filter((booking) => {
    const matchesSearch =
      booking.courtName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.courtNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.playerName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || booking.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "confirmed":
        return "success"
      case "completed":
        return "primary"
      case "cancelled":
        return "destructive"
      case "pending_payment":
        return "warning"
      case "no_show":
        return "destructive"
      default:
        return "default"
    }
  }

  const getStatusLabel = (status: string) => {
    return t(`bookings.status.${status === "pending_payment" ? "pending" : status === "no_show" ? "noShow" : status}`)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("bookings.title")}
        description={language === "ar" ? "إدارة جميع الحجوزات على المنصة" : "Manage all bookings on the platform"}
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/admin" }, { label: t("bookings.title") }]}
        actions={
          <Button variant="outline" className="rounded-xl bg-transparent">
            <Download className="me-2 h-4 w-4" />
            {t("reports.export")}
          </Button>
        }
      />

      {/* Filters */}
      <AnimatedContainer animation="slide-up" delay={100}>
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder={language === "ar" ? "ابحث بالملعب أو اللاعب..." : "Search by court or player..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 rounded-xl ps-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-10 w-[180px] rounded-xl">
                  <SelectValue placeholder={t("payments.status")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("common.all")}</SelectItem>
                  <SelectItem value="confirmed">{t("bookings.status.confirmed")}</SelectItem>
                  <SelectItem value="pending_payment">{t("bookings.status.pending")}</SelectItem>
                  <SelectItem value="completed">{t("bookings.status.completed")}</SelectItem>
                  <SelectItem value="cancelled">{t("bookings.status.cancelled")}</SelectItem>
                  <SelectItem value="no_show">{t("bookings.status.noShow")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Bookings Table */}
      <AnimatedContainer animation="slide-up" delay={150}>
        <Card className="border-border/50 shadow-smooth overflow-hidden">
          {filteredBookings.length === 0 ? (
            <EmptyState
              icon={CalendarDays}
              title={language === "ar" ? "لا توجد حجوزات" : "No bookings found"}
              description={language === "ar" ? "جرب تغيير معايير البحث" : "Try adjusting your search criteria"}
              className="py-16"
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>{language === "ar" ? "رقم الحجز" : "Booking ID"}</TableHead>
                    <TableHead>{language === "ar" ? "الملعب" : "Court"}</TableHead>
                    <TableHead>{language === "ar" ? "اللاعب" : "Player"}</TableHead>
                    <TableHead>{t("common.date")}</TableHead>
                    <TableHead>{t("common.time")}</TableHead>
                    <TableHead>{t("payments.amount")}</TableHead>
                    <TableHead>{t("payments.status")}</TableHead>
                    <TableHead className="text-end">{t("common.actions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((booking) => (
                    <TableRow key={booking.id} className="group">
                      <TableCell className="font-mono text-xs">{booking.id.slice(0, 8)}</TableCell>
                      <TableCell className="font-medium">
                        {language === "ar" ? booking.courtName : booking.courtNameEn}
                      </TableCell>
                      <TableCell>{booking.playerName}</TableCell>
                      <TableCell>
                        {format(booking.date, "dd MMM yyyy", { locale: language === "ar" ? ar : enUS })}
                      </TableCell>
                      <TableCell>
                        {booking.startTime} - {booking.endTime}
                      </TableCell>
                      <TableCell className="font-semibold">
                        {booking.amount} {t("payments.egp")}
                      </TableCell>
                      <TableCell>
                        <StatusBadge variant={getStatusVariant(booking.status)} dot>
                          {getStatusLabel(booking.status)}
                        </StatusBadge>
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
                            {booking.status === "confirmed" && (
                              <>
                                <DropdownMenuItem className="rounded-lg text-success">
                                  <CheckCircle className="me-2 h-4 w-4" />
                                  {language === "ar" ? "تأكيد الحضور" : "Confirm Check-in"}
                                </DropdownMenuItem>
                                <DropdownMenuItem className="rounded-lg text-destructive">
                                  <XCircle className="me-2 h-4 w-4" />
                                  {t("bookings.cancelBooking")}
                                </DropdownMenuItem>
                              </>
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
