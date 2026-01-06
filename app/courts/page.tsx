"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import {
  Search,
  MapPin,
  Star,
  Users,
  Clock,
  Grid,
  List,
  ArrowLeft,
  ArrowRight,
  SlidersHorizontal,
  X,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/providers/language-provider"
import { mockCourts, sportTypes } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { FloatingOrbs, GridBackground } from "@/components/ui/floating-elements"

function CourtsContent() {
  const { language, t, direction } = useLanguage()
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState("popular")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSport, setSelectedSport] = useState<string | null>(null)
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500])

  const ArrowIcon = direction === "rtl" ? ArrowLeft : ArrowRight

  const filteredCourts = mockCourts.filter((court) => {
    const matchesSearch =
      (language === "ar" ? court.name : court.nameEn).toLowerCase().includes(searchTerm.toLowerCase()) ||
      court.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSport = !selectedSport || court.sportType === selectedSport
    const matchesPrice = court.pricePerHour >= priceRange[0] && court.pricePerHour <= priceRange[1]
    return matchesSearch && matchesSport && matchesPrice
  })

  const sortedCourts = [...filteredCourts].sort((a, b) => {
    if (sortBy === "price") return a.pricePerHour - b.pricePerHour
    if (sortBy === "price-high") return b.pricePerHour - a.pricePerHour
    if (sortBy === "rating") return b.rating - a.rating
    if (sortBy === "bookings") return b.totalBookings - a.totalBookings
    return 0
  })

  const sportFilters = Object.entries(sportTypes).map(([key, value]) => ({
    key,
    label: language === "ar" ? value.ar : value.en,
    count: mockCourts.filter((c) => c.sportType === key).length,
  }))

  return (
    <main className="min-h-screen bg-background pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <GridBackground />
        <FloatingOrbs className="opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="container relative mx-auto px-4">
          <AnimatedContainer animation="slide-up">
            <div className="mx-auto max-w-3xl text-center">
              <Badge variant="outline" className="mb-4 px-4 py-1.5 border-primary/30 bg-primary/5">
                <Sparkles className="h-3.5 w-3.5 me-2 text-primary" />
                {language === "ar" ? `${mockCourts.length} ملعب متاح` : `${mockCourts.length} Courts Available`}
              </Badge>
              <h1 className="text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                {language === "ar" ? (
                  <>
                    اكتشف أفضل
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      الملاعب{" "}
                    </span>
                    القريبة منك
                  </>
                ) : (
                  <>
                    Discover the Best
                    <span className="text-gradient bg-gradient-to-r from-primary via-emerald-400 to-cyan-500 bg-clip-text text-transparent">
                      {" "}
                      Courts{" "}
                    </span>
                    Near You
                  </>
                )}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground">
                {language === "ar"
                  ? "ابحث واحجز ملعبك المفضل من بين مئات الملاعب المتاحة"
                  : "Search and book your favorite court from hundreds of available options"}
              </p>
            </div>
          </AnimatedContainer>
        </div>
      </section>

      {/* Filters Bar */}
      <section className="sticky top-16 z-40 border-y border-border bg-background/95 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 lg:max-w-md">
              <Search className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={language === "ar" ? "ابحث عن ملعب أو موقع..." : "Search courts or locations..."}
                className="h-12 ps-11 rounded-xl border-border/50 bg-muted/50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute end-2 top-1/2 -translate-y-1/2 h-8 w-8"
                  onClick={() => setSearchTerm("")}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Sport Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={selectedSport === null ? "default" : "outline"}
                size="sm"
                className="rounded-full"
                onClick={() => setSelectedSport(null)}
              >
                {language === "ar" ? "الكل" : "All"}
              </Button>
              {sportFilters.map((sport) => (
                <Button
                  key={sport.key}
                  variant={selectedSport === sport.key ? "default" : "outline"}
                  size="sm"
                  className="rounded-full"
                  onClick={() => setSelectedSport(sport.key)}
                >
                  {sport.label}
                  <span className="ms-1.5 text-xs opacity-70">({sport.count})</span>
                </Button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="rounded-lg lg:hidden bg-transparent"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal className="h-4 w-4 me-2" />
                {language === "ar" ? "فلترة" : "Filters"}
              </Button>

              <div className="hidden lg:flex items-center gap-1 border border-border rounded-lg p-1">
                <Button
                  variant={viewMode === "grid" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8 rounded-md"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8 rounded-md"
                  onClick={() => setViewMode("list")}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground"
              >
                <option value="popular">{language === "ar" ? "الأكثر شهرة" : "Most Popular"}</option>
                <option value="rating">{language === "ar" ? "الأعلى تقييماً" : "Highest Rated"}</option>
                <option value="price">{language === "ar" ? "السعر: الأقل" : "Price: Low to High"}</option>
                <option value="price-high">{language === "ar" ? "السعر: الأعلى" : "Price: High to Low"}</option>
                <option value="bookings">{language === "ar" ? "الأكثر حجزاً" : "Most Booked"}</option>
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {language === "ar"
                ? `عرض ${sortedCourts.length} من ${mockCourts.length} ملعب`
                : `Showing ${sortedCourts.length} of ${mockCourts.length} courts`}
            </p>
            {(searchTerm || selectedSport) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedSport(null)
                }}
              >
                <X className="h-4 w-4 me-1" />
                {language === "ar" ? "مسح الفلاتر" : "Clear Filters"}
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Courts Grid/List */}
      <section className="container mx-auto px-4 py-12">
        {sortedCourts.length > 0 ? (
          <div
            className={cn(
              viewMode === "grid" ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "flex flex-col gap-4",
            )}
          >
            {sortedCourts.map((court, index) => (
              <AnimatedContainer key={court.id} animation="slide-up" delay={index * 50}>
                <Link href={`/dashboard/player/browse/${court.id}`}>
                  <Card
                    className={cn(
                      "group overflow-hidden border-border/50 transition-all duration-500 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 h-full",
                      viewMode === "list" && "flex flex-row",
                    )}
                  >
                    {/* Image */}
                    <div
                      className={cn(
                        "relative overflow-hidden bg-muted",
                        viewMode === "grid" ? "aspect-[4/3]" : "w-48 shrink-0",
                      )}
                    >
                      <img
                        src={court.images[0] || "/placeholder.svg"}
                        alt={language === "ar" ? court.name : court.nameEn}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Rating badge */}
                      <div className="absolute top-3 end-3 flex items-center gap-1 rounded-full bg-black/60 backdrop-blur-sm px-2.5 py-1">
                        <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-sm font-semibold text-white">{court.rating}</span>
                      </div>

                      {/* Sport badge */}
                      <Badge className="absolute top-3 start-3 bg-primary/90 hover:bg-primary">
                        {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                      </Badge>

                      {/* Price on image */}
                      <div className="absolute bottom-3 start-3 text-white">
                        <p className="text-2xl font-bold">
                          {court.pricePerHour}
                          <span className="text-sm font-normal opacity-80 ms-1">
                            {language === "ar" ? "ج.م/ساعة" : "EGP/hr"}
                          </span>
                        </p>
                      </div>
                    </div>

                    <CardContent className={cn("p-5", viewMode === "list" && "flex-1")}>
                      <h3 className="font-bold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                        {language === "ar" ? court.name : court.nameEn}
                      </h3>

                      <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="line-clamp-1">
                          {language === "ar"
                            ? `${court.city}، ${court.location}`
                            : `${court.cityEn}, ${court.locationEn}`}
                        </span>
                      </p>

                      <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <Users className="h-4 w-4" />
                          <span>
                            {court.maxPlayers} {language === "ar" ? "لاعب" : "players"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4" />
                          <span>
                            {court.availableSlots} {language === "ar" ? "متاح" : "slots"}
                          </span>
                        </div>
                      </div>

                      {viewMode === "grid" && (
                        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                            <span className="font-medium text-foreground">{court.rating}</span>
                            <span>({court.reviewCount})</span>
                          </div>
                          <Button size="sm" className="rounded-lg group/btn">
                            {language === "ar" ? "احجز الآن" : "Book Now"}
                            <ArrowIcon className="ms-1 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5" />
                          </Button>
                        </div>
                      )}

                      {viewMode === "list" && (
                        <div className="mt-4 flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {court.amenities.slice(0, 3).map((amenity, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {language === "ar" ? amenity : court.amenitiesEn[i]}
                              </Badge>
                            ))}
                          </div>
                          <Button className="rounded-xl">
                            {language === "ar" ? "احجز الآن" : "Book Now"}
                            <ArrowIcon className="ms-2 h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </Link>
              </AnimatedContainer>
            ))}
          </div>
        ) : (
          <AnimatedContainer animation="scale-in">
            <div className="py-24 text-center">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">
                {language === "ar" ? "لم نجد أي ملاعب" : "No courts found"}
              </h3>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                {language === "ar"
                  ? "جرب تغيير معايير البحث أو إزالة بعض الفلاتر للعثور على المزيد من الملاعب"
                  : "Try changing your search criteria or removing some filters to find more courts"}
              </p>
              <Button
                className="mt-6 rounded-xl"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedSport(null)
                }}
              >
                {language === "ar" ? "مسح جميع الفلاتر" : "Clear All Filters"}
              </Button>
            </div>
          </AnimatedContainer>
        )}
      </section>
    </main>
  )
}

export default function CourtsPage() {
  return (
    <Suspense fallback={null}>
      <CourtsContent />
    </Suspense>
  )
}
