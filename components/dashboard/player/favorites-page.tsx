"use client"

import { useState } from "react"
import { Heart, MapPin, Star, Clock, Users, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/providers/language-provider"
import { mockCourts, sportTypes } from "@/lib/mock-data"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { PageHeader } from "@/components/ui/page-header"
import { EmptyState } from "@/components/ui/empty-state"
import { toast } from "sonner"
import Link from "next/link"

export function FavoritesPage() {
  const { language, t } = useLanguage()
  // Mock favorites - in a real app this would come from user data
  const [favoriteCourts, setFavoriteCourts] = useState(mockCourts.slice(0, 3))

  const removeFavorite = (courtId: string) => {
    setFavoriteCourts((prev) => prev.filter((c) => c.id !== courtId))
    toast.success(language === "ar" ? "تم إزالة الملعب من المفضلة" : "Removed from favorites")
  }

  return (
    <div className="space-y-6">
      <AnimatedContainer animation="fade-up">
        <PageHeader
          title={language === "ar" ? "الملاعب المفضلة" : "Favorite Courts"}
          description={
            language === "ar" ? "الملاعب التي أضفتها إلى قائمة المفضلة" : "Courts you've added to your favorites"
          }
        />
      </AnimatedContainer>

      {/* Stats */}
      <AnimatedContainer animation="fade-up" delay={100}>
        <Card className="glass-card border-0">
          <CardContent className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10">
                <Heart className="h-7 w-7 text-red-500 fill-red-500" />
              </div>
              <div>
                <p className="text-3xl font-bold">{favoriteCourts.length}</p>
                <p className="text-sm text-muted-foreground">
                  {language === "ar" ? "ملعب في المفضلة" : "Favorite Courts"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Favorites Grid */}
      {favoriteCourts.length === 0 ? (
        <AnimatedContainer animation="fade-up" delay={150}>
          <EmptyState
            icon={Heart}
            title={language === "ar" ? "لا توجد ملاعب مفضلة" : "No favorites yet"}
            description={
              language === "ar" ? "أضف ملاعب إلى المفضلة للوصول السريع" : "Add courts to favorites for quick access"
            }
            action={
              <Link href="/dashboard/player/browse">
                <Button className="mt-4 rounded-xl">{t("courts.title")}</Button>
              </Link>
            }
          />
        </AnimatedContainer>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {favoriteCourts.map((court, index) => (
            <AnimatedContainer key={court.id} animation="fade-up" delay={150 + index * 50}>
              <Card className="group overflow-hidden border-0 bg-card/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={court.images[0] || "/placeholder.svg?height=300&width=400&query=padel court"}
                    alt={language === "ar" ? court.name : court.nameEn}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFavorite(court.id)}
                    className="absolute top-3 end-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors"
                  >
                    <Heart className="h-5 w-5 fill-current" />
                  </button>

                  <Badge className="absolute top-3 start-3 bg-primary text-primary-foreground border-0">
                    {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                  </Badge>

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
                  <h3 className="text-lg font-bold text-foreground">{language === "ar" ? court.name : court.nameEn}</h3>

                  <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {court.openTime} - {court.closeTime}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      {court.totalBookings}+
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-border/50">
                    <div>
                      <span className="text-2xl font-bold text-primary">{court.offPeakPrice}</span>
                      <span className="text-sm text-muted-foreground ms-1">{t("payments.egp")}/hr</span>
                    </div>
                    <Link href="/dashboard/player/browse">
                      <Button size="sm" className="rounded-xl gap-1">
                        {t("bookings.newBooking")}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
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
