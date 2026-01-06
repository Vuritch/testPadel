"use client"

import { useState } from "react"
import { Search, Calendar, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockBookings, mockCourts } from "@/lib/mock-data"

const statusColors: Record<string, string> = {
  pending_payment: "bg-warning/10 text-warning border-warning/20",
  confirmed: "bg-primary/10 text-primary border-primary/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  completed: "bg-success/10 text-success border-success/20",
  no_show: "bg-muted text-muted-foreground border-muted",
}

export function ManagerBookingsPage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Filter courts and bookings for this manager
  const managerCourts = mockCourts.filter((c) => c.managerId === user?.id || c.managerId === "manager-1")
  const managerBookings = mockBookings.filter((b) => managerCourts.some((c) => c.id === b.courtId))

  const filteredBookings = managerBookings.filter((booking) => {
    const matchesSearch =
      booking.playerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.courtName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === "all" || booking.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusLabel = (status: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      pending_payment: { ar: "في انتظار الدفع", en: "Pending Payment" },
      confirmed: { ar: "مؤكد", en: "Confirmed" },
      cancelled: { ar: "ملغي", en: "Cancelled" },
      completed: { ar: "مكتمل", en: "Completed" },
      no_show: { ar: "لم يحضر", en: "No Show" },
    }
    return labels[status]?.[language] || status
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "short",
    }).format(date)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">{t("bookings.title")}</h1>
        <p className="mt-1 text-muted-foreground">
          {language === "ar" ? "إدارة جميع الحجوزات على ملاعبك" : "Manage all bookings on your courts"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          {
            label: language === "ar" ? "إجمالي الحجوزات" : "Total Bookings",
            value: managerBookings.length,
            color: "text-foreground",
          },
          {
            label: language === "ar" ? "مؤكدة" : "Confirmed",
            value: managerBookings.filter((b) => b.status === "confirmed").length,
            color: "text-primary",
          },
          {
            label: language === "ar" ? "مكتملة" : "Completed",
            value: managerBookings.filter((b) => b.status === "completed").length,
            color: "text-success",
          },
          {
            label: language === "ar" ? "ملغاة" : "Cancelled",
            value: managerBookings.filter((b) => b.status === "cancelled").length,
            color: "text-destructive",
          },
        ].map((stat, index) => (
          <Card key={index} className="border-border/50">
            <CardContent className="p-4 text-center">
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t("common.search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ps-9"
            />
          </div>
          <Tabs value={selectedStatus} onValueChange={setSelectedStatus} className="w-full sm:w-auto">
            <TabsList className="grid w-full grid-cols-4 sm:w-auto">
              <TabsTrigger value="all">{t("common.all")}</TabsTrigger>
              <TabsTrigger value="confirmed">{language === "ar" ? "مؤكد" : "Confirmed"}</TabsTrigger>
              <TabsTrigger value="completed">{language === "ar" ? "مكتمل" : "Done"}</TabsTrigger>
              <TabsTrigger value="cancelled">{language === "ar" ? "ملغي" : "Cancelled"}</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>

      {/* Bookings List */}
      <Card className="border-border/50">
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {filteredBookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-muted-foreground">{t("common.noResults")}</p>
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-foreground">
                          {language === "ar" ? booking.courtName : booking.courtNameEn}
                        </h3>
                        <Badge variant="outline" className={statusColors[booking.status]}>
                          {getStatusLabel(booking.status)}
                        </Badge>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {booking.playerName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(booking.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {booking.startTime} - {booking.endTime}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="text-end">
                      <p className="text-lg font-bold text-foreground">
                        {booking.amount} {t("payments.egp")}
                      </p>
                      {booking.checkInCode && (
                        <p className="font-mono text-sm text-muted-foreground">
                          {language === "ar" ? "رمز الحضور:" : "Code:"} {booking.checkInCode}
                        </p>
                      )}
                    </div>
                    <Button variant="outline" size="sm" className="bg-transparent">
                      {t("common.details")}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
