"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Calendar,
  Clock,
  Heart,
  MapPin,
  Phone,
  Share2,
  Star,
  Users,
  Wifi,
  Zap,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/components/providers/language-provider"
import { sportTypes, type Court } from "@/lib/mock-data"
import { toast } from "sonner"
import { AnimatedContainer } from "@/components/ui/animated-container"

interface CourtDetailsPageProps {
  court: Court
}

export function CourtDetailsPage({ court }: CourtDetailsPageProps) {
  const { language, t } = useLanguage()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")

  const timeSlots = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00",
    "22:00",
    "23:00",
  ]

  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error(language === "ar" ? "يرجى اختيار التاريخ والوقت" : "Please select date and time")
      return
    }
    toast.success(language === "ar" ? "تم إنشاء الحجز بنجاح!" : "Booking created successfully!")
    setBookingDialogOpen(false)
  }

  const isPeakHour = selectedTime && Number.parseInt(selectedTime) >= 16 && Number.parseInt(selectedTime) < 22
  const price = isPeakHour ? court.peakPrice : court.offPeakPrice

  return (
    <div className="min-h-screen pb-10">
      {/* Header Navigation */}
      <div className="sticky top-16 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/dashboard/player/browse">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              {language === "ar" ? "العودة" : "Back"}
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setIsFavorite(!isFavorite)
              toast.success(
                isFavorite
                  ? language === "ar"
                    ? "تم الحذف من المفضلة"
                    : "Removed from favorites"
                  : language === "ar"
                    ? "تمت الإضافة للمفضلة"
                    : "Added to favorites",
              )
            }}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Image Gallery */}
        <AnimatedContainer animation="fade-in">
          <div className="relative rounded-2xl overflow-hidden bg-muted aspect-video group">
            <img
              src={court.images[currentImageIndex] || "/placeholder.svg?height=600&width=1200&query=padel court"}
              alt={language === "ar" ? court.name : court.nameEn}
              className="w-full h-full object-cover"
            />

            {court.images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev - 1 + court.images.length) % court.images.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/60"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev + 1) % court.images.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-black/60"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Image counter */}
            <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm font-medium">
              {currentImageIndex + 1} / {court.images.length}
            </div>
          </div>
        </AnimatedContainer>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header Section */}
            <AnimatedContainer animation="fade-up">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                      {language === "ar" ? court.name : court.nameEn}
                    </h1>
                    <div className="flex items-center gap-2 text-muted-foreground mt-2">
                      <MapPin className="h-4 w-4" />
                      <span>
                        {language === "ar"
                          ? `${court.city}، ${court.location}`
                          : `${court.cityEn}, ${court.locationEn}`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rating and Sport Type */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1 bg-primary/10 rounded-full px-3 py-1.5">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="font-semibold">{court.rating}</span>
                    <span className="text-sm text-muted-foreground">({court.reviewCount} reviews)</span>
                  </div>
                  <Badge className="bg-primary/20 text-primary border-0">
                    {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                  </Badge>
                  <Badge variant="outline" className="bg-green-500/10 text-green-600 border-green-500/20">
                    {language === "ar" ? "متاح الآن" : "Available Now"}
                  </Badge>
                </div>
              </div>
            </AnimatedContainer>

            {/* Description */}
            <AnimatedContainer animation="fade-up" delay={100}>
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold">{language === "ar" ? "الوصف" : "Description"}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {language === "ar" ? court.description : court.descriptionEn}
                  </p>
                </CardContent>
              </Card>
            </AnimatedContainer>

            {/* Amenities */}
            <AnimatedContainer animation="fade-up" delay={150}>
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold">{language === "ar" ? "المرافق" : "Amenities"}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {court.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-2 rounded-lg bg-muted/50 p-3">
                        <Wifi className="h-4 w-4 text-primary" />
                        <span className="text-sm">{language === "ar" ? amenity : court.amenitiesEn[i]}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>

            {/* Pricing Information */}
            <AnimatedContainer animation="fade-up" delay={200}>
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold">{language === "ar" ? "الأسعار" : "Pricing"}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span className="text-sm">{language === "ar" ? "ساعات عادية" : "Off-Peak Hours"}</span>
                      </div>
                      <span className="font-semibold">{court.offPeakPrice} EGP/hr</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-orange-500/10">
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4 text-orange-500" />
                        <span className="text-sm">
                          {language === "ar" ? "ساعات الذروة (4م - 10م)" : "Peak Hours (4PM-10PM)"}
                        </span>
                      </div>
                      <span className="font-semibold text-orange-500">{court.peakPrice} EGP/hr</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>
          </div>

          {/* Booking Card - Sticky */}
          <AnimatedContainer animation="fade-up" delay={100} className="lg:sticky lg:top-24">
            <Card className="bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-primary/20">
              <CardContent className="p-6 space-y-6">
                {/* Price Section */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{language === "ar" ? "السعر من" : "Starting from"}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary">{court.offPeakPrice}</span>
                    <span className="text-sm text-muted-foreground">EGP/hour</span>
                  </div>
                </div>

                {/* Court Stats */}
                <div className="space-y-3 py-4 border-y border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{language === "ar" ? "عدد اللاعبين" : "Max Players"}</span>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-primary" />
                      <span className="font-medium">{court.maxPlayers}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {language === "ar" ? "الفتحات المتاحة" : "Available Slots"}
                    </span>
                    <span className="font-medium text-green-600">{court.availableSlots}</span>
                  </div>
                </div>

                {/* Book Button */}
                <Button
                  onClick={() => setBookingDialogOpen(true)}
                  className="w-full h-12 rounded-xl shadow-lg shadow-primary/25"
                >
                  {language === "ar" ? "احجز الآن" : "Book Now"}
                </Button>

                {/* Share Button */}
                <Button
                  variant="outline"
                  className="w-full rounded-xl bg-transparent"
                  onClick={() => {
                    toast.success(language === "ar" ? "تم نسخ الرابط" : "Link copied!")
                  }}
                >
                  <Share2 className="h-4 w-4 me-2" />
                  {language === "ar" ? "مشاركة" : "Share"}
                </Button>

                {/* Contact Manager */}
                <Button variant="secondary" className="w-full rounded-xl gap-2">
                  <Phone className="h-4 w-4" />
                  {language === "ar" ? "اتصل بالمدير" : "Contact Manager"}
                </Button>
              </CardContent>
            </Card>
          </AnimatedContainer>
        </div>
      </div>

      {/* Booking Dialog */}
      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent className="sm:max-w-lg overflow-hidden p-0">
          {
            <>
              <div className="relative h-40 bg-primary/20">
                <img
                  src={court.images[0] || "/placeholder.svg?height=200&width=500&query=padel court"}
                  alt={language === "ar" ? court.name : court.nameEn}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              <div className="p-6 space-y-5">
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    {t("bookings.selectDate")}
                  </Label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    dir="ltr"
                    className="h-12 rounded-xl bg-muted/50 border-border/50"
                  />
                </div>

                <div className="space-y-3">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    {t("bookings.selectTime")}
                  </Label>
                  <div className="grid grid-cols-4 gap-2 max-h-[200px] overflow-y-auto p-1">
                    {timeSlots.map((time) => {
                      const isPeak = Number.parseInt(time) >= 16 && Number.parseInt(time) < 22
                      return (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`relative px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                            selectedTime === time
                              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                              : "bg-muted/50 hover:bg-muted text-foreground"
                          }`}
                        >
                          {time}
                          {isPeak && <span className="absolute -top-1 -end-1 h-2 w-2 rounded-full bg-orange-500" />}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="rounded-xl bg-primary/10 p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{language === "ar" ? "سعر الساعة" : "Hourly Rate"}</span>
                    <span className="font-medium">{price} EGP</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <span className="font-semibold">{language === "ar" ? "الإجمالي" : "Total"}</span>
                    <span className="text-2xl font-bold text-primary">{price} EGP</span>
                  </div>
                </div>
              </div>

              <DialogFooter className="p-6 pt-0 gap-3">
                <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-xl bg-transparent"
                  onClick={() => setBookingDialogOpen(false)}
                >
                  {t("common.cancel")}
                </Button>
                <Button className="flex-1 h-12 rounded-xl" onClick={handleConfirmBooking}>
                  {t("bookings.confirmBooking")}
                </Button>
              </DialogFooter>
            </>
          }
        </DialogContent>
      </Dialog>
    </div>
  )
}
