"use client"

import { useState } from "react"
import { QrCode, CheckCircle2, XCircle, Clock, User, Building2, Calendar, Scan, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { useLanguage } from "@/components/providers/language-provider"
import { mockBookings } from "@/lib/mock-data"
import { toast } from "sonner"
import { PageHeader } from "@/components/ui/page-header"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { StatusBadge } from "@/components/ui/status-badge"
import { cn } from "@/lib/utils"

export function CheckInPage() {
  const { language, t } = useLanguage()
  const [code, setCode] = useState("")
  const [verificationResult, setVerificationResult] = useState<{
    success: boolean
    booking?: (typeof mockBookings)[0]
    message: string
  } | null>(null)
  const [isVerifying, setIsVerifying] = useState(false)

  const handleVerify = async () => {
    if (!code || code.length !== 6) {
      toast.error(language === "ar" ? "يرجى إدخال رمز صحيح من 6 أرقام" : "Please enter a valid 6-digit code")
      return
    }

    setIsVerifying(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const booking = mockBookings.find((b) => b.checkInCode === code)

    if (booking) {
      if (booking.checkInVerified) {
        setVerificationResult({
          success: false,
          booking,
          message: language === "ar" ? "تم استخدام هذا الرمز مسبقاً" : "This code has already been used",
        })
      } else if (booking.status !== "confirmed") {
        setVerificationResult({
          success: false,
          booking,
          message: language === "ar" ? "الحجز غير مؤكد" : "Booking is not confirmed",
        })
      } else {
        setVerificationResult({
          success: true,
          booking,
          message: language === "ar" ? "تم التحقق بنجاح! مرحباً باللاعب" : "Verification successful! Welcome the player",
        })
        toast.success(language === "ar" ? "تم التحقق بنجاح" : "Verification successful")
      }
    } else {
      setVerificationResult({
        success: false,
        message: language === "ar" ? "رمز غير صالح" : "Invalid code",
      })
    }

    setIsVerifying(false)
  }

  const handleReset = () => {
    setCode("")
    setVerificationResult(null)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(language === "ar" ? "ar-EG" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date)
  }

  const todayBookings = mockBookings.filter((b) => b.status === "confirmed")
  const checkedInCount = mockBookings.filter((b) => b.checkInVerified).length

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("verification.title")}
        description={
          language === "ar" ? "تحقق من حضور اللاعبين باستخدام رمز الحجز" : "Verify player attendance using booking code"
        }
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/manager" }, { label: t("dashboard.checkIn") }]}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <AnimatedContainer animation="slide-up" delay={50}>
          <Card className="border-border/50">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{todayBookings.length}</p>
                <p className="text-sm text-muted-foreground">
                  {language === "ar" ? "حجوزات اليوم" : "Today's Bookings"}
                </p>
              </div>
            </CardContent>
          </Card>
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={100}>
          <Card className="border-border/50">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold">{checkedInCount}</p>
                <p className="text-sm text-muted-foreground">{language === "ar" ? "تم الحضور" : "Checked In"}</p>
              </div>
            </CardContent>
          </Card>
        </AnimatedContainer>
        <AnimatedContainer animation="slide-up" delay={150}>
          <Card className="border-border/50">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-warning/10">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold">{todayBookings.length - checkedInCount}</p>
                <p className="text-sm text-muted-foreground">{language === "ar" ? "في الانتظار" : "Pending"}</p>
              </div>
            </CardContent>
          </Card>
        </AnimatedContainer>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Verification Form */}
        <AnimatedContainer animation="slide-up" delay={200}>
          <Card className="border-border/50 shadow-smooth">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Scan className="h-5 w-5 text-primary" />
                </div>
                {t("verification.enterCode")}
              </CardTitle>
              <CardDescription>
                {language === "ar"
                  ? "أدخل رمز الحضور المكون من 6 أرقام"
                  : "Enter the 6-digit check-in code from the player"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center" dir="ltr">
                <InputOTP maxLength={6} value={code} onChange={setCode}>
                  <InputOTPGroup className="gap-2">
                    {[0, 1, 2, 3, 4, 5].map((index) => (
                      <InputOTPSlot
                        key={index}
                        index={index}
                        className="h-14 w-12 rounded-xl border-2 text-xl font-bold"
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={handleVerify}
                  disabled={isVerifying || code.length !== 6}
                  className="flex-1 h-12 rounded-xl shadow-glow"
                >
                  {isVerifying ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      {language === "ar" ? "جاري التحقق..." : "Verifying..."}
                    </span>
                  ) : (
                    <>
                      <QrCode className="me-2 h-4 w-4" />
                      {t("verification.verify")}
                    </>
                  )}
                </Button>
                {verificationResult && (
                  <Button variant="outline" className="h-12 rounded-xl bg-transparent" onClick={handleReset}>
                    {language === "ar" ? "رمز جديد" : "New Code"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </AnimatedContainer>

        {/* Verification Result */}
        <AnimatedContainer animation="scale-in" delay={250}>
          {verificationResult ? (
            <Card
              className={cn(
                "border-2 transition-all duration-300",
                verificationResult.success
                  ? "border-success/50 bg-gradient-to-br from-success/10 to-success/5"
                  : "border-destructive/50 bg-gradient-to-br from-destructive/10 to-destructive/5",
              )}
            >
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <div
                  className={cn(
                    "flex h-20 w-20 items-center justify-center rounded-full",
                    verificationResult.success ? "bg-success/20" : "bg-destructive/20",
                  )}
                >
                  {verificationResult.success ? (
                    <CheckCircle2 className="h-10 w-10 text-success" />
                  ) : (
                    <XCircle className="h-10 w-10 text-destructive" />
                  )}
                </div>
                <h3
                  className={cn(
                    "mt-4 text-xl font-bold",
                    verificationResult.success ? "text-success" : "text-destructive",
                  )}
                >
                  {verificationResult.success ? t("verification.success") : t("verification.failed")}
                </h3>
                <p className="mt-2 text-muted-foreground">{verificationResult.message}</p>

                {verificationResult.booking && (
                  <div className="mt-6 w-full space-y-3 rounded-xl bg-card border border-border p-4 text-start">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{verificationResult.booking.playerName}</p>
                        <p className="text-sm text-muted-foreground">{language === "ar" ? "اللاعب" : "Player"}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {language === "ar"
                            ? verificationResult.booking.courtName
                            : verificationResult.booking.courtNameEn}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>{formatDate(verificationResult.booking.date)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm col-span-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {verificationResult.booking.startTime} - {verificationResult.booking.endTime}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/50 border-dashed">
              <CardContent className="flex flex-col items-center justify-center p-12 text-center min-h-[300px]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <QrCode className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">
                  {language === "ar" ? "أدخل رمز الحضور" : "Enter Check-in Code"}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-xs">
                  {language === "ar"
                    ? "ستظهر نتيجة التحقق هنا بعد إدخال الرمز"
                    : "Verification result will appear here after entering the code"}
                </p>
              </CardContent>
            </Card>
          )}
        </AnimatedContainer>
      </div>

      {/* Today's Bookings */}
      <AnimatedContainer animation="slide-up" delay={300}>
        <Card className="border-border/50 shadow-smooth">
          <CardHeader>
            <CardTitle>{language === "ar" ? "حجوزات اليوم" : "Today's Bookings"}</CardTitle>
            <CardDescription>
              {language === "ar" ? "الحجوزات المؤكدة المنتظرة للحضور" : "Confirmed bookings waiting for check-in"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayBookings.map((booking, index) => (
                <AnimatedContainer key={booking.id} animation="slide-up" delay={index * 50}>
                  <div className="group flex items-center justify-between rounded-xl border border-border p-4 transition-all duration-200 hover:border-primary/30 hover:bg-accent/50">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-transform duration-200 group-hover:scale-105">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{booking.playerName}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {booking.startTime} - {booking.endTime}
                          <span className="text-border">•</span>
                          {language === "ar" ? booking.courtName : booking.courtNameEn}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-end">
                        <p className="font-mono text-xl font-bold text-primary">{booking.checkInCode}</p>
                        <StatusBadge variant={booking.checkInVerified ? "success" : "warning"} dot>
                          {booking.checkInVerified
                            ? language === "ar"
                              ? "تم الحضور"
                              : "Checked In"
                            : language === "ar"
                              ? "في الانتظار"
                              : "Pending"}
                        </StatusBadge>
                      </div>
                    </div>
                  </div>
                </AnimatedContainer>
              ))}
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>
    </div>
  )
}
