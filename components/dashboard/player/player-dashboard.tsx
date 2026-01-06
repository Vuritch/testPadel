"use client"

import Link from "next/link"
import { CalendarDays, Clock, QrCode, ArrowLeft, ArrowRight, CreditCard, Building2, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/providers/language-provider"
import { useAuth } from "@/components/providers/auth-provider"
import { mockBookings, mockPayments, mockCourts } from "@/lib/mock-data"
import { BookingCalendar } from "@/components/dashboard/player/booking-calendar"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { StatusBadge } from "@/components/ui/status-badge"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { EmptyState } from "@/components/ui/empty-state"

export function PlayerDashboard() {
  const { language, t, direction } = useLanguage()
  const { user } = useAuth()

  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const playerBookings = mockBookings.filter((b) => b.playerId === user?.id || b.playerId === "player-1")
  const upcomingBookings = playerBookings.filter(
    (b) => b.date >= new Date() && (b.status === "confirmed" || b.status === "pending_payment"),
  )
  const playerPayments = mockPayments.filter((p) => playerBookings.some((b) => b.id === p.bookingId))
  const totalSpent = playerPayments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0)
  const completedBookings = playerBookings.filter((b) => b.status === "completed").length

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

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "confirmed":
        return "primary"
      case "pending_payment":
        return "warning"
      case "completed":
        return "success"
      case "cancelled":
      case "no_show":
        return "destructive"
      default:
        return "default"
    }
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "short",
    }).format(date)
  }

  // Get recommended courts
  const recommendedCourts = mockCourts.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <PageHeader
        title={`${t("dashboard.welcome")}، ${user?.name || (language === "ar" ? "يوسف" : "Youssef")}`}
        description={language === "ar" ? "إدارة حجوزاتك ومدفوعاتك" : "Manage your bookings and payments"}
        actions={
          <Button asChild className="rounded-xl shadow-glow">
            <Link href="/dashboard/player/browse">
              <Building2 className="me-2 h-4 w-4" />
              {t("landing.hero.exploreCourts")}
            </Link>
          </Button>
        }
      />

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <AnimatedContainer animation="slide-up" delay={50}>
          <StatCard
            title={t("dashboard.upcomingBookings")}
            value={upcomingBookings.length.toString()}
            icon={<CalendarDays className="h-6 w-6" />}
            variant="primary"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={100}>
          <StatCard
            title={language === "ar" ? "حجوزات مكتملة" : "Completed"}
            value={completedBookings.toString()}
            icon={<Star className="h-6 w-6" />}
            variant="success"
          />
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={150}>
          <StatCard
            title={language === "ar" ? "إجمالي المدفوعات" : "Total Spent"}
            value={`${totalSpent.toLocaleString()} ${t("payments.egp")}`}
            icon={<CreditCard className="h-6 w-6" />}
            variant="info"
          />
        </AnimatedContainer>
      </div>

      {/* Calendar and Upcoming */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Calendar */}
        <AnimatedContainer animation="slide-up" delay={200}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader>
              <CardTitle>{language === "ar" ? "تقويم الحجوزات" : "Booking Calendar"}</CardTitle>
              <CardDescription>
                {language === "ar" ? "عرض حجوزاتك القادمة" : "View your upcoming bookings"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <BookingCalendar bookings={playerBookings} />
            </CardContent>
          </Card>
        </AnimatedContainer>

        {/* Upcoming Bookings */}
        <AnimatedContainer animation="slide-up" delay={250}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t("dashboard.upcomingBookings")}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "حجوزاتك القادمة المؤكدة" : "Your confirmed upcoming bookings"}
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
                <Link href="/dashboard/player/bookings" className="group">
                  {language === "ar" ? "عرض الكل" : "View All"}
                  <ArrowIcon className="ms-1 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingBookings.length === 0 ? (
                <EmptyState
                  icon={CalendarDays}
                  title={language === "ar" ? "لا توجد حجوزات قادمة" : "No upcoming bookings"}
                  description={language === "ar" ? "ابحث عن ملعب واحجز الآن" : "Find a court and book now"}
                  action={{
                    label: t("bookings.newBooking"),
                    onClick: () => {},
                    href: "/dashboard/player/browse",
                  }}
                  className="py-8"
                />
              ) : (
                upcomingBookings.slice(0, 3).map((booking, index) => (
                  <AnimatedContainer key={booking.id} animation="slide-up" delay={index * 50}>
                    <div className="group rounded-xl border border-border p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-sm">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {language === "ar" ? booking.courtName : booking.courtNameEn}
                          </h4>
                          <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <CalendarDays className="h-3.5 w-3.5" />
                              {formatDate(booking.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3.5 w-3.5" />
                              {booking.startTime} - {booking.endTime}
                            </span>
                          </div>
                        </div>
                        <StatusBadge variant={getStatusVariant(booking.status)} dot>
                          {getStatusLabel(booking.status)}
                        </StatusBadge>
                      </div>

                      {booking.status === "confirmed" && booking.checkInCode && (
                        <div className="mt-4 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                                <QrCode className="h-4 w-4 text-primary" />
                              </div>
                              <span className="text-sm font-medium">{t("bookings.checkInCode")}</span>
                            </div>
                            <span className="font-mono text-xl font-bold text-primary">{booking.checkInCode}</span>
                          </div>
                        </div>
                      )}

                      {booking.status === "pending_payment" && (
                        <Button className="mt-4 w-full rounded-xl shadow-glow" size="sm">
                          {t("payments.pay")} - {booking.amount} {t("payments.egp")}
                        </Button>
                      )}
                    </div>
                  </AnimatedContainer>
                ))
              )}
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>

      {/* Recommended Courts */}
      <AnimatedContainer animation="slide-up" delay={300}>
        <Card className="border-border/50 shadow-smooth overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle>{language === "ar" ? "ملاعب مقترحة لك" : "Recommended for You"}</CardTitle>
                <CardDescription>
                  {language === "ar" ? "بناءً على حجوزاتك السابقة" : "Based on your previous bookings"}
                </CardDescription>
              </div>
            </div>
            <Button variant="outline" size="sm" className="rounded-lg bg-transparent" asChild>
              <Link href="/dashboard/player/browse">{language === "ar" ? "عرض الكل" : "View All"}</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-3">
              {recommendedCourts.map((court, index) => (
                <AnimatedContainer key={court.id} animation="scale-in" delay={index * 50}>
                  <Link href={`/dashboard/player/browse/${court.id}`} className="group block">
                    <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                      <img
                        src={court.images[0] || "/placeholder.svg"}
                        alt={language === "ar" ? court.name : court.nameEn}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <div className="absolute bottom-3 start-3 end-3">
                        <h4 className="font-semibold text-white truncate">
                          {language === "ar" ? court.name : court.nameEn}
                        </h4>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-sm text-white/80">{language === "ar" ? court.city : court.cityEn}</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                            <span className="text-sm font-medium text-white">{court.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimatedContainer>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Quick Actions */}
      <AnimatedContainer animation="slide-up" delay={350}>
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 overflow-hidden">
          <CardContent className="flex flex-col items-center justify-between gap-4 p-6 sm:flex-row">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Building2 className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {language === "ar" ? "ابحث عن ملعب واحجز الآن" : "Find a court and book now"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === "ar" ? "استعرض الملاعب المتاحة في مدينتك" : "Browse available courts in your city"}
                </p>
              </div>
            </div>
            <Button asChild className="rounded-xl shadow-glow">
              <Link href="/dashboard/player/browse">
                {t("bookings.newBooking")}
                <ArrowIcon className="ms-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
