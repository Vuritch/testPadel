"use client"

import { useState } from "react"
import { Building2, Plus, Search, MoreHorizontal, Edit, Trash2, Eye, MapPin, Star, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/providers/language-provider"
import { mockCourts, sportTypes, cities } from "@/lib/mock-data"
import { PageHeader } from "@/components/ui/page-header"
import { StatusBadge } from "@/components/ui/status-badge"
import { AnimatedContainer } from "@/components/ui/animated-container"
import { EmptyState } from "@/components/ui/empty-state"

export function AdminCourtsPage() {
  const { language, t } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("")
  const [sportFilter, setSportFilter] = useState<string>("all")
  const [cityFilter, setCityFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null)

  const filteredCourts = mockCourts.filter((court) => {
    const matchesSearch =
      court.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      court.nameEn.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSport = sportFilter === "all" || court.sportType === sportFilter
    const matchesCity =
      cityFilter === "all" || court.city === cityFilter || court.cityEn.toLowerCase() === cityFilter.toLowerCase()
    const matchesStatus = statusFilter === "all" || court.status === statusFilter
    return matchesSearch && matchesSport && matchesCity && matchesStatus
  })

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "active":
        return "success"
      case "inactive":
        return "destructive"
      case "maintenance":
        return "warning"
      default:
        return "default"
    }
  }

  const getStatusLabel = (status: string) => {
    const labels = {
      active: { ar: "نشط", en: "Active" },
      inactive: { ar: "غير نشط", en: "Inactive" },
      maintenance: { ar: "صيانة", en: "Maintenance" },
    }
    return labels[status as keyof typeof labels]?.[language] || status
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("courts.title")}
        description={language === "ar" ? "إدارة جميع الملاعب على المنصة" : "Manage all courts on the platform"}
        breadcrumbs={[{ label: t("dashboard.title"), href: "/dashboard/admin" }, { label: t("courts.title") }]}
        actions={
          <Button className="rounded-xl shadow-glow">
            <Plus className="me-2 h-4 w-4" />
            {t("courts.addCourt")}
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
                  placeholder={language === "ar" ? "ابحث عن ملعب..." : "Search courts..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-10 rounded-xl ps-10"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <Select value={sportFilter} onValueChange={setSportFilter}>
                  <SelectTrigger className="h-10 w-[140px] rounded-xl">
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
                <Select value={cityFilter} onValueChange={setCityFilter}>
                  <SelectTrigger className="h-10 w-[140px] rounded-xl">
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
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-10 w-[140px] rounded-xl">
                    <SelectValue placeholder={t("courts.status")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t("common.all")}</SelectItem>
                    <SelectItem value="active">{language === "ar" ? "نشط" : "Active"}</SelectItem>
                    <SelectItem value="inactive">{language === "ar" ? "غير نشط" : "Inactive"}</SelectItem>
                    <SelectItem value="maintenance">{language === "ar" ? "صيانة" : "Maintenance"}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </AnimatedContainer>

      {/* Courts Grid */}
      {filteredCourts.length === 0 ? (
        <EmptyState
          icon={Building2}
          title={language === "ar" ? "لا توجد ملاعب" : "No courts found"}
          description={language === "ar" ? "جرب تغيير معايير البحث" : "Try adjusting your search criteria"}
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourts.map((court, index) => (
            <AnimatedContainer key={court.id} animation="scale-in" delay={index * 50}>
              <Card className="group overflow-hidden border-border/50 transition-all duration-300 hover-lift">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={court.images[0] || "/placeholder.svg"}
                    alt={language === "ar" ? court.name : court.nameEn}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute start-3 top-3">
                    <StatusBadge variant={getStatusVariant(court.status)} dot pulse={court.status === "active"}>
                      {getStatusLabel(court.status)}
                    </StatusBadge>
                  </div>
                  <div className="absolute end-3 top-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="h-8 w-8 rounded-lg bg-background/80 backdrop-blur-sm"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem className="rounded-lg">
                          <Eye className="me-2 h-4 w-4" />
                          {t("common.view")}
                        </DropdownMenuItem>
                        <DropdownMenuItem className="rounded-lg">
                          <Edit className="me-2 h-4 w-4" />
                          {t("common.edit")}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="rounded-lg text-destructive focus:text-destructive"
                          onClick={() => {
                            setSelectedCourt(court.id)
                            setDeleteDialogOpen(true)
                          }}
                        >
                          <Trash2 className="me-2 h-4 w-4" />
                          {t("common.delete")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="absolute bottom-3 start-3 end-3">
                    <h3 className="font-semibold text-white truncate">
                      {language === "ar" ? court.name : court.nameEn}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {language === "ar" ? court.city : court.cityEn}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                      <span className="font-medium text-foreground">{court.rating}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <StatusBadge variant="outline">
                      {language === "ar" ? sportTypes[court.sportType].ar : sportTypes[court.sportType].en}
                    </StatusBadge>
                    <div className="flex items-center gap-1.5 text-sm">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="font-medium">{court.totalBookings}</span>
                      <span className="text-muted-foreground">{language === "ar" ? "حجز" : "bookings"}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <p className="text-xs text-muted-foreground">{language === "ar" ? "السعر" : "Price"}</p>
                      <p className="font-semibold text-foreground">
                        {court.offPeakPrice} - {court.peakPrice} {t("payments.egp")}
                      </p>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {language === "ar" ? "مدير:" : "Manager:"} {court.managerName}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle>{language === "ar" ? "تأكيد الحذف" : "Confirm Delete"}</DialogTitle>
            <DialogDescription>
              {language === "ar"
                ? "هل أنت متأكد من حذف هذا الملعب؟ لا يمكن التراجع عن هذا الإجراء."
                : "Are you sure you want to delete this court? This action cannot be undone."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" className="rounded-xl bg-transparent" onClick={() => setDeleteDialogOpen(false)}>
              {t("common.cancel")}
            </Button>
            <Button variant="destructive" className="rounded-xl" onClick={() => setDeleteDialogOpen(false)}>
              {t("common.delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
