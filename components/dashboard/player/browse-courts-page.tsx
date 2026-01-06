"use client"

import { useState } from "react"
import {
  Search,
  MapPin,
  Star,
  SlidersHorizontal,
  Heart,
  Clock,
  Users,
  ChevronRight,
  X,
  Calendar,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogFooter } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/components/providers/language-provider"
import { mockCourts, sportTypes, cities } from "@/lib/mock-data"
import { toast } from "sonner"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { EmptyState } from "@/components/ui/empty-state"

export function BrowseCourtsPage() {
  const { language, t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCity, setSelectedCity] = useState<string>("all")
  const [selectedSport, setSelectedSport] = useState<string>("all")
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false)
  const [selectedCourt, setSelectedCourt] = useState<(typeof mockCourts)[0] | null>(null)
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [favorites, setFavorites] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredCourts = mockCourts.filter((court) => {
    const name = language === "ar" ? court.name : court.nameEn
    const city = language === "ar" ? court.city : court.cityEn
    const matchesSearch =
      name.toLowerCase().includes(searchQuery.toLowerCase()) || city.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCity = selectedCity === "all" || court.cityEn === selectedCity
    const matchesSport = selectedSport === "all" || court.sportType === selectedSport
    return matchesSearch && matchesCity && matchesSport && court.status === "active"
  })

  const handleBookCourt = (court: (typeof mockCourts)[0]) => {
    setSelectedCourt(court)
    setBookingDialogOpen(true)
  }

  const toggleFavorite = (courtId: string) => {
    setFavorites((prev) => (prev.includes(courtId) ? prev.filter((id) => id !== courtId) : [...prev, courtId]))
  }

  const handleConfirmBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error(language === "ar" ? "يرجى اختيار التاريخ والوقت" : "Please select date and time")
      return
    }
    toast.success(
      language === "ar"
        ? "تم إنشاء الحجز بنجاح! يرجى إكمال الدفع"
        : "Booking created successfully! Please complete payment",
    )
    setBookingDialogOpen(false)
    setSelectedCourt(null)
    setSelectedDate("")
    setSelectedTime("")
  }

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

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={t("courts.title")}
          description={language === "ar" ? "استعرض الملاعب المتاحة واحجز الآن" : "Browse available courts and book now"}
        />
      </AnimatedContainer>

      {/* Search and Filters */}
      <AnimatedContainer animation="fade-up" delay={100}>
        <Card className="glass-card border-0">
          <CardContent className="p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder={language === "ar" ? "ابحث عن ملعب أو مدينة..." : "Search courts or cities..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 ps-12 pe-4 bg-background/50 border-border/50 rounded-xl text-base transition-all focus:bg-background focus:shadow-lg focus:shadow-primary/5"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute end-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-3">
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="w-[160px] h-12 bg-background/50 border-border/50 rounded-xl">
                    <MapPin className="me-2 h-4 w-4 text-primary" />
                    <SelectValue placeholder={t("courts.city")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("common.all")}</SelectItem>
                    {cities.map((city) => (
                      <SelectItem key={city.en} value={city.en}>
                        {language === "ar" ? city.ar : city.en}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedSport} onValueChange={setSelectedSport}>
                  <SelectTrigger className="w-[160px] h-12 bg-background/50 border-border/50 rounded-xl">
                    <SlidersHorizontal className="me-2 h-4 w-4 text-primary" />
                    <SelectValue placeholder={t("courts.sportType")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("common.all")}</SelectItem>
                    {Object.entries(sportTypes).map(([key, value]) => (
                      <SelectItem key={key} value={key}>
                        {language === "ar" ? value.ar : value.en}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Results Header */}
      <AnimatedContainer animation="fade-up" delay={150}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold">{filteredCourts.length}</span>
            <span className="text-muted-foreground">{language === "ar" ? "ملعب متاح" : "courts available"}</span>
          </div>
          {filteredCourts.length > 0 && (
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 gap-1">
              <Sparkles className="h-3 w-3" />
              {language === "ar" ? "أفضل العروض" : "Best Deals"}
            </Badge>
          )}
        </div>
      </AnimatedContainer>

      {/* Courts Grid */}
      {filteredCourts.length === 0 ? (
        <AnimatedContainer animation="fade-up" delay={200}>
          <EmptyState
            icon={Search}
            title={language === "ar" ? "لا توجد نتائج" : "No results found"}
            description={language === "ar" ? "جرب تغيير معايير البحث" : "Try adjusting your search criteria"}
          />
        </AnimatedContainer>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourts.map((court, index) => (
            <AnimatedContainer key={court.id} animation="fade-up" delay={200 + index * 50}>
              <Card className="group overflow-hidden border-0 bg-card/50 backdrop-blur-sm shadow-lg shadow-black/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-1">
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={court.images[0] || "/placeholder.svg?height=300&width=400&query=padel court"}
                    alt={language === "ar" ? court.name : court.nameEn}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleFavorite(court.id)
                    }}
                    className={`absolute top-3 end-3 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
                      favorites.includes(court.id)
                        ? "bg-red-500 text-white"
                        : "bg-white/20 text-white hover:bg-white/30"
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${favorites.includes(court.id) ? "fill-current" : ""}`} />
                  </button>

                  {/* Sport Badge */}
                  <Badge className="absolute top-3 start-3 bg-primary text-primary-foreground border-0">
                    {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                  </Badge>

                  {/* Rating & Location */}
                  <div className="absolute bottom-3 start-3 end-3 flex items-end justify-between">
                    <div className="flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-2.5 py-1 text-white">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{court.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-white/90 text-sm">
                      <MapPin className="h-3.5 w-3.5" />
                      {language === "ar" ? court.city : court.cityEn}
                    </div>
                  </div>
                </div>

                <CardContent className="p-5">
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {language === "ar" ? court.name : court.nameEn}
                  </h3>

                  {/* Court Info */}
                  <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {court.openTime} - {court.closeTime}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      {court.totalBookings}+ {language === "ar" ? "حجز" : "bookings"}
                    </div>
                  </div>

                  {/* Price and Book */}
                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-border/50">
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-primary">{court.offPeakPrice}</span>
                        <span className="text-sm text-muted-foreground">{t("payments.egp")}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">/{language === "ar" ? "ساعة" : "hour"}</span>
                    </div>
                    <Button
                      onClick={() => handleBookCourt(court)}
                      className="group/btn gap-2 rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                    >
                      {t("bookings.newBooking")}
                      <ChevronRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      )}

      {/* Enhanced Booking Dialog */}
      <Dialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen}>
        <DialogContent className="sm:max-w-lg overflow-hidden p-0">
          {selectedCourt && (
            <>
              {/* Court Image Header */}
              <div className="relative h-40">
                <img
                  src={selectedCourt.images[0] || "/placeholder.svg?height=200&width=500&query=padel court booking"}
                  alt={language === "ar" ? selectedCourt.name : selectedCourt.nameEn}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 start-4 end-4">
                  <h3 className="text-xl font-bold text-white">
                    {language === "ar" ? selectedCourt.name : selectedCourt.nameEn}
                  </h3>
                  <div className="flex items-center gap-2 text-white/80 text-sm mt-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {language === "ar" ? selectedCourt.location : selectedCourt.locationEn}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* Date Selection */}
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

                {/* Time Slots */}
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
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                    {language === "ar" ? "أوقات الذروة (4م - 10م)" : "Peak hours (4PM - 10PM)"}
                  </p>
                </div>

                {/* Price Summary */}
                <div className="rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{language === "ar" ? "سعر الساعة" : "Hourly Rate"}</span>
                    <span className="font-medium">
                      {selectedTime && Number.parseInt(selectedTime) >= 16 && Number.parseInt(selectedTime) < 22
                        ? selectedCourt.peakPrice
                        : selectedCourt.offPeakPrice}{" "}
                      {t("payments.egp")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <span className="font-semibold">{language === "ar" ? "الإجمالي" : "Total"}</span>
                    <span className="text-2xl font-bold text-primary">
                      {selectedTime && Number.parseInt(selectedTime) >= 16 && Number.parseInt(selectedTime) < 22
                        ? selectedCourt.peakPrice
                        : selectedCourt.offPeakPrice}{" "}
                      {t("payments.egp")}
                    </span>
                  </div>
                </div>

                {/* Cancellation Info */}
                <p className="text-xs text-muted-foreground text-center">
                  {t("bookings.freeCancellation")} 24 {t("bookings.hours")}
                </p>
              </div>

              <DialogFooter className="p-6 pt-0 gap-3">
                <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-xl bg-transparent"
                  onClick={() => setBookingDialogOpen(false)}
                >
                  {t("common.cancel")}
                </Button>
                <Button className="flex-1 h-12 rounded-xl shadow-lg shadow-primary/25" onClick={handleConfirmBooking}>
                  {t("bookings.confirmBooking")}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
