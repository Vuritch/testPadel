"use client"

import { useState } from "react"
import { Search, Calendar, Clock, QrCode, AlertTriangle, ChevronRight, Ticket, History } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockBookings } from "@/lib/mock-data"
import { toast } from "sonner"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { EmptyState } from "@/components/ui/empty-state"
import { StatusBadge } from "@/components/ui/status-badge"

export function PlayerBookingsPage() {
  const { language, t } = useLanguage()
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTab, setSelectedTab] = useState("upcoming")

  const playerBookings = mockBookings.filter((b) => b.playerId === user?.id || b.playerId === "player-1")

  const filteredBookings = playerBookings.filter((booking) => {
    const courtName = language === "ar" ? booking.courtName : booking.courtNameEn
    const matchesSearch = courtName.toLowerCase().includes(searchQuery.toLowerCase())
    const now = new Date()
    const bookingDate = new Date(booking.date)

    if (selectedTab === "upcoming") {
      return (
        matchesSearch && bookingDate >= now && (booking.status === "confirmed" || booking.status === "pending_payment")
      )
    } else if (selectedTab === "past") {
      return (
        matchesSearch &&
        (bookingDate < now ||
          booking.status === "completed" ||
          booking.status === "cancelled" ||
          booking.status === "no_show")
      )
    }
    return matchesSearch
  })

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date)
  }

  const handleCancelBooking = (bookingId: string) => {
    toast.success(language === "ar" ? "تم إلغاء الحجز بنجاح" : "Booking cancelled successfully")
  }

  const upcomingCount = playerBookings.filter((b) => {
    const bookingDate = new Date(b.date)
    return bookingDate >= new Date() && (b.status === "confirmed" || b.status === "pending_payment")
  }).length

  const pastCount = playerBookings.filter((b) => {
    const bookingDate = new Date(b.date)
    return bookingDate < new Date() || b.status === "completed" || b.status === "cancelled"
  }).length

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={t("dashboard.myBookings")}
          description={language === "ar" ? "عرض وإدارة جميع حجوزاتك" : "View and manage all your bookings"}
        />
      </AnimatedContainer>

      {/* Stats Cards */}
      <AnimatedContainer animation="fade-up" delay={100}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card
            className="glass-card border-0 overflow-hidden group cursor-pointer"
            onClick={() => setSelectedTab("upcoming")}
          >
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 group-hover:scale-110 transition-transform duration-300">
                  <Ticket className="h-7 w-7 text-primary" />
                </div>
                <div>
                  <p className="text-3xl font-bold">{upcomingCount}</p>
                  <p className="text-sm text-muted-foreground">
                    {language === "ar" ? "حجوزات قادمة" : "Upcoming Bookings"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card
            className="glass-card border-0 overflow-hidden group cursor-pointer"
            onClick={() => setSelectedTab("past")}
          >
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted group-hover:scale-110 transition-transform duration-300">
                  <History className="h-7 w-7 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-3xl font-bold">{pastCount}</p>
                  <p className="text-sm text-muted-foreground">
                    {language === "ar" ? "حجوزات سابقة" : "Past Bookings"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </AnimatedContainer>

      {/* Filters */}
      <AnimatedContainer animation="fade-up" delay={150}>
        <Card className="glass-card border-0">
          <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("common.search")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 ps-12 bg-background/50 border-border/50 rounded-xl"
              />
            </div>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full sm:w-auto">
              <TabsList className="grid w-full grid-cols-2 sm:w-auto h-12 p-1 rounded-xl">
                <TabsTrigger value="upcoming" className="rounded-lg gap-2">
                  <Ticket className="h-4 w-4" />
                  {language === "ar" ? "قادمة" : "Upcoming"}
                </TabsTrigger>
                <TabsTrigger value="past" className="rounded-lg gap-2">
                  <History className="h-4 w-4" />
                  {language === "ar" ? "سابقة" : "Past"}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <AnimatedContainer animation="fade-up" delay={200}>
          <EmptyState
            icon={Calendar}
            title={language === "ar" ? "لا توجد حجوزات" : "No bookings found"}
            description={
              language === "ar"
                ? "ابدأ باستعراض الملاعب وحجز أول جلسة"
                : "Start by browsing courts and booking your first session"
            }
            action={
              <Button className="mt-4 rounded-xl">
                {t("courts.title")}
                <ChevronRight className="ms-2 h-4 w-4" />
              </Button>
            }
          />
        </AnimatedContainer>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((booking, index) => (
            <AnimatedContainer key={booking.id} animation="fade-up" delay={200 + index * 50}>
              <Card className="group overflow-hidden border-0 bg-card/50 backdrop-blur-sm shadow-lg shadow-black/5 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    {/* Booking Visual */}
                    <div className="relative w-full lg:w-48 h-32 lg:h-auto bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-4xl font-bold text-primary">{new Date(booking.date).getDate()}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", { month: "short" }).format(
                            new Date(booking.date),
                          )}
                        </p>
                      </div>
                      <div className="absolute top-3 end-3 lg:top-auto lg:bottom-3">
                        <StatusBadge status={booking.status as any} />
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="flex-1 p-5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                            {language === "ar" ? booking.courtName : booking.courtNameEn}
                          </h3>

                          <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                              <Calendar className="h-4 w-4" />
                              {formatDate(booking.date)}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="h-4 w-4" />
                              {booking.startTime} - {booking.endTime}
                            </div>
                          </div>

                          {/* Check-in Code for Confirmed Bookings */}
                          {booking.status === "confirmed" && booking.checkInCode && (
                            <div className="mt-4 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 px-4 py-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                                <QrCode className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">{t("bookings.checkInCode")}</p>
                                <p className="font-mono text-xl font-bold text-primary tracking-wider">
                                  {booking.checkInCode}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Price and Actions */}
                        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-3">
                          <div className="text-end">
                            <p className="text-2xl font-bold">
                              {booking.amount}{" "}
                              <span className="text-sm font-normal text-muted-foreground">{t("payments.egp")}</span>
                            </p>
                          </div>

                          {booking.status === "pending_payment" && (
                            <Button className="rounded-xl shadow-lg shadow-primary/25">
                              {t("payments.pay")}
                              <ChevronRight className="ms-1 h-4 w-4" />
                            </Button>
                          )}

                          {booking.status === "confirmed" && (
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30 bg-transparent"
                                >
                                  {t("bookings.cancelBooking")}
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="rounded-2xl">
                                <AlertDialogHeader>
                                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                                    <AlertTriangle className="h-8 w-8 text-destructive" />
                                  </div>
                                  <AlertDialogTitle className="text-center text-xl">
                                    {t("bookings.cancelBooking")}
                                  </AlertDialogTitle>
                                  <AlertDialogDescription className="text-center">
                                    {language === "ar"
                                      ? "هل أنت متأكد من إلغاء هذا الحجز؟ قد يتم خصم رسوم الإلغاء حسب سياسة الملعب."
                                      : "Are you sure you want to cancel this booking? Cancellation fees may apply."}
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter className="sm:justify-center gap-3">
                                  <AlertDialogCancel className="rounded-xl">{t("common.back")}</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleCancelBooking(booking.id)}
                                    className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    {t("common.confirm")}
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      )}
    </div>
  )
}
